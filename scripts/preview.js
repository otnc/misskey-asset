import sharp from "sharp";

// MkResult（MisskeyのnotFound/empty/error表示）の実際の見え方を確認するプレビュー。
// 仕様: height=128px / border-radius=16px で表示される。
const NAMES = ["not-found", "info", "error"];
const SIZE = 128; // 表示高さ(px)
const RADIUS = 16; // 角丸(px)
const GAP = 24;
const OUTPUT = "img/_preview128.png";

async function roundedTile(name) {
  const buf = await sharp(`img/${name}.png`).resize(SIZE, SIZE).png().toBuffer();
  const mask = Buffer.from(
    `<svg width="${SIZE}" height="${SIZE}"><rect width="${SIZE}" height="${SIZE}" rx="${RADIUS}" ry="${RADIUS}"/></svg>`,
  );
  return sharp(buf).composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
}

const tiles = await Promise.all(NAMES.map(roundedTile));

const width = SIZE * NAMES.length + GAP * (NAMES.length + 1);
const height = SIZE + GAP * 2;

await sharp({
  create: { width, height, channels: 4, background: { r: 24, g: 26, b: 34, alpha: 1 } },
})
  .composite(tiles.map((input, i) => ({ input, left: GAP + i * (SIZE + GAP), top: GAP })))
  .png()
  .toFile(OUTPUT);

console.log(`プレビューを生成しました: ${OUTPUT} (${SIZE}px / 角丸${RADIUS}px)`);
