import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const run = promisify(execFile);
const SCRIPT = fileURLToPath(new URL("./update-profile.mjs", import.meta.url));
const README = `### Hi
<p>
Alpha · <!-- RELEASE:alpha:START -->old<!-- RELEASE:alpha:END --><br>
Beta · <!-- RELEASE:beta:START --><sub>No release yet</sub><!-- RELEASE:beta:END --><br>
Gamma · <!-- RELEASE:gamma:START -->old live<!-- RELEASE:gamma:END --><br>
Gezi · <!-- RELEASE:gezi:START -->old<!-- RELEASE:gezi:END --><br>
PBZ · <!-- RELEASE:pbz-companion:START -->old pbz<!-- RELEASE:pbz-companion:END --><br>
Bookmark Assistant · <!-- RELEASE:bookmark-assistant:START --><sub>No release yet</sub><!-- RELEASE:bookmark-assistant:END -->
</p>
<p><!-- PROFILE_POSTS:START -->old posts<!-- PROFILE_POSTS:END --></p>
[Home](https://example.com/)
`;
const RELEASES = [
  { tag_name: "v1.2.0", html_url: "https://github.com/o/Alpha/releases/tag/v1.2.0", published_at: "2026-10-01T00:00:00Z" },
  { tag_name: "v1.10.0", html_url: "https://github.com/o/Alpha/releases/tag/v1.10.0", published_at: "2026-09-01T00:00:00Z" },
  { tag_name: "v2.0.0", html_url: "https://github.com/o/Alpha/releases/tag/v2.0.0", published_at: "2026-10-05T00:00:00Z", draft: true },
];
const LIVE_REPO = {
  private: false,
  html_url: "https://github.com/o/Gamma",
  pushed_at: "2026-11-12T10:30:00Z",
};
const FEED = `<rss><channel>
<item><title>Oldest</title><link>https://www.arieszhou.cn/blog/oldest</link><pubDate>Mon, 01 Jun 2026 00:00:00 GMT</pubDate></item>
<item><title><![CDATA[Tom & "Jerry"]]></title><link>https://arieszhou.com/blog/tom</link><pubDate>Mon, 03 Aug 2026 00:00:00 GMT</pubDate></item>
<item><title>Newest</title><link>https://arieszhou.com/blog/newest</link><pubDate>Mon, 05 Oct 2026 00:00:00 GMT</pubDate></item>
<item><title>Middle</title><link>https://arieszhou.com/blog/middle</link><pubDate>Mon, 07 Sep 2026 00:00:00 GMT</pubDate></item>
</channel></rss>`;

async function fixture(
  t,
  {
    releaseStatus = 200,
    liveStatus = 200,
    feedStatus = 200,
    releases = RELEASES,
    liveRepo = LIVE_REPO,
    feed = FEED,
    extraEnv = {},
  } = {}
) {
  const dir = await mkdtemp(join(tmpdir(), "profile-sync-"));
  const readmePath = join(dir, "README.md");
  const releasePath = join(dir, "data/bookmark-assistant-release.json");
  const bookshelfDir = join(dir, "assets/bookshelf");
  const requests = [];
  await writeFile(readmePath, README);
  await mkdir(join(dir, "data"));
  await mkdir(bookshelfDir, { recursive: true });
  await writeFile(join(bookshelfDir, "bookmark-assistant-light.svg"), "<svg>old</svg>\n");
  await writeFile(
    releasePath,
    JSON.stringify({
      version: "v1.4.3",
      url: "https://bookmarkassistant.com",
      published_at: "2026-10-05T09:09:54Z",
    })
  );
  const server = createServer((request, response) => {
    requests.push(request.url);
    if (request.url === "/rss.xml") {
      response.statusCode = feedStatus;
      response.end(feed);
      return;
    }
    if (request.url.includes("/releases")) {
      response.statusCode = releaseStatus;
      response.end(JSON.stringify(request.url.includes("/Beta/") ? [] : releases));
      return;
    }
    response.statusCode = liveStatus;
    response.end(JSON.stringify(liveRepo));
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  t.after(async () => {
    await new Promise((done) => server.close(done));
    await rm(dir, { recursive: true, force: true });
  });
  const base = `http://127.0.0.1:${server.address().port}`;
  return {
    directory: dir,
    bookshelfDir,
    requests,
    readme: () => readFile(readmePath, "utf8"),
    bookshelfSvg: (name) => readFile(join(bookshelfDir, name), "utf8"),
    savedRelease: async () => JSON.parse(await readFile(releasePath, "utf8")),
    run: async () => {
      try {
        return {
          ...(await run(process.execPath, [SCRIPT], {
            env: {
              PATH: process.env.PATH,
              README_PATH: readmePath,
              BOOKMARK_ASSISTANT_RELEASE_PATH: releasePath,
              BOOKSHELF_DIR: bookshelfDir,
              GITHUB_API_BASE_URL: base,
              BLOG_FEED_URL: `${base}/rss.xml`,
              RELEASE_REPOS: "o/Alpha,o/Beta",
              LIVE_REPOS: "o/Gamma",
              ...extraEnv,
            },
          })),
          code: 0,
        };
      } catch (error) {
        return error;
      }
    },
  };
}

const BOOKMARK_ASSISTANT_STORE_URL =
  "https://chromewebstore.google.com/detail/khffaaemphidjmhokafmiilkcjpgiije";
const section = (text, key) =>
  text.split(`<!-- ${key}:START -->`)[1].split(`<!-- ${key}:END -->`)[0];

for (const failure of [null, "releases", "live", "posts"]) {
  test(`workflow persists dispatched metadata with ${failure || "no"} fetch failure`, async (t) => {
    const context = await fixture(t, {
      releaseStatus: failure === "releases" ? 500 : 200,
      liveStatus: failure === "live" ? 502 : 200,
      feedStatus: failure === "posts" ? 503 : 200,
      extraEnv: {
        BOOKMARK_ASSISTANT_RELEASE_PAYLOAD: JSON.stringify({
          version: "v1.5.0",
          published_at: "2026-11-10T08:00:00Z",
        }),
      },
    });
    const git = (...args) => run("git", args, { cwd: context.directory });
    await git("init", "--initial-branch=main");
    await git("config", "user.name", "Test");
    await git("config", "user.email", "test@example.com");
    await git("config", "commit.gpgsign", "false");
    await git(
      "add",
      "README.md",
      "data/bookmark-assistant-release.json",
      "assets/bookshelf"
    );
    await git("commit", "-m", "Fixture");
    await git("init", "--bare", "remote.git");
    await git("remote", "add", "origin", join(context.directory, "remote.git"));
    await git("push", "--set-upstream", "origin", "main");
    const result = await context.run();
    assert.equal(result.code, failure ? 1 : 0);
    const workflow = await readFile(
      new URL("../.github/workflows/update-profile.yml", import.meta.url),
      "utf8"
    );
    const commitScript = workflow
      .match(/- name: Commit changes[\s\S]*?run: \|\n([\s\S]*?)(?=\n      - name:|\s*$)/)[1]
      .replace(/^          /gm, "");
    await run("bash", ["-e", "-c", commitScript], {
      cwd: context.directory,
      env: { ...process.env, UPDATE_OUTCOME: failure ? "failure" : "success" },
    });
    const committed = JSON.parse(
      (await git("show", "origin/main:data/bookmark-assistant-release.json")).stdout
    );
    assert.equal(committed.version, "v1.5.0");
    const committedReadme = (await git("show", "origin/main:README.md")).stdout;
    assert.equal(committedReadme, failure ? README : await context.readme());
    assert.equal((await git("ls-tree", "--name-only", "origin/main:assets/bookshelf")).stdout.trim(), "bookmark-assistant-light.svg");
    const committedSvg = (
      await git("show", "origin/main:assets/bookshelf/bookmark-assistant-light.svg")
    ).stdout;
    if (failure) {
      assert.equal(committedSvg, "<svg>old</svg>\n");
    } else {
      assert.match(committedSvg, />v1\.5\.0</);
    }
  });
}

test("writes each project's latest release, live repo date, bookshelf SVGs and three posts without altering static content", async (t) => {
  const context = await fixture(t);
  assert.equal((await context.run()).code, 0);
  const readme = await context.readme();
  assert.doesNotMatch(readme, /<sub\b/i, "Inline labels must share the text baseline");
  assert.equal(
    section(readme, "RELEASE:alpha"),
    '<a href="https://github.com/o/Alpha/releases/tag/v1.10.0">v1.10.0</a>&nbsp;·&nbsp;2026-09-01'
  );
  assert.equal(section(readme, "RELEASE:beta"), "No release yet");
  assert.equal(
    section(readme, "RELEASE:gamma"),
    '<a href="https://github.com/o/Gamma">Live</a>&nbsp;·&nbsp;2026-11-12'
  );
  assert.equal(
    section(readme, "RELEASE:bookmark-assistant"),
    `<a href="${BOOKMARK_ASSISTANT_STORE_URL}">v1.4.3</a>&nbsp;·&nbsp;2026-10-05`
  );
  assert.equal(
    section(readme, "PROFILE_POSTS"),
    '2026-10-05&nbsp;· <a href="https://arieszhou.com/blog/newest">Newest</a><br>\n2026-09-07&nbsp;· <a href="https://arieszhou.com/blog/middle">Middle</a><br>\n2026-08-03&nbsp;· <a href="https://arieszhou.com/blog/tom">Tom &amp; &quot;Jerry&quot;</a>'
  );
  assert.ok(readme.startsWith("### Hi\n<p>"));
  assert.ok(readme.endsWith("[Home](https://example.com/)\n"));
  assert.doesNotMatch(
    readme,
    /assets\/bookshelf\//,
    "Updater should not insert bookshelf markup into the README"
  );
  const baSvg = await context.bookshelfSvg("bookmark-assistant-light.svg");
  assert.match(baSvg, />v1\.4\.3</);
  assert.equal((await context.run()).code, 0);
  assert.equal(await context.readme(), readme);
  assert.equal(await context.bookshelfSvg("bookmark-assistant-light.svg"), baSvg);
});

test("defaults track Gezi, pbz-companion and the published projects without requesting TMD or LiteContext", async (t) => {
  const context = await fixture(t, { extraEnv: { RELEASE_REPOS: "", LIVE_REPOS: "" } });
  assert.equal((await context.run()).code, 0);
  assert.deepEqual(
    context.requests
      .filter((url) => url !== "/rss.xml")
      .map((url) => url.split("/")[3])
      .sort(),
    ["xtoc", "DashBye", "Hairpin", "Howler", "Gezi", "pbz-companion"].sort()
  );
  assert.match(section(await context.readme(), "RELEASE:gezi"), /v1\.10\.0/);
  assert.match(section(await context.readme(), "RELEASE:pbz-companion"), /Live.*2026-11-12/);
  assert.match(await context.bookshelfSvg("pbz-companion-dark.svg"), />LIVE</);
});

for (const status of [404, 500]) {
  test(`GitHub ${status} preserves project versions and fails despite cached Bookmark Assistant`, async (t) => {
    const context = await fixture(t, { releaseStatus: status });
    const result = await context.run();
    assert.equal(result.code, 1);
    assert.match(result.stderr, new RegExp(`GitHub releases request failed.*${status}`));
    assert.equal(section(await context.readme(), "RELEASE:alpha"), "old");
    assert.match(section(await context.readme(), "RELEASE:bookmark-assistant"), /v1\.4\.3/);
  });

  test(`GitHub live repo ${status} preserves live entry and reports failure`, async (t) => {
    const context = await fixture(t, { liveStatus: status });
    const result = await context.run();
    assert.equal(result.code, 1);
    assert.match(result.stderr, new RegExp(`GitHub repo request failed.*${status}`));
    assert.equal(section(await context.readme(), "RELEASE:gamma"), "old live");
  });
}

test("rejects private live repo metadata without replacing its README entry", async (t) => {
  const context = await fixture(t, { liveRepo: { ...LIVE_REPO, private: true } });
  const result = await context.run();
  assert.equal(result.code, 1);
  assert.match(result.stderr, /o\/Gamma is not public/);
  assert.equal(section(await context.readme(), "RELEASE:gamma"), "old live");
});

test("does not write README if the bookshelf output cannot be written", async (t) => {
  const context = await fixture(t);
  await mkdir(join(context.bookshelfDir, "arimo-light.svg"));
  const result = await context.run();
  assert.equal(result.code, 1);
  assert.match(result.stderr, /EISDIR/);
  assert.equal(await context.readme(), README);
});

test("RSS failure preserves posts and reports failure", async (t) => {
  const context = await fixture(t, { feedStatus: 503 });
  const result = await context.run();
  assert.equal(result.code, 1);
  assert.match(result.stderr, /Blog feed request failed: 503/);
  assert.equal(section(await context.readme(), "PROFILE_POSTS"), "old posts");
});

test("clears a removed release after a successful empty response", async (t) => {
  const context = await fixture(t, { releases: [] });
  assert.equal((await context.run()).code, 0);
  assert.equal(section(await context.readme(), "RELEASE:alpha"), "No release yet");
});

test("encodes Markdown punctuation in inline article titles", async (t) => {
  const context = await fixture(t, {
    feed: FEED.replace("Newest", "Use *stars* and _names_"),
  });
  assert.equal((await context.run()).code, 0);
  assert.ok(
    (await context.readme()).includes(">Use &#42;stars&#42; and &#95;names&#95;</a>")
  );
});

test("labels unknown dates without inventing a publication date", async (t) => {
  const context = await fixture(t, {
    feed: FEED.replace(/<pubDate>[^<]*<\/pubDate>/g, "<pubDate>invalid</pubDate>"),
    releases: [
      {
        tag_name: "v1.0.0",
        html_url: "https://github.com/o/Alpha/releases/tag/v1.0.0",
        published_at: "invalid",
      },
    ],
    liveRepo: { ...LIVE_REPO, pushed_at: "invalid" },
  });
  assert.equal((await context.run()).code, 0);
  assert.match(section(await context.readme(), "RELEASE:alpha"), /·&nbsp;Date unavailable$/);
  assert.match(section(await context.readme(), "RELEASE:gamma"), /·&nbsp;Date unavailable$/);
  assert.match(section(await context.readme(), "PROFILE_POSTS"), /^Date unavailable&nbsp;· /);
});

for (const publishedAt of ["", "2026-11-10T08:00:00Z"]) {
  test(`dispatch uses the store link rather than a supplied URL and preserves the ${publishedAt ? "date" : "unknown date"}`, async (t) => {
    const context = await fixture(t, {
      extraEnv: {
        BOOKMARK_ASSISTANT_RELEASE_PAYLOAD: JSON.stringify({
          version: "v1.5.0",
          url: "https://github.com/example/internal/releases/tag/v1.5.0",
          ...(publishedAt ? { published_at: publishedAt } : {}),
        }),
      },
    });
    assert.equal((await context.run()).code, 0);
    assert.deepEqual(await context.savedRelease(), {
      version: "v1.5.0",
      url: BOOKMARK_ASSISTANT_STORE_URL,
      published_at: publishedAt,
    });
    assert.equal(
      section(await context.readme(), "RELEASE:bookmark-assistant"),
      `<a href="${BOOKMARK_ASSISTANT_STORE_URL}">v1.5.0</a>&nbsp;·&nbsp;${publishedAt ? "2026-11-10" : "Date unavailable"}`
    );
  });
}

test("ignores stale and invalid store versions", async (t) => {
  for (const version of ["v1.4.2", "draft", "v65536.4.5"]) {
    const context = await fixture(t, {
      extraEnv: {
        BOOKMARK_ASSISTANT_RELEASE_PAYLOAD: JSON.stringify({
          version,
          published_at: "2026-11-10",
        }),
      },
    });
    assert.equal((await context.run()).code, 0);
    assert.equal((await context.savedRelease()).version, "v1.4.3");
    assert.match(section(await context.readme(), "RELEASE:bookmark-assistant"), /v1\.4\.3/);
  }
});

test("the workflow only forwards release payloads from the exact Bookmark Assistant event", async () => {
  const workflow = await readFile(
    new URL("../.github/workflows/update-profile.yml", import.meta.url),
    "utf8"
  );
  assert.match(
    workflow,
    /BOOKMARK_ASSISTANT_RELEASE_PAYLOAD: \$\{\{ github\.event\.action == 'bookmark-assistant-release' && toJson\(github\.event\.client_payload\) \|\| '' \}\}/
  );
});
