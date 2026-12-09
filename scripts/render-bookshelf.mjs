import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const SHELF_HEIGHT = 274;
export const SHELF_Y = 258;

export const ARIMO_BOOKEND = {
  slug: "arimo",
  width: 174,
  height: SHELF_HEIGHT,
  href: "https://arieszhou.com/",
  alt: "Arimo mascot, arieszhou.com",
};

const SHELF_THEME = {
  light: {
    top: "#cdb998",
    mid: "#b89f78",
    bot: "#9b825d",
    shadow: "rgba(35,24,12,0.16)",
    arimoShadow: "rgba(35,24,12,0.14)",
    brassFill: "#b68d40",
    brassStroke: "#8c6927",
    plaqueBg: "#f7f3e8",
    plaqueStroke: "#d5ccb8",
    eyebrow: "#a67924",
    heading: "#1f2328",
    accent: "#2f6a59",
    muted: "#5e645e",
    cylHighlight: "0.22",
    cylHighlightSoft: "0.08",
    cylShadeSoft: "0.14",
    cylShade: "0.26",
  },
  dark: {
    top: "#4b3e30",
    mid: "#352b21",
    bot: "#221b14",
    shadow: "rgba(0,0,0,0.45)",
    arimoShadow: "rgba(0,0,0,0.42)",
    brassFill: "#9e7a36",
    brassStroke: "#6e5322",
    plaqueBg: "#191c22",
    plaqueStroke: "#353b45",
    eyebrow: "#d4a94e",
    heading: "#e6edf3",
    accent: "#74b9a2",
    muted: "#949da6",
    cylHighlight: "0.12",
    cylHighlightSoft: "0.04",
    cylShadeSoft: "0.28",
    cylShade: "0.42",
  },
};

export const BOOKSHELF_BOOKS = [
  {
    key: "bookmark-assistant",
    slug: "bookmark-assistant",
    title: "Bookmark Assistant",
    tag: "EXT",
    width: 82,
    top: 18,
    style: "linen",
    iconFile: "bookmark-assistant.png",
    defaultVersion: "--",
    fontFamily: "Georgia,'Times New Roman',serif",
    fontSize: 10.4,
    themes: {
      light: {
        bg: "#2b5b4c",
        border: "#1e4237",
        fg: "#f4eee2",
        accent: "#d2ae66",
        head: ["#d2ae66", "#f4eee2"],
        labelBg: "#f5efe2",
        labelFg: "#1e4237",
        labelSub: "#5b6d64",
        labelBorder: "#b59b67",
        iconPlate: "#f5efe2",
      },
      dark: {
        bg: "#21463b",
        border: "#326455",
        fg: "#efe7d6",
        accent: "#cca559",
        head: ["#9e7e3e", "#e4dac5"],
        labelBg: "#152620",
        labelFg: "#8ad0b8",
        labelSub: "#7a9e91",
        labelBorder: "#487464",
        iconPlate: "#f5efe2",
      },
    },
  },
  {
    key: "pbz-companion",
    slug: "pbz-companion",
    title: "PBZ · 红绿灯",
    tag: "MAP",
    width: 88,
    top: 6,
    style: "pbz",
    iconFile: "pbz-companion.png",
    defaultVersion: "LIVE",
    fontFamily: "'Songti SC','Noto Serif CJK SC',Georgia,serif",
    fontSize: 14,
    themes: {
      light: {
        bg: "#1b1a1f",
        border: "#0f0e12",
        fg: "#f4ecd9",
        accent: "#c69c4d",
        head: ["#b83d32", "#2f8fa8"],
        labelBg: "#2a2320",
        labelFg: "#f0cb83",
        labelSub: "#c96c5e",
        labelBorder: "#8f6d34",
        slipBg: "#f4ecd9",
      },
      dark: {
        bg: "#1b1718",
        border: "#4c362c",
        fg: "#f4ecd9",
        accent: "#d0a552",
        head: ["#c9493d", "#48adc8"],
        labelBg: "#271d1b",
        labelFg: "#f2c879",
        labelSub: "#df7a6b",
        labelBorder: "#8f5d3e",
        slipBg: "#efe4cc",
      },
    },
  },
  {
    key: "howler",
    slug: "howler",
    title: "Howler",
    tag: "MAC",
    width: 78,
    top: 28,
    style: "parchment",
    iconFile: "howler.png",
    defaultVersion: "--",
    fontFamily: "Georgia,'Times New Roman',serif",
    fontSize: 13,
    themes: {
      light: {
        bg: "#efe3ca",
        border: "#cbb995",
        fg: "#3c2817",
        accent: "#9e7c52",
        head: ["#9c2f27", "#efe3ca"],
        labelBg: "#faf5e9",
        labelFg: "#472c18",
        labelSub: "#826447",
        labelBorder: "#c5b08a",
      },
      dark: {
        bg: "#31281d",
        border: "#524331",
        fg: "#f0dfc1",
        accent: "#a88354",
        head: ["#b53c32", "#d6c19e"],
        labelBg: "#221b13",
        labelFg: "#e8caa0",
        labelSub: "#9e8565",
        labelBorder: "#63503b",
      },
    },
  },
  {
    key: "hairpin",
    slug: "hairpin",
    title: "Hairpin",
    tag: "MAC",
    width: 74,
    top: 44,
    style: "aluminum",
    iconFile: "hairpin.png",
    defaultVersion: "--",
    fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif",
    fontSize: 12.5,
    themes: {
      light: {
        bg: "#e4e8ef",
        border: "#c2cad6",
        fg: "#212b38",
        accent: "#97a5b8",
        head: ["#d97a96", "#e4e8ef"],
        labelBg: "#f6f8fb",
        labelFg: "#212b38",
        labelSub: "#637286",
        labelBorder: "#bcc6d4",
        notchFill: "#23272e",
      },
      dark: {
        bg: "#242b36",
        border: "#3c4657",
        fg: "#e0e8f2",
        accent: "#5e6f87",
        head: ["#e087a2", "#9aa8bc"],
        labelBg: "#181d25",
        labelFg: "#cfdced",
        labelSub: "#8293a8",
        labelBorder: "#465266",
        notchFill: "#0d1117",
      },
    },
  },
  {
    key: "gezi",
    slug: "gezi",
    title: "Gezi",
    tag: "RUST",
    width: 82,
    top: 14,
    style: "grid",
    iconFile: "gezi.png",
    defaultVersion: "--",
    fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif",
    fontSize: 13,
    themes: {
      light: {
        bg: "#f3f1e8",
        border: "#cac6b8",
        fg: "#22332a",
        accent: "#2f6a59",
        head: ["#c04736", "#f3f1e8"],
        labelBg: "#fbfaf5",
        labelFg: "#22332a",
        labelSub: "#556b5e",
        labelBorder: "#bdb8a8",
        gridStroke: "rgba(47,106,89,0.12)",
        sealColor: "#c04736",
      },
      dark: {
        bg: "#1f2722",
        border: "#38473e",
        fg: "#dcece3",
        accent: "#6bb39b",
        head: ["#d45d4c", "#9fb8ab"],
        labelBg: "#151b18",
        labelFg: "#98d4bf",
        labelSub: "#7a9c8b",
        labelBorder: "#3d5146",
        gridStroke: "rgba(116,185,162,0.11)",
        sealColor: "#d96352",
      },
    },
  },
  {
    key: "xtoc",
    slug: "xtoc",
    title: "XTOC",
    tag: "EXT",
    width: 76,
    top: 34,
    style: "index",
    iconFile: "xtoc.png",
    defaultVersion: "--",
    fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif",
    fontSize: 13,
    themes: {
      light: {
        bg: "#32475e",
        border: "#223244",
        fg: "#edf3f9",
        accent: "#a8c1db",
        head: ["#a8c1db", "#edf3f9"],
        labelBg: "#eef3f8",
        labelFg: "#223244",
        labelSub: "#526980",
        labelBorder: "#89a0b8",
        iconPlate: "#f3f5f4",
      },
      dark: {
        bg: "#1f2e40",
        border: "#354b66",
        fg: "#dde9f5",
        accent: "#6f92b8",
        head: ["#6f92b8", "#c6daf0"],
        labelBg: "#141e2a",
        labelFg: "#a9c9e8",
        labelSub: "#7291b0",
        labelBorder: "#3e5875",
        iconPlate: "#f3f5f4",
      },
    },
  },
  {
    key: "dashbye",
    slug: "dashbye",
    title: "DashBye",
    tag: "CLI",
    width: 104,
    top: 24,
    style: "manual",
    iconFile: "dashbye.png",
    defaultVersion: "--",
    tilted: true,
    bookendRight: true,
    fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif",
    fontSize: 13,
    themes: {
      light: {
        bg: "#526350",
        border: "#3a4838",
        fg: "#f3f5ef",
        accent: "#d6b97a",
        head: ["#d6b97a", "#f3f5ef"],
        labelBg: "#f2f3ec",
        labelFg: "#2e3c2d",
        labelSub: "#5b6a58",
        labelBorder: "#9ea895",
      },
      dark: {
        bg: "#28362a",
        border: "#425745",
        fg: "#e2eee0",
        accent: "#cca964",
        head: ["#b3904c", "#d3e0d1"],
        labelBg: "#19231b",
        labelFg: "#a8d4a3",
        labelSub: "#7b9c78",
        labelBorder: "#48614c",
      },
    },
  },
];

export function escapeXml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function formatSpineVersion(rawVersion, fallback = "--") {
  const text = String(rawVersion || "").trim();
  if (!text) {
    return fallback;
  }

  if (/^live$/i.test(text)) {
    return "LIVE";
  }

  return text.length <= 16 ? text : "See catalog";
}

function shelfSegmentMarkup(width, mode, { roundLeft = false, roundRight = false } = {}) {
  const s = SHELF_THEME[mode];
  const y = SHELF_Y;

  if (roundLeft) {
    return [
      `  <path d="M 3 ${y} H ${width} V ${y + 4} H 0 V ${y + 3} A 3 3 0 0 1 3 ${y} Z" fill="${s.top}"/>`,
      `  <rect x="0" y="${y + 4}" width="${width}" height="9" fill="${s.mid}"/>`,
      `  <path d="M 0 ${y + 13} H ${width} V ${y + 16} H 3 A 3 3 0 0 1 0 ${y + 13} Z" fill="${s.bot}"/>`,
    ].join("\n");
  }

  if (roundRight) {
    return [
      `  <path d="M 0 ${y} H ${width - 3} A 3 3 0 0 1 ${width} ${y + 3} V ${y + 4} H 0 Z" fill="${s.top}"/>`,
      `  <rect x="0" y="${y + 4}" width="${width}" height="9" fill="${s.mid}"/>`,
      `  <path d="M 0 ${y + 13} H ${width} A 3 3 0 0 1 ${width - 3} ${y + 16} H 0 Z" fill="${s.bot}"/>`,
    ].join("\n");
  }

  return [
    `  <rect x="0" y="${y}" width="${width}" height="4" fill="${s.top}"/>`,
    `  <rect x="0" y="${y + 4}" width="${width}" height="9" fill="${s.mid}"/>`,
    `  <rect x="0" y="${y + 13}" width="${width}" height="3" fill="${s.bot}"/>`,
  ].join("\n");
}

export function renderArimoBookendSvg({ mode, arimoDataUri, bookCount = BOOKSHELF_BOOKS.length }) {
  const s = SHELF_THEME[mode];
  const w = ARIMO_BOOKEND.width;
  const h = ARIMO_BOOKEND.height;
  const countText = `${String(bookCount).padStart(2, "0")} tools shipped`;
  const plaqueRight = w - 16;
  const cx = Math.round((10 + plaqueRight) / 2);
  const bracketX = w - 5;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${escapeXml(ARIMO_BOOKEND.alt)}">
  <style>
    .cur { animation: blink 1.1s step-end infinite; }
    @keyframes blink { 0%,49% { opacity: 1 } 50%,100% { opacity: 0 } }
    @media (prefers-reduced-motion: reduce) { .cur { animation: none; } }
  </style>
  <path d="M 14 16 H ${plaqueRight - 4} Q ${plaqueRight} 16 ${plaqueRight} 20 V 94 Q ${plaqueRight} 98 ${plaqueRight - 4} 98 H ${cx + 6} L ${cx} 105 L ${cx - 6} 98 H 14 Q 10 98 10 94 V 20 Q 10 16 14 16 Z" fill="${s.plaqueBg}" stroke="${s.plaqueStroke}" stroke-width="1.2"/>
  <rect x="14" y="20" width="3" height="3" fill="${s.eyebrow}"/>
  <rect x="${plaqueRight - 7}" y="20" width="3" height="3" fill="${s.eyebrow}"/>
  <rect x="14" y="91" width="3" height="3" fill="${s.eyebrow}"/>
  <rect x="${plaqueRight - 7}" y="91" width="3" height="3" fill="${s.eyebrow}"/>
  <text x="24" y="38" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="9" font-weight="700" letter-spacing="1.2" fill="${s.eyebrow}">EX LIBRIS</text>
  <text x="24" y="58" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif" font-size="14.5" font-weight="700" fill="${s.heading}">Hi, it&apos;s Aries</text>
  <text x="24" y="75" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="9.5" fill="${s.accent}">${escapeXml(countText)}</text>
  <rect x="122" y="66.5" width="5.5" height="9.5" fill="${s.accent}" class="cur"/>
  <text x="24" y="90" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="8.5" fill="${s.muted}">arieszhou.com</text>
  <path d="M ${bracketX} 190 a 2 2 0 0 1 4 0 V 256 H ${bracketX - 19} V 253 H ${bracketX} Z" fill="${s.brassFill}" stroke="${s.brassStroke}" stroke-width="0.7"/>
  <ellipse cx="${cx}" cy="256" rx="48" ry="5" fill="${s.arimoShadow}"/>
  <image x="${cx - 64}" y="124" width="128" height="128" href="${arimoDataUri}" style="image-rendering:pixelated"/>
${shelfSegmentMarkup(w, mode, { roundLeft: true })}
</svg>
`;
}

export function renderBookSpineSvg(book, { mode, version, iconDataUri }) {
  const s = SHELF_THEME[mode];
  const palette = book.themes[mode];
  const w = book.width;
  const h = SHELF_HEIGHT;
  const top = book.top;
  const bookH = SHELF_Y - top;
  const bx = book.tilted ? 14 : 3;
  const bw = book.tilted ? 74 : w - 6;
  const cx = bx + bw / 2;
  const uid = `${book.slug}_${mode}`;
  const labelVersion = formatSpineVersion(version, book.defaultVersion);
  const versionFontSize = labelVersion.length >= 8 ? 8.2 : 9;

  const extraDefs = [];
  const extraStyles = [];
  let patternOverlay = "";
  const ornaments = [];
  let titleBlock = "";
  let iconBlock = "";

  if (book.style === "linen") {
    const weave = mode === "light" ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.04)";
    extraDefs.push(
      `    <pattern id="cloth_${uid}" width="4" height="4" patternUnits="userSpaceOnUse">\n` +
        `      <path d="M 0 2 H 4 M 2 0 V 4" stroke="${weave}" stroke-width="0.5"/>\n` +
        `    </pattern>`
    );
    patternOverlay = `      <rect x="${bx}" y="${top}" width="${bw}" height="${bookH}" rx="3" fill="url(#cloth_${uid})"/>`;
    for (const ry of [top + 14, top + 54, 209, 246]) {
      ornaments.push(
        `      <line x1="${bx + 4}" y1="${ry}" x2="${bx + bw - 4}" y2="${ry}" stroke="${palette.accent}" stroke-width="1.2" opacity="0.78"/>`,
        `      <line x1="${bx + 4}" y1="${ry + 2}" x2="${bx + bw - 4}" y2="${ry + 2}" stroke="#000" stroke-width="0.6" opacity="0.2"/>`
      );
    }
    ornaments.push(
      `      <rect x="${bx + 8}" y="${top + 62}" width="${bw - 16}" height="${202 - (top + 62)}" rx="2" fill="none" stroke="${palette.accent}" stroke-width="0.75" opacity="0.58"/>`
    );
    const iconY = top + 23;
    iconBlock =
      `      <rect x="${cx - 13.5}" y="${iconY - 3}" width="27" height="27" rx="5" fill="${palette.iconPlate}" opacity="0.95"/>\n` +
      `      <image x="${cx - 10.5}" y="${iconY}" width="21" height="21" href="${iconDataUri}" preserveAspectRatio="xMidYMid meet"/>`;
    const titleY = (top + 62 + 202) / 2;
    titleBlock = `      <text x="${cx}" y="${titleY}" text-anchor="middle" dominant-baseline="central" transform="rotate(90 ${cx} ${titleY})" font-family="${book.fontFamily}" font-size="${book.fontSize}" font-weight="700" letter-spacing="0.25" fill="${palette.fg}">${escapeXml(book.title)}</text>`;
  } else if (book.style === "pbz") {
    extraStyles.push(
      "  <style>\n" +
        "    .sig-r { animation: glowR 3.6s ease-in-out infinite; }\n" +
        "    .sig-c { animation: glowC 3.6s ease-in-out infinite; }\n" +
        "    @keyframes glowR { 0%,100% { opacity: 0.95; } 50% { opacity: 0.45; } }\n" +
        "    @keyframes glowC { 0%,100% { opacity: 0.45; } 50% { opacity: 0.95; } }\n" +
        "    @media (prefers-reduced-motion: reduce) { .sig-r, .sig-c { animation: none; opacity: 0.9; } }\n" +
        "  </style>"
    );
    for (const sy of [34, 70, 196, 232]) {
      ornaments.push(
        `      <line x1="${bx + 2}" y1="${sy}" x2="${bx + 10}" y2="${sy}" stroke="${palette.accent}" stroke-width="1" opacity="0.72"/>`
      );
    }
    ornaments.push(
      `      <line x1="${bx + 9}" y1="${top + 10}" x2="${bx + 9}" y2="${SHELF_Y - 10}" stroke="${palette.accent}" stroke-width="0.7" opacity="0.42"/>`,
      `      <circle cx="${cx - 5}" cy="${top + 13}" r="2.8" fill="#e05344" class="sig-r"/>`,
      `      <circle cx="${cx + 5}" cy="${top + 13}" r="2.8" fill="#46b6d6" class="sig-c"/>`
    );
    const slipCx = cx + 2;
    const slipW = 36;
    const slipX = slipCx - slipW / 2;
    ornaments.push(
      `      <rect x="${slipX}" y="68" width="${slipW}" height="100" rx="1.5" fill="${palette.slipBg}" stroke="${palette.accent}" stroke-width="1"/>`,
      `      <rect x="${slipX + 2.5}" y="70.5" width="${slipW - 5}" height="95" fill="none" stroke="${palette.accent}" stroke-width="0.6" opacity="0.7"/>`,
      `      <text x="${slipCx}" y="92" text-anchor="middle" font-family="${book.fontFamily}" font-size="14" font-weight="700" fill="#1c1917">红</text>`,
      `      <text x="${slipCx}" y="114" text-anchor="middle" font-family="${book.fontFamily}" font-size="14" font-weight="700" fill="#1c1917">绿</text>`,
      `      <text x="${slipCx}" y="136" text-anchor="middle" font-family="${book.fontFamily}" font-size="14" font-weight="700" fill="#1c1917">灯</text>`,
      `      <text x="${slipCx}" y="156" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="8" font-weight="700" letter-spacing="1" fill="#8b3328">PBZ</text>`
    );
    const iconY = top + 25;
    iconBlock =
      `      <rect x="${cx - 12.5}" y="${iconY - 2}" width="25" height="25" rx="4" fill="#101218" stroke="${palette.accent}" stroke-width="0.9" opacity="0.9"/>\n` +
      `      <image x="${cx - 10.5}" y="${iconY}" width="21" height="21" href="${iconDataUri}" preserveAspectRatio="xMidYMid meet"/>`;
  } else if (book.style === "parchment") {
    for (const ry of [top + 14, top + 54, 210]) {
      ornaments.push(
        `      <line x1="${bx + 6}" y1="${ry}" x2="${bx + bw - 6}" y2="${ry}" stroke="${palette.accent}" stroke-width="1" opacity="0.65"/>`
      );
    }
    ornaments.push(
      `      <circle cx="${cx}" cy="194" r="6.2" fill="#9c2f27" opacity="0.92"/>`,
      `      <circle cx="${cx}" cy="194" r="3.8" fill="none" stroke="#f4d8c8" stroke-width="0.75" opacity="0.72"/>`
    );
    const iconY = top + 23;
    iconBlock = `      <image x="${cx - 10.5}" y="${iconY}" width="21" height="21" href="${iconDataUri}" preserveAspectRatio="xMidYMid meet"/>`;
    const titleY = (top + 54 + 184) / 2;
    titleBlock = `      <text x="${cx}" y="${titleY}" text-anchor="middle" dominant-baseline="central" transform="rotate(90 ${cx} ${titleY})" font-family="${book.fontFamily}" font-size="${book.fontSize}" font-weight="700" letter-spacing="0.35" fill="${palette.fg}">${escapeXml(book.title)}</text>`;
  } else if (book.style === "aluminum") {
    const notchW = Number((bw * 0.44).toFixed(2));
    const notchX = Number((cx - notchW / 2).toFixed(2));
    ornaments.push(
      `      <path d="M ${notchX} ${top} h ${notchW} v 6 a 3 3 0 0 1 -3 3 h ${Number((-(notchW - 6)).toFixed(2))} a 3 3 0 0 1 -3 -3 z" fill="${palette.notchFill}" opacity="0.88"/>`,
      `      <line x1="${bx + 6}" y1="${top + 52}" x2="${bx + bw - 6}" y2="${top + 52}" stroke="${palette.accent}" stroke-width="0.9" opacity="0.55"/>`,
      `      <line x1="${bx + 6}" y1="210" x2="${bx + bw - 6}" y2="210" stroke="${palette.accent}" stroke-width="0.9" opacity="0.55"/>`
    );
    const iconY = top + 23;
    iconBlock = `      <image x="${cx - 10.5}" y="${iconY}" width="21" height="21" href="${iconDataUri}" preserveAspectRatio="xMidYMid meet"/>`;
    const titleY = (top + 52 + 210) / 2;
    titleBlock = `      <text x="${cx}" y="${titleY}" text-anchor="middle" dominant-baseline="central" transform="rotate(90 ${cx} ${titleY})" font-family="${book.fontFamily}" font-size="${book.fontSize}" font-weight="700" letter-spacing="0.35" fill="${palette.fg}">${escapeXml(book.title)}</text>`;
  } else if (book.style === "grid") {
    extraDefs.push(
      `    <pattern id="grid_${uid}" width="8" height="8" patternUnits="userSpaceOnUse">\n` +
        `      <path d="M 8 0 L 0 0 0 8" fill="none" stroke="${palette.gridStroke}" stroke-width="0.7"/>\n` +
        `    </pattern>`
    );
    patternOverlay = `      <rect x="${bx}" y="${top}" width="${bw}" height="${bookH}" rx="3" fill="url(#grid_${uid})"/>`;
    ornaments.push(
      `      <line x1="${bx + 8}" y1="${top + 54}" x2="${bx + bw - 8}" y2="${top + 54}" stroke="${palette.accent}" stroke-width="1.2" opacity="0.7"/>`,
      `      <line x1="${bx + 8}" y1="210" x2="${bx + bw - 8}" y2="210" stroke="${palette.accent}" stroke-width="1.2" opacity="0.7"/>`,
      `      <rect x="${cx - 10}" y="182" width="20" height="22" rx="2" fill="none" stroke="${palette.sealColor}" stroke-width="1.05"/>`,
      `      <text x="${cx}" y="197" text-anchor="middle" font-family="'Songti SC','PingFang SC',serif" font-size="11" font-weight="700" fill="${palette.sealColor}">格</text>`
    );
    const iconY = top + 23;
    iconBlock = `      <image x="${cx - 10.5}" y="${iconY}" width="21" height="21" href="${iconDataUri}" preserveAspectRatio="xMidYMid meet"/>`;
    const titleY = (top + 54 + 178) / 2;
    titleBlock = `      <text x="${cx}" y="${titleY}" text-anchor="middle" dominant-baseline="central" transform="rotate(90 ${cx} ${titleY})" font-family="${book.fontFamily}" font-size="${book.fontSize}" font-weight="700" letter-spacing="0.35" fill="${palette.fg}">${escapeXml(book.title)}</text>`;
  } else if (book.style === "index") {
    for (let i = 0; i < 6; i += 1) {
      const ny = 102 + i * 16;
      ornaments.push(
        `      <rect x="${bx + bw - 6}" y="${ny}" width="6" height="8" rx="1" fill="${palette.accent}" opacity="0.35"/>`
      );
    }
    for (const ry of [top + 16, top + 54, 210]) {
      ornaments.push(
        `      <line x1="${bx + 5}" y1="${ry}" x2="${bx + bw - 5}" y2="${ry}" stroke="${palette.accent}" stroke-width="1" opacity="0.6"/>`
      );
    }
    const iconY = top + 23;
    iconBlock =
      `      <rect x="${cx - 13}" y="${iconY - 2.5}" width="26" height="26" rx="5" fill="${palette.iconPlate}" opacity="0.95"/>\n` +
      `      <image x="${cx - 10.5}" y="${iconY}" width="21" height="21" href="${iconDataUri}" preserveAspectRatio="xMidYMid meet"/>`;
    const titleY = (top + 54 + 210) / 2;
    titleBlock = `      <text x="${cx}" y="${titleY}" text-anchor="middle" dominant-baseline="central" transform="rotate(90 ${cx} ${titleY})" font-family="${book.fontFamily}" font-size="${book.fontSize}" font-weight="700" letter-spacing="0.35" fill="${palette.fg}">${escapeXml(book.title)}</text>`;
  } else if (book.style === "manual") {
    ornaments.push(
      `      <rect x="${bx}" y="${top + 12}" width="${bw}" height="5" fill="${palette.accent}" opacity="0.78"/>`,
      `      <line x1="${bx + 5}" y1="${top + 54}" x2="${bx + bw - 5}" y2="${top + 54}" stroke="${palette.accent}" stroke-width="1" opacity="0.55"/>`,
      `      <line x1="${bx + 5}" y1="210" x2="${bx + bw - 5}" y2="210" stroke="${palette.accent}" stroke-width="1" opacity="0.55"/>`
    );
    const iconY = top + 23;
    iconBlock = `      <image x="${cx - 12}" y="${iconY}" width="24" height="24" href="${iconDataUri}" preserveAspectRatio="xMidYMid meet"/>`;
    const titleY = (top + 54 + 210) / 2;
    titleBlock = `      <text x="${cx}" y="${titleY}" text-anchor="middle" dominant-baseline="central" transform="rotate(90 ${cx} ${titleY})" font-family="${book.fontFamily}" font-size="${book.fontSize}" font-weight="700" letter-spacing="0.35" fill="${palette.fg}">${escapeXml(book.title)}</text>`;
  }

  const labelW = Math.min(bw - 12, 62);
  const labelX = cx - labelW / 2;
  const labelFit = labelVersion.length > 10 ? ` textLength="${labelW - 6}" lengthAdjust="spacingAndGlyphs"` : "";
  const tiltTransform = book.tilted ? ` transform="translate(0, 3.6) rotate(-2.6 ${bx} ${SHELF_Y})"` : "";
  const rightBookend = book.bookendRight
    ? `  <path d="M ${w - 25} 256 H ${w - 4} V 184 a 2 2 0 0 0 -4 0 V 253 H ${w - 25} Z" fill="${s.brassFill}" stroke="${s.brassStroke}" stroke-width="0.7"/>`
    : "";

  const ariaLabel = `${book.title} (${String(version || "").trim() || labelVersion})`;
  const lines = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${escapeXml(ariaLabel)}">`,
    ...extraStyles,
    "  <defs>",
    `    <clipPath id="above_${uid}">`,
    `      <rect x="0" y="0" width="${w}" height="${SHELF_Y}"/>`,
    "    </clipPath>",
    `    <linearGradient id="cyl_${uid}" x1="0" y1="0" x2="1" y2="0">`,
    `      <stop offset="0%" stop-color="#ffffff" stop-opacity="${s.cylHighlight}"/>`,
    `      <stop offset="10%" stop-color="#ffffff" stop-opacity="${s.cylHighlightSoft}"/>`,
    `      <stop offset="22%" stop-color="#000000" stop-opacity="0"/>`,
    `      <stop offset="82%" stop-color="#000000" stop-opacity="0"/>`,
    `      <stop offset="94%" stop-color="#000000" stop-opacity="${s.cylShadeSoft}"/>`,
    `      <stop offset="100%" stop-color="#000000" stop-opacity="${s.cylShade}"/>`,
    "    </linearGradient>",
    `    <linearGradient id="head_${uid}" x1="0" y1="0" x2="1" y2="0">`,
    `      <stop offset="0%" stop-color="${palette.head[0]}"/>`,
    `      <stop offset="50%" stop-color="${palette.head[1]}"/>`,
    `      <stop offset="100%" stop-color="${palette.head[0]}"/>`,
    "    </linearGradient>",
    ...extraDefs,
    "  </defs>",
    `  <rect x="${bx - 1}" y="255" width="${bw + 4}" height="4" rx="2" fill="${s.shadow}"/>`,
    `  <g clip-path="url(#above_${uid})">`,
    `    <g${tiltTransform}>`,
    `      <rect x="${bx + 4}" y="${top - 2.5}" width="${bw - 8}" height="3" rx="1.5" fill="url(#head_${uid})"/>`,
    `      <rect x="${bx}" y="${top}" width="${bw}" height="${bookH}" rx="3" fill="${palette.bg}" stroke="${palette.border}" stroke-width="0.9"/>`,
    ...(patternOverlay ? [patternOverlay] : []),
    ...ornaments,
    iconBlock,
    ...(titleBlock ? [titleBlock] : []),
    `      <rect x="${labelX}" y="217" width="${labelW}" height="28" rx="2" fill="${palette.labelBg}" stroke="${palette.labelBorder}" stroke-width="0.75"/>`,
    `      <text x="${cx}" y="228.5" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="${versionFontSize}" font-weight="700" fill="${palette.labelFg}"${labelFit}>${escapeXml(labelVersion)}</text>`,
    `      <text x="${cx}" y="239" text-anchor="middle" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="7.5" letter-spacing="0.5" fill="${palette.labelSub}">${escapeXml(book.tag)}</text>`,
    `      <rect x="${bx}" y="${top}" width="${bw}" height="${bookH}" rx="3" fill="url(#cyl_${uid})" pointer-events="none"/>`,
    "    </g>",
    "  </g>",
    ...(rightBookend ? [rightBookend] : []),
    shelfSegmentMarkup(w, mode, { roundRight: Boolean(book.bookendRight) }),
    "</svg>",
    "",
  ];

  return lines.join("\n");
}

async function readPngDataUri(filePath) {
  const bytes = await readFile(filePath);
  return `data:image/png;base64,${bytes.toString("base64")}`;
}

async function writeIfChanged(filePath, content) {
  try {
    const existing = await readFile(filePath, "utf8");
    if (existing === content) {
      return false;
    }
  } catch (error) {
    if (error?.code !== "ENOENT") {
      throw error;
    }
  }
  await writeFile(filePath, content, "utf8");
  return true;
}

export async function renderBookshelf({
  assetsRoot = fileURLToPath(new URL("../assets", import.meta.url)),
  outDir = fileURLToPath(new URL("../assets/bookshelf", import.meta.url)),
  versions = {},
} = {}) {
  await mkdir(outDir, { recursive: true });

  const arimoDataUri = await readPngDataUri(join(assetsRoot, "bookshelf", "arimo.png"));
  const iconDataUris = Object.fromEntries(
    await Promise.all(
      BOOKSHELF_BOOKS.map(async (book) => [
        book.key,
        await readPngDataUri(join(assetsRoot, "projects", book.iconFile)),
      ])
    )
  );

  const written = [];
  for (const mode of ["light", "dark"]) {
    const arimoPath = join(outDir, `${ARIMO_BOOKEND.slug}-${mode}.svg`);
    const arimoSvg = renderArimoBookendSvg({ mode, arimoDataUri });
    if (await writeIfChanged(arimoPath, arimoSvg)) {
      written.push(arimoPath);
    }

    for (const book of BOOKSHELF_BOOKS) {
      const bookPath = join(outDir, `${book.slug}-${mode}.svg`);
      const bookSvg = renderBookSpineSvg(book, {
        mode,
        version: versions[book.key],
        iconDataUri: iconDataUris[book.key],
      });
      if (await writeIfChanged(bookPath, bookSvg)) {
        written.push(bookPath);
      }
    }
  }

  return written;
}

// Decode README entities exactly once, including spacing before the date.
const README_ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', nbsp: " " };

export function extractReadmeVersions(readme) {
  const versions = {};
  for (const book of BOOKSHELF_BOOKS) {
    const startMarker = `<!-- RELEASE:${book.key}:START -->`;
    const endMarker = `<!-- RELEASE:${book.key}:END -->`;
    const start = readme.indexOf(startMarker);
    const end = readme.indexOf(endMarker);
    if (start === -1 || end === -1 || end < start) {
      continue;
    }

    const body = readme.slice(start + startMarker.length, end).trim();
    const linkMatch = body.match(/<a\b[^>]*>([^<]+)<\/a>/i);
    const plain = (linkMatch ? linkMatch[1] : body.replace(/<[^>]+>/g, "").split("·")[0])
      .replace(/&(amp|lt|gt|quot|nbsp);/g, (_, entity) => README_ENTITIES[entity])
      .trim();
    if (plain && !/^no release yet$/i.test(plain)) {
      versions[book.key] = plain;
    }
  }
  return versions;
}

const isDirectExecution =
  process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectExecution) {
  const readmePath = process.env.README_PATH
    ? resolve(process.env.README_PATH)
    : fileURLToPath(new URL("../README.md", import.meta.url));
  const outDir = process.env.BOOKSHELF_DIR
    ? resolve(process.env.BOOKSHELF_DIR)
    : resolve(dirname(readmePath), "assets/bookshelf");
  const readme = await readFile(readmePath, "utf8");
  const versions = extractReadmeVersions(readme);
  await renderBookshelf({ outDir, versions });
}
