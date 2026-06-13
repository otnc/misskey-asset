import { readdir } from "node:fs/promises";
import { join, parse } from "node:path";
import sharp from "sharp";

// 入力ディレクトリと出力ディレクトリ
const INPUT_DIR = "img";
const OUTPUT_DIR = "img";

async function convert(file) {
  const { name } = parse(file);
  const inputPath = join(INPUT_DIR, file);
  const outputPath = join(OUTPUT_DIR, `${name}.png`);

  await sharp(inputPath)
    .png({
      compressionLevel: 9, // 可逆圧縮（画質劣化なし）でファイルを最小化
      adaptiveFiltering: true,
    })
    .toFile(outputPath);

  console.log(`${inputPath} -> ${outputPath}`);
}

const files = (await readdir(INPUT_DIR)).filter((f) => /\.jpe?g$/i.test(f));

if (files.length === 0) {
  console.log(`${INPUT_DIR}/ に jpg ファイルが見つかりませんでした。`);
} else {
  await Promise.all(files.map(convert));
  console.log(`完了: ${files.length} 件を変換しました。`);
}
