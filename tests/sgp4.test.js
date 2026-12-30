import {test} from 'node:test';
import assert from 'node:assert/strict';
import {json2satrec,propagate,gstime,eciToGeodetic,eciToEcf,ecfToLookAngles} from 'satellite.js';
const sample={OBJECT_NAME:'ISS (ZARYA)',OBJECT_ID:'1998-067A',EPOCH:'2026-06-19T12:16:41.638656',MEAN_MOTION:15.49315858,ECCENTRICITY:.00045965,INCLINATION:51.6332,RA_OF_ASC_NODE:288.5889,ARG_OF_PERICENTER:205.0015,MEAN_ANOMALY:155.0751,EPHEMERIS_TYPE:0,CLASSIFICATION_TYPE:'U',NORAD_CAT_ID:25544,ELEMENT_SET_NO:999,REV_AT_EPOCH:57211,BSTAR:.0001560528,MEAN_MOTION_DOT:8.252e-5,MEAN_MOTION_DDOT:0};
const r=json2satrec(sample);const epoch=(r.jdsatepoch-2440587.5)*86400000;
test('CelesTrak historical ISS example yields physically plausible altitude and speed',()=>{const date=new Date(epoch),v=propagate(r,date),g=eciToGeodetic(v.position,gstime(date));assert.ok(g.height>350&&g.height<500);assert.ok(Math.hypot(...Object.values(v.velocity))>7.4);assert.ok(Math.hypot(...Object.values(v.velocity))<8)});
test('Position changes over time',()=>{const a=propagate(r,new Date(epoch)).position,b=propagate(r,new Date(epoch+600000)).position;assert.ok(Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)>1000)});
test('Observer look angles remain in bounds',()=>{const d=new Date(epoch),p=propagate(r,d),e=ecfToLookAngles({latitude:35.6762*Math.PI/180,longitude:139.6503*Math.PI/180,height:0},eciToEcf(p.position,gstime(d)));assert.ok(Number.isFinite(e.elevation)&&e.elevation>=-Math.PI/2&&e.elevation<=Math.PI/2)});
