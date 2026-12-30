# Orbit Lens
人工衛星の公開GP軌道要素をブラウザ内でSGP4伝播し、回転可能な地球上に推定位置・軌道・地上軌跡を描画する試作アプリ。

## ローカル開発
Node.js 22以上。
```bash
npm ci
npm run build
npm run test
npx --yes http-server dist -p 4173
```
静的ホスティング対応。APIキー、DB、専用バックエンド不要。
最初の表示はCelesTrak SGP4チュートリアルの2026-06-19のISS公開データを用いた歴史的デモ。
「最新の軌道データを取得」でCelesTrakのCSVを取得しローカルキャッシュに保存する。
同じデータセットの取得は2時間間隔。失敗時は繰り返さず、既存のCSV、OMM JSON、TLEファイルを読み込める。
座標は推定値であり実際の測位データではない。通過予測は仰角10度以上の幾何学的な通過で、肉眼での視認可能性は未判定。
地球は球体を投影したキャンバスで、全球衛星画像を表面に描画する。立体地形やリアルタイムの気象画像は利用していない。

## データとライブラリ
- CelesTrak GP: https://celestrak.org/NORAD/documentation/gp-data-formats.php
- CelesTrak 利用ポリシー: https://celestrak.org/usage-policy.php
- 初期データ: https://celestrak.org/software/tutorials/sgp4.php
- satellite.js / SGP4: https://github.com/shashwatak/satellite-js
- 地図: Natural Earth public-domain boundaries via world-atlas
- d3-geo / topojson-client / esbuild

### 地球観測画像
NASA EOSDIS GIBS の BlueMarble_ShadedRelief_Bathymetry を WMS（EPSG:4326、2048×1024）で取得した過去の全球合成画像を使用。リアルタイム画像ではありません。出典: https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi

陰影、大気の発光は演出であり、実際の日照や気象状況ではありません。Natural Earth の地図表示にも切り替え可能です。衛星軌道と画像は同じ地理座標系に投影しています。NASAによる承認・提携を示すものではありません。

## ライセンス・利用条件
依存ライブラリのライセンスは `dist/licenses/` を参照してください。観測画像・軌道データには提供元の利用条件が適用されます。アプリ本体の再配布ライセンスは未設定です。
