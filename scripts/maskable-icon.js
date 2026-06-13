import { mkdir } from "node:fs/promises";
import sharp from "sharp";

// 元アイコン
const SOURCE = "img/icon.jpg";
const OUTPUT_DIR = "img";

// 余白（背景）の塗り色。円形/角丸クロップされる余白部分を埋める。
const BG_COLOR = { r: 200, g: 200, b: 200 }; // #C8C8C8

// 余白（各辺）の幅。サイズに対する割合で指定（0.01 = 各辺1%）。
const PADDING_RATIO = 0.01;

// 出力する解像度（px、正方形）
const SIZES = [192, 512];

async function generate(size) {
  const padding = Math.round(size * PADDING_RATIO);
  const content = size - padding * 2;

  // アイコン本体をセーフゾーンサイズに縮小
  const icon = await sharp(SOURCE)
    .resize(content, content, { fit: "cover" })
    .toBuffer();

  const outputPath = `${OUTPUT_DIR}/icon-${size}.png`;

  // 塗り潰し背景の中央にアイコンを合成
  await sharp({
    create: {
      width: size,
      height: size,
      channels: 3,
      background: BG_COLOR,
    },
  })
    .composite([{ input: icon, gravity: "centre" }])
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toFile(outputPath);

  console.log(`${outputPath} (${size}x${size}, 中身 ${content}px)`);
}

await mkdir(OUTPUT_DIR, { recursive: true });

for (const size of SIZES) {
  await generate(size);
}

console.log(`完了: マスカブルアイコンを ${SIZES.length} サイズ生成しました。`);
