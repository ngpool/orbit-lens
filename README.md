# Orbit Lens
人工衛星の公開GP軌道要素をブラウザ内でSGP4伝播し、回転可能な地球上に推定位置・軌道・地上軌跡を描画する試作アプリ。

## 技術構成

ブラウザ内で軌道計算・描画を行う静的Webアプリです。

| 分類 | 使用技術 | 用途 |
| --- | --- | --- |
| 言語 | JavaScript（ES Modules）、HTML、CSS | アプリ処理・画面・スタイル |
| フレームワーク | なし（素のJavaScript） | DOMを直接操作 |
| 描画 | Canvas 2D | 地球・衛星・軌道の描画 |
| 軌道計算 | satellite.js | SGP4による位置推定・座標変換 |
| 地図処理 | d3-geo、topojson-client | 地球の投影・地図データの変換 |
| 地図データ | world-atlas / Natural Earth | 陸地・国境 |
| ビルド | esbuild | JavaScriptの結合・圧縮 |
| 開発環境 | Node.js 22以上、npm | 依存管理・ビルド |
| テスト | Node.js標準のテスト機能（node --test） | 軌道計算・投影の検証 |
| ローカル配信 | http-server または Python http.server | dist/ の静的ファイルを配信 |

### 外部API・画像・データ保存

- CelesTrak GP API（https://celestrak.org/NORAD/elements/gp.php）から軌道データをCSVで取得します。対象は宇宙ステーション・気象衛星・GPS衛星・地球観測衛星です。
- 衛星トラッカーはNASA EOSDIS GIBS由来のBlue Marble画像を `dist/assets/blue-marble.jpg` として読み込みます。衛星トラッカーの地球画像表示では、実行時にNASA APIへ問い合わせません。画像の読み込みに失敗した場合は地図表示に切り替えます。
- 取得した軌道データと取得試行時刻は、ブラウザの `localStorage` に保存します。
- CSV・OMM JSON・TLE形式のファイルを読み込めます。
- 専用バックエンド・サーバー側ミドルウェア・DB・認証機能は使用していません。APIキーも不要です。

- 地球観測（Earth Chronicle）はNASA GIBS WMSからMODIS・HLS画像を取得します。用意済みの地点・日付では同梱画像を使い、地点や日付の変更時に外部APIへ接続します。

### 配信・ソース管理

GitHubでソースを管理しています。既存の公開サイトへのGitHubからの自動デプロイは未設定です。

ビルド済みの `dist/` は、Pythonでも配信できます。

```powershell
cd C:\Users\u11b1\orbit-lens
py -m http.server 4173 --bind 127.0.0.1 --directory dist
```

起動後、http://localhost:4173 を開きます。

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

## Earth Chronicle（地球観測）
同一プラットフォームの `dist/earth-chronicle/index.html` から、異なる観測日の衛星画像を比較できます。上部のタブで衛星トラッカーと往復できます。
- NASA GIBS WMS: MODIS Terra 真色（広域、2000年以降）、HLS S30（Sentinel-2、公称30m、2015年以降）。
- 初期例はアラル海、ドバイ、ミード湖、東京湾、ドバイ沿岸の実観測画像（10枚）。日付・座標変更で外部GIBSにアクセスします。APIキーや有料サービスは不要。
- HLSは日次の全球撮影を保証しません。PNGの有効画素を概算し、ほぼ空の画像を拒否します。雲は検出していません。表示画像の解像度と元データの公称解像度は別です。
- データ仕様: https://nasa-gibs.github.io/gibs-api-docs/ 、 https://hls.gsfc.nasa.gov/ 。画像の出典を表示し、測量・自動変化判定・現在位置の取得は行いません。

## 開発構成 / Codexへの引き継ぎ
- `src/main.js`, `src/globe-texture.js`: 衛星軌道・地球描画のソース。npm run build で dist/app.js を生成。
- `dist/earth-chronicle/`: ビルド不要の地球観測モジュール（HTML、CSS、ES modules、キャッシュ画像）。直接編集可。
- `dist/navigation.css`: 共通ナビゲーション。
- `tests/`: SGP4、テクスチャ、観測画像・日付・WMSのテスト。
- まず npm ci / npm test / npm run build を実行し、既存機能を維持したまま小さく変更する。外部データ利用条件とAPIの呼び出し頻度を確認する。無断で有料APIや有料インフラを追加しない。
- 次の候補: 地球観測の地図ベースの地点指定、観測日の候補検索、画像読み込みの詳細な欠測表示。現時点では未実装。
