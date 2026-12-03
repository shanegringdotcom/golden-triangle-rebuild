import opentype from 'opentype.js';
import fs from 'fs';
const F = p => opentype.loadSync('node_modules/@fontsource/'+p);
const BSD = F('big-shoulders-display/files/big-shoulders-display-latin-900-normal.woff');
const BSD8 = F('big-shoulders-display/files/big-shoulders-display-latin-800-normal.woff');
const SCR = F('yesteryear/files/yesteryear-latin-400-normal.woff');
const MONO = F('ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff');
const cx = 256, cy = 256, D = (n) => +n.toFixed(2);

function width(font, s, size, track=0){ let w=0; const g=font.stringToGlyphs(s); g.forEach((gl,i)=>{ w+=gl.advanceWidth*size/font.unitsPerEm + (i<g.length-1?track:0); if(i<g.length-1) w+=font.getKerningValue(gl,g[i+1])*size/font.unitsPerEm;}); return w; }
function textPath(font, s, x, y, size, track=0, anchor='middle'){
  const w = width(font,s,size,track); let px = anchor==='middle'? x-w/2 : x;
  let d=''; const g=font.stringToGlyphs(s);
  g.forEach((gl,i)=>{ d+=gl.getPath(px,y,size).toPathData(2); px+=gl.advanceWidth*size/font.unitsPerEm+track; if(i<g.length-1) px+=font.getKerningValue(gl,g[i+1])*size/font.unitsPerEm; });
  return d;
}
// text on arc. top: clockwise, glyphs outward. bottom: counter-clockwise, upright.
function arcText(font, s, r, size, track, where){
  const g=font.stringToGlyphs(s); const advs=g.map((gl,i)=>gl.advanceWidth*size/font.unitsPerEm + (i<g.length-1?track:0));
  const L=advs.reduce((a,b)=>a+b,0); let out=''; let acc=0;
  g.forEach((gl,i)=>{
    const mid = acc + advs[i]/2 - (i<g.length-1?track/2:0); acc+=advs[i];
    const off = (mid - L/2)/r; // radians along arc
    const phi = where==='top' ? off : Math.PI - off;
    const x = cx + r*Math.sin(phi), y = cy - r*Math.cos(phi);
    const rot = where==='top' ? phi : phi-Math.PI;
    const gw = gl.advanceWidth*size/font.unitsPerEm;
    const p = gl.getPath(-gw/2, 0, size).toPathData(2);
    out += `<path transform="translate(${D(x)} ${D(y)}) rotate(${D(rot*180/Math.PI)})" d="${p}"/>`;
  });
  return out;
}
const gold = 'url(#gold)';
const top = arcText(BSD, 'THE GOLDEN TRIANGLE', 176, 42, 4, 'top');
const bot = arcText(BSD, 'SCOOTER ADVENTURE', 172, 40, 4, 'bottom');
const est = textPath(MONO, 'EST. 1999', cx, 158, 20, 4);
const moto = textPath(SCR, 'Motorcycle', cx+4, 272, 100, 0);
const amp = textPath(SCR, '&', cx, 340, 58);
// ribbon
const rb = (y0,y1,x0,x1)=>{
  const ym=(y0+y1)/2, fold=16, tail=34;
  return `<path fill="#a8762a" d="M${x0-tail} ${y0+fold} H${x0+6} V${y1+fold} H${x0-tail} L${x0-tail+18} ${ym+fold} Z"/>
  <path fill="#a8762a" d="M${x1+tail} ${y0+fold} H${x1-6} V${y1+fold} H${x1+tail} L${x1+tail-18} ${ym+fold} Z"/>
  <path fill="#5c3f12" d="M${x0} ${y1} L${x0+6} ${y1+fold} V${y1} Z M${x1} ${y1} L${x1-6} ${y1+fold} V${y1} Z"/>
  <rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}" fill="${gold}"/>`;
};
const r1 = textPath(BSD8, 'ADVENTURE CONNECTION', cx, 465, 27, 2);
const r2 = textPath(MONO, 'TAT LICENSE NO. 21-01400', cx, 485, 13, 1.5);
const ringsAndBody = (bg)=>`
  <circle cx="${cx}" cy="${cy}" r="250" fill="${bg}"/>
  <circle cx="${cx}" cy="${cy}" r="238" fill="none" stroke="${gold}" stroke-width="7"/>
  <circle cx="${cx}" cy="${cy}" r="224" fill="none" stroke="${gold}" stroke-width="1.6"/>
  <g fill="${gold}">${top}${bot}</g>
  <g fill="${gold}"><path d="${est}"/></g>
  <path d="M${cx-118} 168 H${cx-62} M${cx+62} 168 H${cx+118}" stroke="#d9a43d" stroke-width="1.6"/>
  <path d="M${cx-34} 360 H${cx-90} M${cx+34} 360 H${cx+90}" stroke="${gold}" stroke-width="1.6" opacity="0"/>
  <g fill="${gold}"><path d="${moto}"/><path d="${amp}"/></g>`;
const defs = `<defs><linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7e08f"/><stop offset=".5" stop-color="#d9a43d"/><stop offset="1" stop-color="#b07b28"/></linearGradient></defs>`;
const badge = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-34 0 580 530" role="img" aria-label="The Golden Triangle Motorcycle &amp; Scooter Adventure, est. 1999">${defs}${ringsAndBody('#15120f')}
  ${rb(440,494,106,406)}
  <g fill="#15120f"><path d="${r1}"/><path d="${r2}"/></g></svg>`;
fs.writeFileSync('logo-badge.svg', badge);
// compact mark for small sizes: rings + arc text + script only, no ribbon
const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="The Golden Triangle Motorcycle &amp; Scooter Adventure">${defs}${ringsAndBody('#15120f')}</svg>`;
fs.writeFileSync('logo-mark.svg', mark);
console.log(badge.length, mark.length);
