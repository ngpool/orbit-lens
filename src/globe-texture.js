// Inverse of d3-geo orthographic projection with zero roll.
const PI=Math.PI, TAU=2*PI;
export function sphereUV(x,y,z,lon0,sinLat,cosLat){
  const lon=lon0+Math.atan2(x,z*cosLat-y*sinLat);
  const lat=Math.asin(Math.max(-1,Math.min(1,y*cosLat+z*sinLat)));
  return [((lon+PI)/TAU%1+1)%1,(PI/2-lat)/PI];
}
export function drawTexture(layer,pixels,tw,th,radius,rotation,dragging=false){
  const size=Math.max(64,Math.min(dragging?420:1000,Math.round(radius*2)));
  layer.width=layer.height=size;
  const ctx=layer.getContext('2d'),img=ctx.createImageData(size,size),out=img.data;
  const lat0=-rotation[1]*PI/180,lon0=-rotation[0]*PI/180,sinLat=Math.sin(lat0),cosLat=Math.cos(lat0);
  for(let py=0;py<size;py++){
    const y=1-(py+.5)*2/size;
    for(let px=0;px<size;px++){
      const x=(px+.5)*2/size-1,d=x*x+y*y;
      if(d>=1)continue;
      const z=Math.sqrt(1-d);
      const [u,v]=sphereUV(x,y,z,lon0,sinLat,cosLat);
      const tx=u*tw-.5,ty=Math.max(0,Math.min(th-1,v*th-.5));
      const x0=Math.floor(tx),y0=Math.floor(ty),fx=tx-x0,fy=ty-y0;
      const a=(y0*tw+(x0+tw)%tw)*4,b=(y0*tw+(x0+1+tw)%tw)*4,c=(Math.min(th-1,y0+1)*tw+(x0+tw)%tw)*4,e=(Math.min(th-1,y0+1)*tw+(x0+1+tw)%tw)*4;
      // Illustrative camera-relative illumination, not the real solar terminator.
      const light=.44+.84*Math.max(0,-.42*x+.38*y+.82*z);
      const haze=Math.pow(1-z,2.5)*.5, i=(py*size+px)*4;
      const tint=[42,123,223];
      for(let ch=0;ch<3;ch++){
        const val=((pixels[a+ch]*(1-fx)+pixels[b+ch]*fx)*(1-fy)+(pixels[c+ch]*(1-fx)+pixels[e+ch]*fx)*fy);
        out[i+ch]=Math.pow(val/255,.86)*255*light*(1-haze)+tint[ch]*haze;
      }
      out[i+3]=Math.min(255,(1-Math.sqrt(d))*size*255);
    }
  }
  ctx.putImageData(img,0,0);
}
