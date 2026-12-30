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
地球は球体を投影したキャンバスで、3D地形や写真タイルは利用していない。

## データとライブラリ
- CelesTrak GP: https://celestrak.org/NORAD/documentation/gp-data-formats.php
- CelesTrak 利用ポリシー: https://celestrak.org/usage-policy.php
- 初期データ: https://celestrak.org/software/tutorials/sgp4.php
- satellite.js / SGP4: https://github.com/shashwatak/satellite-js
- 地図: Natural Earth public-domain boundaries via world-atlas
- d3-geo / topojson-client / esbuild

### Globe imagery
The default globe uses NASA EOSDIS GIBS BlueMarble_ShadedRelief_Bathymetry (historical global mosaic, not live imagery): https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi . Retrieved as a 2048×1024 WMS EPSG:4326 image. Camera-relative illumination and atmosphere are illustrative, not solar/weather simulation. Natural Earth vector view remains available. The inverse orthographic image projection shares the same geographic coordinate system as the orbital overlay.
