export const datasets={
modis:{name:'Terra / MODIS',min:'2000-02-24',layer:'MODIS_Terra_CorrectedReflectance_TrueColor',format:'image/jpeg',width:'900',height:'600',hint:'広域の地表変化向け。2000年以降。建物単位の比較・測量には適しません。'},
hls:{name:'Sentinel-2 / HLS（30m）',min:'2015-11-28',layer:'HLS_S30_Nadir_BRDF_Adjusted_Reflectance',format:'image/png',width:'1200',height:'800',hint:'NASA HLS S30の公称30mデータ。2015年以降。日々の観測は保証されず、雲や欠測が含まれます。表示画像の画素数と元データの解像度は異なります。'}
};
export const presets=[
{id:'aral',name:'アラル海',country:'カザフスタン・ウズベキスタン',bbox:[57.8,43,62.3,47],dates:['2002-08-19','2024-08-19'],category:'湖の縮小',insight:'2002年と2024年の同じ範囲を見ると、南側の広い水面が縮小し、湖底が露出している様子が確認できます。'},
{id:'dubai',name:'ドバイ',country:'アラブ首長国連邦',bbox:[54.78,24.78,55.68,25.62],dates:['2002-03-17','2024-03-17'],category:'海岸線・人工島',insight:'2024年の画像では、2002年には見られない沖合の人工島や沿岸の開発を確認できます。MODISの解像度では建物単位の比較はできません。'},
{id:'mead',name:'ミード湖',country:'アメリカ合衆国',bbox:[-115.2,35.8,-113.65,36.95],dates:['2002-06-20','2024-06-20'],category:'貯水池の変化',insight:'2002年と2024年の画像を比較すると、湖の一部の水面が狭くなっています。雲や観測条件の違いにも注意してください。'},
{id:'tokyo-hls',dataset:'hls',name:'東京湾',country:'日本',bbox:[139.67,35.51,139.94,35.75],dates:['2017-03-19','2024-03-22'],category:'HLS 30m · 都市と港湾',insight:'東京湾の埋立地や河川、港湾の輪郭を比較できます。海面の色や暗い部分は観測条件の影響も受けます。'},
{id:'dubai-hls',dataset:'hls',name:'ドバイ沿岸',country:'アラブ首長国連邦',bbox:[54.92,24.92,55.38,25.32],dates:['2017-04-14','2024-03-13'],category:'HLS 30m · 人工島',insight:'パーム型の人工島や沿岸の開発状況を広域画像より細かく確認できます。色の違いだけで開発や水質の変化は判断できません。'}];
export function wmsURL(bbox,date,dataset='modis'){const d=datasets[dataset];if(!d)throw Error('データセットが不正です。');const params={SERVICE:'WMS',VERSION:'1.1.1',REQUEST:'GetMap',LAYERS:d.layer,STYLES:'',SRS:'EPSG:4326',BBOX:bbox.map(x=>Number(x.toFixed(5))).join(','),WIDTH:d.width,HEIGHT:d.height,FORMAT:d.format,TIME:date};if(dataset==='hls')params.TRANSPARENT='TRUE';return 'https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi?'+new URLSearchParams(params)}
export function customBounds(lat,lon,span){if(![lat,lon,span].every(Number.isFinite)||Math.abs(lat)>80||Math.abs(lon)>179||span<=0||span>8)throw Error('座標と範囲を確認してください。');const y=span/2,x=Math.min(20,y*1.5/Math.cos(lat*Math.PI/180));if(lon-x< -180||lon+x>180||lat-y< -90||lat+y>90)throw Error('範囲が日付変更線や極を越えています。範囲を小さくしてください。');return [lon-x,lat-y,lon+x,lat+y]}
export function validateDates(a,b,today,dataset='modis'){const d=datasets[dataset];const valid=v=>/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v;if(!d||!valid(a)||!valid(b)||a<d.min||b>today||a>=b)throw Error((d?.min||'有効な')+'以降で、AよりBが新しい日付を選択してください。');}
export function localAsset(place,date){return place.id!=='custom'&&place.dates.includes(date)?'assets/'+place.id+'-'+date+(place.dataset==='hls'?'.png':'.jpg'):null}
export function coverageLabel(a,b){return '有効画素の概算：A '+Math.round(a*100)+'% / B '+Math.round(b*100)+'%（雲の有無は未判定）'}
export function periodLabel(a,b){const days=Math.round((new Date(b+'T00:00:00Z')-new Date(a+'T00:00:00Z'))/86400000);return a.slice(5)===b.slice(5)?(Number(b.slice(0,4))-Number(a.slice(0,4)))+'年':days.toLocaleString('ja-JP')+'日'}
