import { readdir } from "node:fs/promises";
import { join, parse } from "node:path";
import sharp from "sharp";

// SVG を PNG にレンダリングする。SVG内の width/height をそのまま使用。
const INPUT_DIR = "svg";
const OUTPUT_DIR = "img";

// 解像度を上げたい場合の倍率（2 なら2倍ピクセルで描画）
const DENSITY_SCALE = 2;

async function render(file) {
  const { name } = parse(file);
  const inputPath = join(INPUT_DIR, file);
  const outputPath = join(OUTPUT_DIR, `${name}.png`);

  // density を上げてベクターを高解像度ラスタライズ
  await sharp(inputPath, { density: 72 * DENSITY_SCALE })
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toFile(outputPath);

  console.log(`${inputPath} -> ${outputPath}`);
}

const files = (await readdir(INPUT_DIR)).filter((f) => /\.svg$/i.test(f));

if (files.length === 0) {
  console.log(`${INPUT_DIR}/ に svg ファイルが見つかりませんでした。`);
} else {
  await Promise.all(files.map(render));
  console.log(`完了: ${files.length} 件を PNG に変換しました。`);
}
