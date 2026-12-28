import assert from "node:assert/strict";
import { mkdtemp, readdir, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import {
  BOOKSHELF_BOOKS,
  escapeXml,
  extractReadmeVersions,
  formatSpineVersion,
  renderBookshelf,
} from "./render-bookshelf.mjs";

test("formatSpineVersion preserves release identity and uses an explicit label for long versions", () => {
  assert.equal(formatSpineVersion("v1.5.1"), "v1.5.1");
  assert.equal(formatSpineVersion("Live"), "LIVE");
  assert.equal(formatSpineVersion("", "LIVE"), "LIVE");
  assert.equal(formatSpineVersion("", "--"), "--");
  assert.equal(formatSpineVersion("v0.10.12-beta.1"), "v0.10.12-beta.1");
  assert.equal(formatSpineVersion("v123.456.7.8"), "v123.456.7.8");
  assert.equal(formatSpineVersion("v12.34.56-rc.100-with-long-suffix"), "See catalog");
});

test("escapeXml encodes all XML special characters", () => {
  assert.equal(escapeXml(`A & <B> "C" 'D'`), "A &amp; &lt;B&gt; &quot;C&quot; &#39;D&#39;");
});

test("extractReadmeVersions reads release links and skips empty placeholders", () => {
  const sample = [
    `<!-- RELEASE:bookmark-assistant:START --><a href="https://example.com">v1.5&amp;1</a>&nbsp;·&nbsp;2026-12-05<!-- RELEASE:bookmark-assistant:END -->`,
    `<!-- RELEASE:pbz-companion:START --><a href="https://example.com">Live</a>&nbsp;·&nbsp;2026-12-09<!-- RELEASE:pbz-companion:END -->`,
    `<!-- RELEASE:howler:START -->No release yet<!-- RELEASE:howler:END -->`,
    `<!-- RELEASE:hairpin:START -->v0.3.4&nbsp;·&nbsp;2026-11-15<!-- RELEASE:hairpin:END -->`,
  ].join("\n");
  assert.deepEqual(extractReadmeVersions(sample), {
    "bookmark-assistant": "v1.5&1",
    "pbz-companion": "Live",
    hairpin: "v0.3.4",
  });
});

test("renderBookshelf generates all light/dark SVGs cleanly and is idempotent", async (t) => {
  const dir = await mkdtemp(join(tmpdir(), "bookshelf-render-"));
  t.after(() => rm(dir, { recursive: true, force: true }));

  const firstWrite = await renderBookshelf({
    outDir: dir,
    versions: {
      "bookmark-assistant": "v1.9.0",
      "pbz-companion": "Live",
      howler: "v0.2.0",
      hairpin: "v0.4.0",
      gezi: "v0.3.0",
      xtoc: "v1.0.0",
      dashbye: "v0.8.0",
    },
  });

  const files = (await readdir(dir)).sort();
  assert.equal(files.length, (BOOKSHELF_BOOKS.length + 1) * 2);
  assert.equal(firstWrite.length, files.length);

  const arimoLight = await readFile(join(dir, "arimo-light.svg"), "utf8");
  assert.match(arimoLight, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
  assert.match(arimoLight, /prefers-reduced-motion: reduce/);
  assert.match(arimoLight, /07 tools shipped/);

  const pbzDark = await readFile(join(dir, "pbz-companion-dark.svg"), "utf8");
  assert.match(pbzDark, /prefers-reduced-motion: reduce/);
  assert.match(pbzDark, />LIVE</);
  assert.match(pbzDark, />红</);

  const baLight = await readFile(join(dir, "bookmark-assistant-light.svg"), "utf8");
  assert.match(baLight, />v1\.9\.0</);

  const secondWrite = await renderBookshelf({
    outDir: dir,
    versions: {
      "bookmark-assistant": "v1.9.0",
      "pbz-companion": "Live",
      howler: "v0.2.0",
      hairpin: "v0.4.0",
      gezi: "v0.3.0",
      xtoc: "v1.0.0",
      dashbye: "v0.8.0",
    },
  });
  assert.deepEqual(secondWrite, []);
});

test("README lists projects as text and keeps release markers", async () => {
  const readme = await readFile(new URL("../README.md", import.meta.url), "utf8");
  assert.doesNotMatch(readme, /<sub\b/i, "Inline labels must share the text baseline");
  assert.doesNotMatch(
    readme,
    /assets\/bookshelf\//,
    "README should keep the text-list layout without bookshelf markup"
  );

  const versions = extractReadmeVersions(readme);
  for (const book of BOOKSHELF_BOOKS) {
    assert.match(
      readme,
      new RegExp(`src="assets/projects/${book.iconFile}"`),
      `Missing project icon for ${book.key}`
    );
    assert.match(
      readme,
      new RegExp(`<!-- RELEASE:${book.key}:START -->`),
      `Missing release start marker for ${book.key}`
    );
    assert.match(
      readme,
      new RegExp(`<!-- RELEASE:${book.key}:END -->`),
      `Missing release end marker for ${book.key}`
    );
    assert.ok(versions[book.key], `README should expose a version for ${book.key}`);
  }

  assert.match(
    readme,
    /<!-- RELEASE:bookmark-assistant:START --><a href="https:\/\/chromewebstore\.google\.com\/detail\/khffaaemphidjmhokafmiilkcjpgiije">/,
    "Bookmark Assistant version should link to the Chrome Web Store"
  );
  assert.match(readme, /<!-- PROFILE_POSTS:START -->/);
  assert.match(readme, /<!-- PROFILE_POSTS:END -->/);
});
