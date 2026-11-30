import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { deflateSync } from "node:zlib";

const root = resolve(process.cwd());
const outDir = resolve(root, "assets", "images");
mkdirSync(outDir, { recursive: true });

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function crc32(buffer) {
  let c = 0xffffffff;
  for (const byte of buffer) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const typeBuffer = Buffer.from(type);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const checksum = Buffer.alloc(4);
  checksum.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])));
  return Buffer.concat([length, typeBuffer, data, checksum]);
}

function png(width, height, painter) {
  const pixels = Buffer.alloc(width * height * 3);
  const color = (hex) => [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16)
  ];
  const set = (x, y, hex, alpha = 1) => {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    const [r, g, b] = Array.isArray(hex) ? hex : color(hex);
    const at = (y * width + x) * 3;
    pixels[at] = Math.round(pixels[at] * (1 - alpha) + r * alpha);
    pixels[at + 1] = Math.round(pixels[at + 1] * (1 - alpha) + g * alpha);
    pixels[at + 2] = Math.round(pixels[at + 2] * (1 - alpha) + b * alpha);
  };
  const api = {
    width,
    height,
    fill(hex) {
      for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) set(x, y, hex);
    },
    rect(x, y, w, h, hex, alpha = 1) {
      for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) set(xx, yy, hex, alpha);
    },
    dot(cx, cy, radius, hex, alpha = 1) {
      const r2 = radius * radius;
      for (let y = Math.floor(cy - radius); y <= cy + radius; y++) {
        for (let x = Math.floor(cx - radius); x <= cx + radius; x++) {
          if ((x - cx) ** 2 + (y - cy) ** 2 <= r2) set(x, y, hex, alpha);
        }
      }
    },
    line(x1, y1, x2, y2, thickness, hex, alpha = 1) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const steps = Math.max(Math.abs(dx), Math.abs(dy));
      for (let i = 0; i <= steps; i++) {
        const t = steps === 0 ? 0 : i / steps;
        api.dot(x1 + dx * t, y1 + dy * t, thickness / 2, hex, alpha);
      }
    },
    curve(points, thickness, hex, alpha = 1) {
      for (let i = 1; i < points.length; i++) {
        api.line(points[i - 1][0], points[i - 1][1], points[i][0], points[i][1], thickness, hex, alpha);
      }
    },
    set
  };
  painter(api);
  const raw = Buffer.alloc((width * 3 + 1) * height);
  for (let y = 0; y < height; y++) {
    const rowStart = y * (width * 3 + 1);
    raw[rowStart] = 0;
    pixels.copy(raw, rowStart + 1, y * width * 3, (y + 1) * width * 3);
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header[8] = 8;
  header[9] = 2;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", header),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0))
  ]);
}

function riverMap() {
  return png(900, 1180, (p) => {
    p.fill("#0d2534");
    const bands = ["#123043", "#173a50", "#1c445c", "#214e68", "#285a75"];
    bands.forEach((hex, i) => {
      const y = 260 + i * 150;
      p.curve([[0, y], [126, y - 92 + i * 12], [260, y + 44], [420, y - 34], [575, y + 70], [735, y - 20], [900, y + 34]], 3, hex, 0.9);
    });
    const river = [[-40, 520], [100, 470], [188, 514], [268, 580], [372, 590], [458, 535], [544, 560], [624, 640], [735, 660], [940, 632]];
    p.curve(river, 58, "#1c6e9d", 0.72);
    p.curve(river, 30, "#8fd1ee", 0.92);
    p.curve(river.map(([x, y]) => [x, y - 8]), 3, "#d8f2ff", 0.9);
    const nodes = [[204, 304], [402, 250], [598, 362], [708, 510], [326, 692], [594, 804]];
    nodes.forEach(([x, y], i) => {
      p.dot(x, y, 42, "#54b8e8", 0.2);
      p.dot(x, y, 10, "#e9f8ff");
      p.rect(x + 18, y - 36, 112 + (i % 2) * 52, 4, "#77c6e9", 0.8);
      p.rect(x + 18, y - 23, 58 + (i % 3) * 26, 3, "#77c6e9", 0.5);
    });
    for (let i = 0; i < 260; i++) {
      const x = (i * 137 + 59) % 900;
      const y = (i * 211 + 31) % 1180;
      p.dot(x, y, 1, "#a9def5", 0.18);
    }
    p.rect(56, 82, 148, 5, "#77c6e9");
    p.rect(56, 100, 270, 3, "#77c6e9", 0.62);
    p.rect(56, 111, 204, 3, "#77c6e9", 0.42);
  });
}

function systemMap() {
  return png(1400, 920, (p) => {
    p.fill("#e7f0f5");
    const nodes = [[220, 680], [510, 330], [805, 570], [1120, 250], [1180, 690]];
    const links = [[0, 1], [1, 2], [2, 3], [2, 4], [1, 4]];
    links.forEach(([a, b], i) => {
      const [x1, y1] = nodes[a];
      const [x2, y2] = nodes[b];
      p.line(x1, y1, x2, y2, 8, "#1463d8", 0.2);
      p.line(x1, y1, x2, y2, 2, "#1463d8", 0.8);
      for (let j = 1; j < 7; j++) {
        const t = j / 7;
        p.dot(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, 5 + (i % 2), "#1463d8", 0.6);
      }
    });
    nodes.forEach(([x, y], i) => {
      p.rect(x - 62, y - 62, 124, 124, i === 2 ? "#1463d8" : "#f6fafc");
      p.rect(x - 42, y - 22, 84, 8, i === 2 ? "#d9ecff" : "#173747");
      p.rect(x - 42, y + 1, 62 - (i % 2) * 18, 5, i === 2 ? "#a8cfff" : "#6d8998");
      p.rect(x - 42, y + 18, 44, 5, i === 2 ? "#a8cfff" : "#6d8998");
    });
    for (let i = 0; i < 120; i++) {
      const x = (i * 173 + 40) % 1400;
      const y = (i * 97 + 60) % 920;
      p.dot(x, y, 2, "#1463d8", 0.12);
    }
    p.rect(72, 70, 250, 18, "#173747");
    p.rect(72, 108, 402, 10, "#173747", 0.5);
    p.rect(72, 134, 320, 10, "#173747", 0.3);
  });
}

function notebook() {
  return png(900, 1180, (p) => {
    p.fill("#f2f6f8");
    p.rect(64, 72, 772, 1036, "#dbe7ed");
    p.rect(82, 90, 736, 1000, "#f7fafb");
    for (let i = 0; i < 12; i++) p.dot(106, 148 + i * 74, 9, "#6f8a99", 0.35);
    for (let i = 0; i < 9; i++) {
      p.rect(152, 156 + i * 88, 560 - (i % 3) * 90, 11, "#173747", 0.76);
      p.rect(152, 182 + i * 88, 610 - (i % 4) * 120, 6, "#607b8b", 0.32);
    }
    p.rect(152, 720, 430, 128, "#1463d8");
    p.rect(176, 750, 310, 9, "#dcecff");
    p.rect(176, 776, 250, 7, "#dcecff", 0.75);
    p.rect(176, 798, 350, 7, "#dcecff", 0.55);
    p.line(742, 160, 742, 958, 3, "#7e99a8", 0.35);
    p.dot(742, 580, 17, "#1463d8", 0.24);
    p.dot(742, 580, 6, "#1463d8");
  });
}

function constellation() {
  return png(1400, 920, (p) => {
    p.fill("#0b1a25");
    for (let i = 0; i < 340; i++) {
      const x = (i * 263 + 37) % 1400;
      const y = (i * 149 + 71) % 920;
      p.dot(x, y, i % 9 === 0 ? 2 : 1, "#d8eef9", 0.16 + (i % 4) * 0.04);
    }
    const stars = [[140, 690], [278, 420], [410, 520], [570, 220], [760, 390], [940, 270], [1120, 470], [1280, 190]];
    stars.forEach(([x, y], i) => {
      p.dot(x, y, 52, "#6fc5e8", 0.08);
      p.dot(x, y, 8, i === 4 ? "#86d8f7" : "#e1f5ff");
      p.rect(x - 44, y + 46, 100 + (i % 3) * 22, 3, "#6fc5e8", 0.53);
    });
    for (let i = 1; i < stars.length; i++) {
      p.line(stars[i - 1][0], stars[i - 1][1], stars[i][0], stars[i][1], 2, "#70c4e9", 0.38);
    }
    p.curve([[0, 820], [210, 748], [410, 782], [632, 714], [870, 770], [1110, 690], [1400, 724]], 3, "#5a9fc0", 0.5);
    p.curve([[0, 858], [210, 786], [410, 820], [632, 752], [870, 808], [1110, 728], [1400, 762]], 2, "#5a9fc0", 0.35);
  });
}

function principles() {
  return png(900, 1180, (p) => {
    p.fill("#dfeaf0");
    p.rect(94, 76, 712, 1028, "#f7fafb");
    p.rect(132, 130, 320, 24, "#173747");
    p.rect(132, 176, 520, 8, "#5e7887", 0.52);
    p.rect(132, 197, 448, 8, "#5e7887", 0.35);
    const rows = [282, 430, 578, 726];
    rows.forEach((y, i) => {
      p.rect(132, y, 42, 42, i === 1 ? "#0d63d8" : "#b9cbd4");
      p.rect(194, y + 3, 340 - i * 26, 12, "#173747", 0.9);
      p.rect(194, y + 34, 476 - i * 44, 7, "#5e7887", 0.38);
      p.rect(132, y + 96, 604, 2, "#7d95a2", 0.25);
    });
    p.rect(132, 902, 226, 92, "#0d2534");
    p.rect(158, 930, 130, 7, "#d8ecf7");
    p.rect(158, 952, 164, 5, "#8fd1ee", 0.8);
    p.dot(706, 946, 34, "#0d63d8", 0.18);
    p.dot(706, 946, 10, "#0d63d8");
  });
}

function linkIndex() {
  return png(1280, 760, (p) => {
    p.fill("#0d2534");
    const cells = [
      [70, 90, 340, 160], [450, 90, 250, 160], [740, 90, 470, 160],
      [70, 286, 250, 170], [360, 286, 390, 170], [790, 286, 420, 170],
      [70, 492, 470, 180], [580, 492, 250, 180], [870, 492, 340, 180]
    ];
    cells.forEach(([x, y, w, h], i) => {
      p.rect(x, y, w, h, i === 4 ? "#0d63d8" : "#17394b");
      p.rect(x + 26, y + 28, Math.min(w - 52, 170 + (i % 3) * 34), 8, i === 4 ? "#dcecff" : "#8fd1ee", 0.85);
      p.rect(x + 26, y + 54, Math.min(w - 52, 110 + (i % 4) * 28), 4, "#b8ced9", 0.42);
    });
    for (let i = 0; i < 80; i++) {
      p.dot((i * 137 + 42) % 1280, (i * 83 + 35) % 760, 1, "#d7eef9", 0.16);
    }
  });
}

const assets = [
  ["river-map.png", riverMap()],
  ["system-map.png", systemMap()],
  ["field-notebook.png", notebook()],
  ["learning-constellation.png", constellation()],
  ["principles.png", principles()],
  ["link-index.png", linkIndex()]
];

for (const [name, data] of assets) {
  const filepath = resolve(outDir, name);
  if (existsSync(filepath)) {
    console.log(`kept ${filepath}`);
    continue;
  }
  writeFileSync(filepath, data);
  console.log(`created ${filepath}`);
}
