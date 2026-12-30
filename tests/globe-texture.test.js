import {test} from 'node:test';
import assert from 'node:assert/strict';
import {geoOrthographic} from 'd3-geo';
import {sphereUV} from '../src/globe-texture.js';
test('image UV matches orbit projection at various camera positions',()=>{
 for(const rotation of [[-139,-22,0],[60,35,0],[179,-68,0],[0,0,0]]){
  const p=geoOrthographic().scale(1).translate([0,0]).rotate(rotation);
  const lat=-rotation[1]*Math.PI/180;
  for(const [x,y] of [[0,0],[.4,.2],[-.7,.1],[.1,-.8]]){
   const [lon0,lat0]=p.invert([x,-y]);
   const [u,v]=sphereUV(x,y,Math.sqrt(1-x*x-y*y),-rotation[0]*Math.PI/180,Math.sin(lat),Math.cos(lat));
   assert.ok(Math.abs(((u*360-180-lon0+540)%360)-180)<1e-7);
   assert.ok(Math.abs(90-v*180-lat0)<1e-7);
  }
 }
});
