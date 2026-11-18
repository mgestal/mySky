// Capa "Imagen de la Via Lactea": proyecta una textura en coordenadas galacticas
// sobre las vistas 360 y panoramica. milkyway.jpg es el mapa del cielo de Gaia EDR3
// (ESA/Gaia/DPAC, CC BY-SA 3.0 IGO; agradecimiento: A. Moitinho), preparado con
// tools/prepare_gaia_texture.py (volteado a l creciente hacia la derecha, recortado
// a |b|<=60 y sin el resplandor de fondo). Para cada pixel de salida se invierte la proyeccion de la vista
// (pantalla -> acimut/altura -> ecuatoriales -> galacticas) y se muestrea la textura.
// El resultado se pinta en un <canvas> y se inserta como <image> SVG por debajo de
// las estrellas, de modo que el perfil del horizonte lo oculta.
(function(){
  'use strict';

  const TEX_URL='milkyway.jpg';
  const TEX_B_MAX=60;      // la textura cubre latitud galactica [-60, +60]
  const GAIN=0.8;          // opacidad maxima de la zona mas brillante
  const ALPHA_GAMMA=1.75;   // >1 realza el contraste entre nucleo y zonas tenues
  const EXPOSURE_EV=0;   // compensacion de exposicion de la imagen (pasos EV)
  const EXPOSURE=Math.pow(2,EXPOSURE_EV);
  const D2R=Math.PI/180, R2D=180/Math.PI;

  // Ecuatorial J2000 -> galactica: traspuesta de la matriz de galToEq() en app.js.
  const EQ_TO_GAL=[
    [-0.0548755604,-0.8734370902,-0.4838350155],
    [ 0.4941094279,-0.4448296300, 0.7469822445],
    [-0.8676661490,-0.1980763734, 0.4559837762],
  ];

  const VIEW_DEFS={
    panorama:{imageId:'mwImagePanorama', paneId:'viewPanorama', outW:600, outH:312},
    '360':{imageId:'mwImage360', paneId:'view360', outW:420, outH:420},
  };

  let texture=null;      // {data, w, h}
  let textureState='idle';
  const views={};

  function loadTexture(){
    if(textureState!=='idle') return;
    textureState='loading';
    const img=new Image();
    img.decoding='async';
    img.onload=()=>{
      try{
        const c=document.createElement('canvas');
        c.width=img.naturalWidth;
        c.height=img.naturalHeight;
        const ctx=c.getContext('2d',{willReadFrequently:true});
        ctx.drawImage(img,0,0);
        texture={data:ctx.getImageData(0,0,c.width,c.height).data, w:c.width, h:c.height};
        textureState='ready';
        Object.keys(views).forEach(id=>{ views[id].lastKey=null; tryRender(id); });
      }catch(err){
        textureState='error';
        console.warn('No se pudo preparar la textura de la Via Lactea',err);
      }
    };
    img.onerror=()=>{ textureState='error'; console.warn('No se pudo cargar',TEX_URL); };
    const version=window.ASTRO_DATA && window.ASTRO_DATA.milkyWayTextureVersion;
    img.src=version ? `${TEX_URL}?v=${version}` : TEX_URL;
  }

  function getView(id){
    if(views[id]) return views[id];
    const def=VIEW_DEFS[id];
    if(!def) return null;
    const image=document.getElementById(def.imageId);
    if(!image) return null;
    const pane=document.getElementById(def.paneId);
    const canvas=document.createElement('canvas');
    canvas.width=def.outW;
    canvas.height=def.outH;
    const view={id, def, image, pane, canvas, ctx:canvas.getContext('2d'), params:null, lastKey:null};
    views[id]=view;
    // Al cambiar de vista se repinta la que pasa a estar activa.
    if(pane && 'MutationObserver' in window){
      new MutationObserver(()=>tryRender(id)).observe(pane,{attributes:true, attributeFilter:['class']});
    }
    return view;
  }

  function isPaneActive(view){
    return !view.pane || view.pane.classList.contains('active');
  }

  function hide(view){
    view.image.style.display='none';
  }

  // Matriz 3x3 que pasa del vector horizontal (norte, este, cenit) al galactico.
  function horizonToGalacticMatrix(latDeg,lstDeg){
    const sp=Math.sin(latDeg*D2R), cp=Math.cos(latDeg*D2R);
    const sL=Math.sin(lstDeg*D2R), cL=Math.cos(lstDeg*D2R);
    const E=[
      [-cL*sp, -sL, cL*cp],
      [-sL*sp,  cL, sL*cp],
      [ cp,      0, sp   ],
    ];
    const R=[[0,0,0],[0,0,0],[0,0,0]];
    for(let i=0;i<3;i++){
      for(let j=0;j<3;j++){
        R[i][j]=EQ_TO_GAL[i][0]*E[0][j]+EQ_TO_GAL[i][1]*E[1][j]+EQ_TO_GAL[i][2]*E[2][j];
      }
    }
    return R;
  }

  // Extincion atmosferica (misma aproximacion que las estrellas en app.js).
  function extinctionFactor(sinAlt){
    const mag=0.2/Math.max(0.06,sinAlt)-0.2;
    return Math.pow(10,-0.4*mag);
  }

  function makeKey(p){
    const m=p.mapping;
    const parts=[p.lat.toFixed(3), (p.lst/0.05|0), p.intensity.toFixed(2), m.type];
    if(m.type==='panorama') parts.push(m.centerAz.toFixed(2), m.hFov.toFixed(3), m.yScale.toFixed(4), m.pitch.toFixed(2));
    else parts.push(m.cx, m.cy, m.R);
    return parts.join('|');
  }

  function draw(view,p){
    const {outW,outH}=view.def;
    const tex=texture;
    const td=tex.data, tw=tex.w, th=tex.h;
    const R=horizonToGalacticMatrix(p.lat,p.lst);
    const R00=R[0][0],R01=R[0][1],R02=R[0][2],R10=R[1][0],R11=R[1][1],R12=R[1][2],R20=R[2][0],R21=R[2][1],R22=R[2][2];
    const sinBMax=Math.sin(TEX_B_MAX*D2R);
    const xScale=tw/360, yScale=th/(2*TEX_B_MAX);
    const gain=GAIN*p.intensity;
    const out=view.ctx.createImageData(outW,outH);
    const od=out.data;
    const m=p.mapping;

    let colN=null, colE=null, rowSin=null, rowCos=null, rowExt=null;
    if(m.type==='panorama'){
      colN=new Float64Array(outW); colE=new Float64Array(outW);
      for(let i=0;i<outW;i++){
        const vbX=(i+0.5)*1000/outW;
        const az=(m.centerAz+(vbX-500)/500*(m.hFov/2))*D2R;
        colN[i]=Math.cos(az); colE[i]=Math.sin(az);
      }
      rowSin=new Float64Array(outH); rowCos=new Float64Array(outH); rowExt=new Float64Array(outH);
      for(let j=0;j<outH;j++){
        const vbY=(j+0.5)*520/outH;
        const alt=(430-vbY)/m.yScale+m.pitch;
        if(alt<=0 || alt>=90){ rowExt[j]=0; continue; }
        rowSin[j]=Math.sin(alt*D2R); rowCos[j]=Math.cos(alt*D2R);
        rowExt[j]=extinctionFactor(rowSin[j]);
      }
    }

    for(let j=0;j<outH;j++){
      if(m.type==='panorama' && rowExt[j]===0) continue;
      for(let i=0;i<outW;i++){
        let n,e,u,ext;
        if(m.type==='panorama'){
          const ch=rowCos[j];
          n=ch*colN[i]; e=ch*colE[i]; u=rowSin[j]; ext=rowExt[j];
        }else{
          // Vista 360: proyeccion azimutal equidistante, norte arriba (giro aplicado por el grupo SVG).
          const dx=((i+0.5)/outW*2-1)*m.R;
          const dy=((j+0.5)/outH*2-1)*m.R;
          const r=Math.sqrt(dx*dx+dy*dy);
          if(r>=m.R) continue;
          const alt=90*(1-r/m.R)*D2R;
          const ch=Math.cos(alt);
          const sinA=r>0 ? dx/r : 0, cosA=r>0 ? -dy/r : 1;
          n=ch*cosA; e=ch*sinA; u=Math.sin(alt);
          ext=extinctionFactor(u);
        }
        const zg=R20*n+R21*e+R22*u;
        if(zg>=sinBMax || zg<=-sinBMax) continue;
        const xg=R00*n+R01*e+R02*u;
        const yg=R10*n+R11*e+R12*u;
        const l=Math.atan2(yg,xg)*R2D;
        const b=Math.asin(zg)*R2D;

        // Muestreo bilineal con continuidad en longitud.
        let tx=(l+180)*xScale-0.5;
        let ty=(TEX_B_MAX-b)*yScale-0.5;
        if(ty<0) ty=0; else if(ty>th-1) ty=th-1;
        let x0=Math.floor(tx); const fx=tx-x0;
        const y0=Math.floor(ty), fy=ty-y0;
        const y1=y0+1<th ? y0+1 : y0;
        x0=((x0%tw)+tw)%tw;
        const x1=x0+1<tw ? x0+1 : 0;
        const i00=(y0*tw+x0)*4, i10=(y0*tw+x1)*4, i01=(y1*tw+x0)*4, i11=(y1*tw+x1)*4;
        const w00=(1-fx)*(1-fy), w10=fx*(1-fy), w01=(1-fx)*fy, w11=fx*fy;
        const rr=td[i00]*w00+td[i10]*w10+td[i01]*w01+td[i11]*w11;
        const gg=td[i00+1]*w00+td[i10+1]*w10+td[i01+1]*w01+td[i11+1]*w11;
        const bb=td[i00+2]*w00+td[i10+2]*w10+td[i01+2]*w01+td[i11+2]*w11;
        const mx=Math.max(rr,gg,bb);
        // Curva de contraste: las zonas tenues quedan mas transparentes.
        const exposed=Math.min(1,mx/255*EXPOSURE);
        const a=Math.pow(exposed,ALPHA_GAMMA)*255*gain*ext;
        if(a<1) continue;
        // Color sin premultiplicar y brillo como opacidad: suma luz al fondo oscuro.
        const s=255/mx;
        const o=(j*outW+i)*4;
        od[o]=rr*s; od[o+1]=gg*s; od[o+2]=bb*s; od[o+3]=a>255?255:a;
      }
    }
    view.ctx.putImageData(out,0,0);
    view.image.setAttribute('href',view.canvas.toDataURL('image/png'));
    view.image.style.display='';
  }

  function tryRender(id){
    const view=views[id];
    if(!view || !view.params) return;
    const p=view.params;
    if(!p.visible || !(p.intensity>0.01)){ hide(view); view.lastKey=null; return; }
    if(textureState==='idle') loadTexture();
    if(textureState!=='ready'){ hide(view); return; }
    if(!isPaneActive(view)) return;
    const key=makeKey(p);
    if(key===view.lastKey) return;
    view.lastKey=key;
    draw(view,p);
  }

  /**
   * params: {visible, intensity (0..1), lat, lst (grados),
   *          mapping: {type:'panorama', centerAz, hFov, yScale, pitch} | {type:'dome', cx, cy, R}}
   */
  function render(id,params){
    const view=getView(id);
    if(!view) return;
    view.params=params;
    tryRender(id);
  }

  window.MilkyWayImage={render};
})();
