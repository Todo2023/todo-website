/*
 * 画像ファイルの復元（ビルドのたびに自動で動きます）。
 *
 * 写真などのバイナリファイルは、GitHubへのアップロード経路の都合で
 * そのままではリポジトリに入れられないため、base64形式のテキスト
 * （scripts/assets/ の *.b64）として保存しています。
 * このスクリプトが、ビルド前に public/images/ へ実ファイルに戻します。
 *
 * 写真を追加・差し替えたいときは、JPEGを base64 に変換した
 * 「<ファイル名>.b64」を scripts/assets/ に置いてください。
 * 例）pakutaso-dialogue.jpg → scripts/assets/pakutaso-dialogue.jpg.b64
 */
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import { join, basename } from 'node:path';

const assetsDir = join('scripts', 'assets');
const outDir = join('public', 'images');
mkdirSync(outDir, { recursive: true });

for (const name of readdirSync(assetsDir)) {
  if (!name.endsWith('.b64')) continue;
  const outName = basename(name, '.b64');
  const b64 = readFileSync(join(assetsDir, name), 'utf8').replace(/\s+/g, '');
  writeFileSync(join(outDir, outName), Buffer.from(b64, 'base64'));
  console.log(`画像を復元しました: public/images/${outName}`);
}
