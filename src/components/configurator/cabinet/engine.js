// Live 3D cabinet configurator (v18), mounted inside a shadow root by
// CabinetConfigurator. All texts come in through TX (see strings.ts). Ids and
// values such as 'planken' or 'vrij' are data keys and stay as they are.
// Sizes are in cm; U converts them to the metres of the scene.
const ASSETS='/configurator-kast/';
export function mountCabinet(root,{TX,css,contactHref,THREE,OrbitControls,money:cash}){
const gone=new AbortController(); let running=true;
root.innerHTML=`<style>${css}</style><div class="root"><div class="app">
  <section class="viewer" id="viewer" aria-label="${TX.viewer}">
    <div class="loading" id="loading"><span class="spin" aria-hidden="true"></span><span>${TX.loading}</span></div>
    <div class="labels" id="labels"></div>
    <div id="ui">
      <button class="roombtn glass" id="roomBtn" data-act="room" aria-label="${TX.placement}"></button>
      <div class="pricebar glass" id="priceBar" hidden></div>
      <button class="addbtn" id="addBtn" data-act="openadd" aria-label="${TX.addModule}" hidden></button>
      <div class="dock glass" id="dock" role="radiogroup" aria-label="${TX.material}"></div>
      <div class="pop" id="roomPop" role="dialog" aria-label="${TX.placement}" hidden></div>
      <div class="pop" id="selPop" role="dialog" aria-label="${TX.module}" hidden></div>
    </div>
    <div class="toast" id="toast" role="status" aria-live="polite"></div>
    <div class="sheet" id="sheet" hidden role="dialog" aria-modal="true" aria-label="${TX.overview}"><div class="box"><button class="ic x" data-act="sheet" aria-label="${TX.close}"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg></button><div class="pbody" id="pbody"></div></div></div>
  </section>

</div></div>`;

const ROOM_PHOTOS={
  vrij:ASSETS+'room.jpg',
};

const FLOOR_PLANKS=ASSETS+'floor.jpg';
/* ---------- scene, prices and interiors ---------- */
const BRAND = {
    scene:{ wall:'#FFFFFF', ceiling:'#FFFFFF', floor:'#FFFFFF', studioBg:'#FFFFFF',

    backdrop:{
      photos:{
        vrij: { src:ROOM_PHOTOS.vrij,  uL:.100, uR:.900, vF:.400, vC:.808, vp:[.500,.560], ceiling:'#E6DED5' }
      },

      shadow:0x3a2e24, fill:'#EFEDEA'
    },

    warmth:.5,
    wallGrey:.55,
    wallTone:[.885,.865,.835],
    ceilTone:'#EFE7DB',
    floorDepth:1.45,
    parquet:{ src:FLOOR_PLANKS, n:7, plank:[60,12] },
    select:'#0A7359', ghost:'#93E6BE', dims:'#16233D' }
};

const CONFIG = {
  locale:TX.intl, currency:cash.currency, vat:cash.vat, fx:cash.fx,

  palette:['eiklicht','eik','eikgrijs','noten','wenge'],
leadWeeks:5, woodExtraWeeks:1,
  limits:{ W:[60,600], H:[150,340], Hfree:[80,340], R:[180,400], D:[20,80], knee:[60,220], slopeW:[30,300] },
  panel:1.8, plinth:8, topGap:2, paslatMax:6,
  colMin:30, colMax:150, singleDoorMax:60,

  module:{ target:60, min:45, max:70 },
  lowH:100,
  kinds:[{id:'kleding'}], toestelTypes:[],
  widths:[40,50,60,80,100,120],
  price:{ backM2:22, carcM2:34, frontM2:92, sideM2:70, shelf:14, rail:21, lift:89, drawer:72, shoe:16, plinthM:16,
          handle:{ staaf:14, knop:8, greeploos:26 }, blackExtra:4 },
  discounts:[ {from:2000,pct:5}, {from:3500,pct:8} ],
};

const INTERIORS = [
  {id:'planken', name:TX.interiors.planken, r:{z:'shelves'}},
  {id:'hang', name:TX.interiors.hang, r:{z:'rod',t:1}, kinds:['kleding']},
  {id:'hang2', name:TX.interiors.hang2, r:{z:'rod',t:2}, kinds:['kleding']},
  {id:'hang3', name:TX.interiors.hang3, r:{z:'rod',t:3}, sizes:[1], kinds:['kleding']},
  {id:'hang2b', name:TX.interiors.hang2b, r:{z:'rod',t:2,b:1}, kinds:['kleding']},
  {id:'dubbel', name:TX.interiors.dubbel, r:{z:'double'}, kinds:['kleding']},
  {id:'hang2d1', name:TX.interiors.hang2d1, r:{z:'rod',t:2,d:1}, kinds:['kleding']},
  {id:'hang1d1o', name:TX.interiors.hang1d1o, r:{z:'rod',t:1,d:1,o:1}, kinds:['kleding']},
  {id:'hangd2', name:TX.interiors.hangd2, r:{z:'rod',t:1,d:2}, kinds:['kleding']},
  {id:'ladenhang', name:TX.interiors.ladenhang, r:{z:'rod',t:1,d:3}, kinds:['kleding']},
  {id:'pd1', name:TX.interiors.pd1, r:{z:'shelves',d:1}},
  {id:'pd1o', name:TX.interiors.pd1o, r:{z:'shelves',d:1,o:1}},
  {id:'pd2', name:TX.interiors.pd2, r:{z:'shelves',d:2}},
  {id:'pd2o', name:TX.interiors.pd2o, r:{z:'shelves',d:2,o:1}},
  {id:'laden', name:TX.interiors.laden, r:{z:'shelves',d:3}},
  {id:'pd4', name:TX.interiors.pd4, r:{z:'shelves',d:4}},
  {id:'lift', name:TX.interiors.lift, r:{z:'lift',sh:1}, sizes:[2], kinds:['kleding']},
  {id:'liftd2', name:TX.interiors.liftd2, r:{z:'lift',d:2}, sizes:[2], kinds:['kleding']},
  {id:'liftd2o', name:TX.interiors.liftd2o, r:{z:'lift',d:2,o:1}, sizes:[2], kinds:['kleding']},
  {id:'liftd3', name:TX.interiors.liftd3, r:{z:'lift',d:3}, sizes:[2], kinds:['kleding']},
  {id:'split', name:TX.interiors.split, r:{z:'split'}, sizes:[2], kinds:['kleding']},
  {id:'schoenen', name:TX.interiors.schoenen, minH:60,  maxW:140},
  {id:'leeg', name:TX.interiors.leeg, minH:0},
  {id:'techniek', name:TX.interiors.techniek, minH:0}
];

INTERIORS.forEach(it=>{ const r=it.r; if(!r) return;
  const low=(r.o?30:0)+(r.d?r.d*20+2:0);
  it.minH = low + ({shelves:30, rod:(r.t||1)*32+98+(r.b?32:0), double:195, lift:118+(r.sh?34:0), split:64+100})[r.z];
  if(r.d) it.maxW=140;
  if(r.z!=='shelves') it.minD=50; });

const FINISHES = [
  {id:'eiklicht', grp:'hout', name:TX.finishes.eiklicht, kind:'wood', f:1.15,
     wood:{ base:'#DCC7A4', late:'#B8996F', contrast:.34, bands:.22, broad:.1, warp:1, pores:.6, rough:.62, seed:11 }, maps:{albedo:ASSETS+'oak-light.jpg'}, swatch:ASSETS+'oak-light-swatch.jpg', tile:{u:1.2,v:2.1}},
  {id:'eik',      grp:'hout', name:TX.finishes.eik, kind:'wood', f:1.15,
     wood:{ base:'#BF9467', late:'#8C6640', contrast:.36, bands:.24, broad:.12, warp:1.2, pores:.7, rough:.6, seed:23 }, maps:{albedo:ASSETS+'oak-natural.jpg'}, swatch:ASSETS+'oak-natural-swatch.jpg', tile:{u:1.2,v:2.1}},
  {id:'eikgrijs', grp:'hout', name:TX.finishes.eikgrijs, kind:'wood', f:1.18,
     wood:{ base:'#B3A98F', late:'#857B64', contrast:.34, bands:.2, broad:.1, warp:1.1, pores:.6, rough:.62, seed:41 }, maps:{albedo:ASSETS+'oak-grey.jpg'}, swatch:ASSETS+'oak-grey-swatch.jpg', tile:{u:1.2,v:2.1}},
  {id:'noten',    grp:'hout', name:TX.finishes.noten, kind:'wood', f:1.25,
     wood:{ base:'#6E4C37', late:'#41291C', contrast:.4, bands:.3, broad:.14, warp:1.6, pores:.5, rough:.55, seed:37 }, maps:{albedo:ASSETS+'walnut.jpg'}, swatch:ASSETS+'walnut-swatch.jpg', tile:{u:1.2,v:2.1}},
  {id:'wenge',    grp:'hout', name:TX.finishes.wenge, kind:'wood', f:1.25,
     wood:{ base:'#4A3A30', late:'#231A15', contrast:.42, bands:.28, broad:.12, warp:1.4, pores:.5, rough:.55, seed:53 }, maps:{albedo:ASSETS+'oak-dark.jpg'}, swatch:ASSETS+'oak-dark-swatch.jpg', tile:{u:1.2,v:2.1}}
];

const METALS = [{id:'zwart', name:TX.blackMetal}];
const PASLATTEN = [{id:'overmaat', name:TX.fillerText, price:0}];

/* ---------- state ---------- */
const S = {
  step:1, env:'foto', kind:'kleding', tvar:'hoog', type:'vrij', wall:'links', slope:'rechts',
  W:320, H:250, R:270, D:60, kneeL:110, slopeWL:100, kneeR:120, slopeWR:110,
  cols:[], sel:-1, custom:false, addSize:1, addFront:'deuren', addLow:false,
  back:true, out:'wenge', inn:'wenge', handle:'knop', metal:'zwart', paslat:'overmaat',
  doors:false, dims:true, props:false, vat:true, note:'', sent:false, visited:[true,false,false,false]
};
Object.defineProperty(S,'flat',{ get(){ return S.W-(slopeL()?S.slopeWL:0)-(slopeR()?S.slopeWR:0); },
  set(v){ const [a,b]=CONFIG.limits.slopeW, t=S.W-v; if(slopeL()&&slopeR()){ const l=clamp(Math.round(t*S.slopeWL/(S.slopeWL+S.slopeWR)),Math.max(a,t-b),Math.min(b,t-a)); S.slopeWL=l; S.slopeWR=t-l; } else if(slopeL()) S.slopeWL=t; else S.slopeWR=t; } });
const INT = Object.fromEntries(INTERIORS.map(i=>[i.id,i]));
const COL = Object.fromEntries(FINISHES.map(c=>[c.id,c]));
const T = CONFIG.panel, PL = CONFIG.plinth, U = 0.01;
const $ = s => root.querySelector(s);
const clamp = (v,a,b)=>Math.max(a,Math.min(b,v));
const money = new Intl.NumberFormat(CONFIG.locale,{style:'currency',currency:CONFIG.currency,minimumFractionDigits:0,maximumFractionDigits:0});
const dec = new Intl.NumberFormat(CONFIG.locale,{minimumFractionDigits:1,maximumFractionDigits:1});
// The number as the country of the currency writes it (CHF 1’000), the rest in the language of the page.
const own = cash&&cash.numbers?new Intl.NumberFormat(cash.numbers,{maximumFractionDigits:0}):null;
const eur = v => {
  const n=Math.round(v*CONFIG.fx);
  if(!own)return money.format(n);
  let done=false;
  return money.formatToParts(n).map(p=>{
    if(!['integer','group','decimal','fraction'].includes(p.type))return p.value;
    if(done)return '';
    done=true;
    return own.format(Math.abs(n)).replace(/'/g,'’');
  }).join('');
};

const CHEV='<svg class="chev" viewBox="0 0 7 12" width="7" height="12" aria-hidden="true"><path d="M1 1l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="miter"/></svg>';
const TICK='<span class="tick" aria-hidden="true"><svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 5.2l2 2 4-4.4"/></svg></span>';
const ICO={
  info:'<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><circle cx="8" cy="8" r="6.5"/><path d="M8 7v4.5M8 4.6v.1"/></svg>',
  left:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M10 3L5 8l5 5"/></svg>',
  right:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M6 3l5 5-5 5"/></svg>',
  trash:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M2.5 4h11M6 4V2.5h4V4M4 4l.7 9.5h6.6L12 4"/></svg>',
  minus:'<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6h8" stroke="currentColor" stroke-width="1.3"/></svg>',
  plus:'<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6h8M6 2v8" stroke="currentColor" stroke-width="1.3"/></svg>',
  check:'<svg width="11" height="11" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 5.2l2 2 4-4.4"/></svg>'
};
function typeIcon(t){
  const wl=t!=='vrij', wr=t==='ingebouwd', x=wl?20:30, w=t==='ingebouwd'?56:(t==='half'?46:40);
  return `<svg width="96" height="60" viewBox="0 0 96 60" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
    <path d="M6 52h84" opacity=".5"/>${wl?'<path d="M18 52V6" stroke-width="2.4"/>':''}${wr?'<path d="M78 52V6" stroke-width="2.4"/>':''}
    <rect x="${x}" y="12" width="${w}" height="40" fill="currentColor" fill-opacity=".08"/><path d="M${x+w/2} 12v40M${x+w/2-4} 32v4M${x+w/2+4} 32v4"/></svg>`;
}
function slopeIcon(s){
  const p={geen:'M8 50V10h48v40z',links:'M8 50V28L26 10h30v40z',rechts:'M8 50V10h30l18 18v22z',beide:'M8 50V28L26 10h12l18 18v22z'}[s];
  return `<svg width="64" height="60" viewBox="0 0 64 60" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="${p}" fill="currentColor" fill-opacity=".08"/></svg>`;
}
function glyph(id){
  const L=y=>`<path d="M4 ${y}h32"/>`;
  const rail=y=>`<path d="M6 ${y}h28"/><path d="M20 ${y}v2l-6 4h12z" stroke-width=".9"/>`;
  const dr=y=>`<rect x="5" y="${y}" width="30" height="6"/><path d="M18 ${y+3}h4"/>`;
  const shoe=y=>`<path d="M5 ${y}l30-3"/>`;
  const b={
    planken:[14,26,38,50].map(L).join(''), hang:L(12)+rail(15), hangplank:L(12)+rail(15)+L(40)+L(51),
    dubbel:L(12)+rail(15)+L(36)+rail(39), laden:L(14)+L(26)+L(37)+dr(39)+dr(46)+dr(53),
    ladenhang:L(12)+rail(15)+L(37)+dr(39)+dr(46)+dr(53), schoenen:L(12)+L(24)+[34,42,50,58].map(shoe).join(''),
    leeg:'<path d="M8 8l24 48" stroke-dasharray="2 3"/>',
    wasmachine:L(24)+L(36)+'<rect x="6" y="40" width="28" height="20"/><circle cx="20" cy="51" r="6"/>',
    wasdroog:L(14)+'<rect x="6" y="18" width="28" height="20"/><circle cx="20" cy="29" r="6"/><rect x="6" y="40" width="28" height="20"/><circle cx="20" cy="51" r="6"/>',
    koelkast:L(12)+'<rect x="6" y="16" width="28" height="44"/><path d="M6 31h28M29 20v8M29 35v10"/>',
    techniek:'<rect x="11" y="9" width="18" height="20" rx="2"/><path d="M21 13l-3 5h4l-3 5"/><path d="M15 29v8a4 4 0 0 0 4 4h3a4 4 0 0 1 4 4v12M20 29v4"/><rect x="9" y="47" width="11" height="9" rx="1"/>'
  }[id];
  return b||'';
}

function thumb(id,sz=1,doors=true){
  const it=INT[id], k=.36, iw=(sz===2?116:56)*k, ih=220*k, p=1.6, pl=3, dw=doors?7:0, pad=1;
  const ox=pad+dw, oy=pad+4, ow=iw+2*p, oh=ih+2*p+pl, W=ow+dw*(sz===2?2:1)+2*pad, H=oh+2*pad+8;
  const ix=ox+p, iy=oy+p, Y=y=>iy+ih-y*k, X=x=>ix+x*k;
  const C={car:'#A7AFBA',in:'#F3F4F6',sh:'#8A93A0',edge:'#6F7885',dr:'#E4E7EB',ink:'#2B313C',arm:'#6F7885'};
  let o=`<rect x="${ox}" y="${oy}" width="${ow}" height="${oh}" fill="${C.car}"/><rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="${C.in}"/>`;
  if(doors){ const d=(x,dir)=>`<path d="M${x} ${oy} L${x+dir*dw} ${oy-3.5} L${x+dir*dw} ${oy+oh+3.5} L${x} ${oy+oh} Z" fill="#DCE0E5" stroke="${C.edge}" stroke-width=".6"/>`;
    o+=d(ox,-1); if(sz===2) o+=d(ox+ow,1); }
  if(it&&it.r){
    const P={shelves:[],rails:[],drawers:[],shoes:[],app:[],lifts:[],divs:[]}, wcm=iw/k;
    const add=y=>P.shelves.push({y,l:0,r:wcm}), fill=(from,to,step=32)=>{ const n=Math.round((to-from)/step); for(let q=1;q<n;q++) add(from+q*(to-from)/n); };
    recipeLayout(it.r,{yb:0,yt:220,ytMax:220,a:0,b:wcm,add,fill,addSeg:(y,l,r)=>P.shelves.push({y,l,r})},P);
    P.divs.forEach(d=>{ o+=`<rect x="${X(d.x)-.6}" y="${Y(d.y1)}" width="1.2" height="${(d.y1-d.y0)*k}" fill="${C.sh}"/>`; });
    P.shelves.forEach(q=>{ o+=`<rect x="${X(q.l)}" y="${Y(q.y)-1.1}" width="${(q.r-q.l)*k}" height="1.1" fill="${C.sh}"/>`; });
    P.drawers.forEach(([y0,y1])=>{ const h=(y1-y0)*k; o+=`<rect x="${ix+.4}" y="${Y(y1)}" width="${iw-.8}" height="${h-.3}" fill="${C.dr}" stroke="${C.edge}" stroke-width=".35"/><path d="M${ix+iw*.3} ${Y(y1)+.8}h${iw*.4}" stroke="${C.ink}" stroke-width=".5"/>`; });
    const hangers=(l,r,y)=>{ const w=r-l; return [.4,.6].map(f=>{ const x=l+w*f; return `<path d="M${x} ${y-.1}v-1a.8.8 0 1 1 .8-.8M${x-3.2} ${y+2.3}L${x} ${y+.2}L${x+3.2} ${y+2.3}" fill="none" stroke="${C.ink}" stroke-width=".65" stroke-linecap="round" stroke-linejoin="round"/>`; }).join(''); };
    P.rails.map(railOf).forEach(({y,l,r})=>{ const x0=l==null?ix:X(l), x1=r==null?ix+iw:X(r), yy=Y(y); o+=`<path d="M${x0+.5} ${yy}H${x1-.5}" stroke="${C.edge}" stroke-width=".7"/>`+hangers(x0,x1,yy+.4); });
    P.lifts.forEach(({y,drop})=>{ const yy=Y(y), yd=Y(y-drop); o+=`<path d="M${ix+1.6} ${yy}H${ix+iw-1.6}" stroke="${C.edge}" stroke-width=".7"/>`+hangers(ix+2,ix+iw-2,yy+.4)+
      [ix+1.4,ix+iw-1.4].map(x=>`<path d="M${x} ${yy}V${yd}" stroke="${C.arm}" stroke-width="1"/><rect x="${x-.8}" y="${yd-1}" width="1.6" height="3" rx=".4" fill="#FFFFFF" stroke="${C.arm}" stroke-width=".4"/>`).join(''); });
  } else {
    const g=glyph(id); if(g) o+=`<svg x="${ix}" y="${iy}" width="${iw}" height="${ih}" viewBox="4 6 32 54" fill="none" stroke="#4F5764" stroke-width="1.2">${g}</svg>`;
  }
  o+=`<rect x="${ix}" y="${iy+ih}" width="${iw}" height="${pl}" fill="${C.sh}"/>`;
  return `<svg viewBox="0 0 ${W.toFixed(1)} ${H.toFixed(1)}" aria-hidden="true">${o}</svg>`;
}

/* ---------- geometry and rules (cm) ---------- */
const hasWallL = () => S.type==='ingebouwd' || (S.type==='half' && S.wall==='links');
const hasWallR = () => S.type==='ingebouwd' || (S.type==='half' && S.wall==='rechts');
function allowedSlopes(){
  if(S.type==='vrij') return ['geen'];
  const a=['geen']; if(hasWallL()) a.push('links'); if(hasWallR()) a.push('rechts'); if(hasWallL()&&hasWallR()) a.push('beide'); return a;
}
const slopeL = () => S.type!=='vrij' && (S.slope==='links'||S.slope==='beide') && hasWallL();
const slopeR = () => S.type!=='vrij' && (S.slope==='rechts'||S.slope==='beide') && hasWallR();
function ceilAt(x){
  let h=S.H;
  if(slopeL() && x<S.slopeWL) h=Math.min(h, S.kneeL+(S.H-S.kneeL)*Math.max(0,x)/S.slopeWL);
  if(slopeR() && x>S.W-S.slopeWR) h=Math.min(h, S.kneeR+(S.H-S.kneeR)*Math.max(0,S.W-x)/S.slopeWR);
  return h;
}
const gap = () => S.type==='vrij' ? 0 : CONFIG.topGap;

function lowAt(x){
  if(!combi()) return false;
  let x0=startX();
  for(const c of S.cols){ if(c.low && x>x0+.01 && x<x0+c.w-.01) return true; x0+=c.w; }
  if(S.addLow && S.step===1 && S.sel<0){ const w=addPreviewW(S.addSize), sl=slotSpan(w); if(x>sl.x0+.01 && x<sl.x1-.01) return true; }
  return false;
}
const tallTop = x => ceilAt(x)-gap();
const topAt = x => lowAt(x) ? CONFIG.lowH : tallTop(x);
function breaks(){ const b=[]; if(slopeL()) b.push(S.slopeWL); if(slopeR()) b.push(S.W-S.slopeWR); return b; }
function profile(x0,x1,fn=topAt){
  const pts=[[x0,fn(x0)]];
  breaks().filter(b=>b>x0+0.01&&b<x1-0.01).sort((a,b)=>a-b).forEach(b=>pts.push([b,fn(b)]));
  pts.push([x1,fn(x1)]); return pts;
}
const anchorRight = () => S.type==='half' && S.wall==='rechts';
const used = () => S.cols.reduce((a,c)=>a+c.w,0);
const free = () => S.W-used();
function startX(){ const f=free(); if(anchorRight()) return f; if(S.type==='ingebouwd' && f<=CONFIG.paslatMax) return f/2; return 0; }
function colSpans(){ let x=startX(); const n=S.cols.length, cb=combi(), C=S.cols; return C.map((c,i)=>{ const s={x0:x,x1:x+c.w,first:i===0||(cb&&!!C[i-1].low!==!!c.low),last:i===n-1||(cb&&!!C[i+1].low!==!!c.low)}; x+=c.w; return s; }); }
function slotSpan(w){ const u=used(); return anchorRight() ? {x0:S.W-u-w,x1:S.W-u,first:true,last:!S.cols.length} : {x0:u,x1:u+w,first:!S.cols.length,last:true}; }
const innerX = s => [s.x0+(s.first?T:T/2), s.x1-(s.last?T:T/2)];
const innerTopMin = (x0,x1) => Math.min(topAt(x0+.05),topAt(x1-.05))-T;
const clearH = (x0,x1) => innerTopMin(x0,x1)-(PL+T);

function reasons(id,w,x0,x1){
  const it=INT[id], r=[], c=clearH(x0,x1);
  if(c<it.minH) r.push(1);
  if(it.maxW && w>it.maxW) r.push(1);
  if(it.minD && S.D<it.minD) r.push(1);
  if(it.minW && w<it.minW-.5) r.push(1);
  if(!sizeOk(it,w)) r.push(1);
  return r;
}
const sizeOfW = w => w>(MOD.max+2*MOD.min)/2 ? 2 : 1;
const sizeOk = (it,w) => !it.sizes || it.sizes.includes(sizeOfW(w));
const allowedInt = it => !it.kinds || it.kinds.includes(S.kind==='toestel'?'toestel':'kleding');
const combi = () => S.kind==='toestel' && S.tvar==='combi';
const fits = (id,w,s) => !reasons(id,w,s.x0,s.x1).length;
function remOk(rem){ if(rem<-0.01) return false; if(S.type!=='ingebouwd') return true; return rem<=CONFIG.paslatMax || rem>=CONFIG.colMin; }

const MOD=CONFIG.module;
const units = (cols=S.cols) => cols.reduce((a,c)=>a+(c.size||1),0);

function gridN(){ let N=Math.max(1,Math.round(S.W/MOD.target)); while(S.W/N>MOD.max) N++; while(N>1&&S.W/N<MOD.min) N--; return N; }
function unitFor(){ return S.W/gridN(); }
function relayout(){ const u=unitFor(units()); S.cols.forEach(c=>{ c.size=c.size===2?2:1; c.w=Math.round(u*c.size*10)/10; }); }
const unitOk = n => !n || n<=gridN();

const dblHitsSlope = (x0,x1) => (slopeL() && x0 < S.slopeWL-1) || (slopeR() && x1 > S.W-S.slopeWR+1);
const dblSlopeOk = () => colSpans().every((s,i)=>S.cols[i].size!==2 || S.cols[i].front!=='deuren' || !dblHitsSlope(s.x0,s.x1));
const fills = n => n>0 && S.W/n <= MOD.max+1e-6;

function addPreviewW(sz){ return sz*unitFor(units()+sz); }
function addSizes(){
  return [1,2].filter(sz=>unitOk(units()+sz) && free()>=sz*unitFor()-.5).filter(sz=>{ const w=addPreviewW(sz); if(w<MOD.min-1) return false; const sl=slotSpan(w); if(sz===2 && S.addFront==='deuren' && dblHitsSlope(sl.x0,sl.x1)) return false; return INTERIORS.some(it=>fits(it.id,w,sl)); });
}
function ensureAdd(){ const list=addSizes(); if(!list.length) return list; if(!list.includes(S.addSize)) S.addSize=list[0]; return list; }
function editSizes(i){
  const c=S.cols[i]; return [1,2].filter(sz=>{ if(sz===c.size) return true; const n=units()-c.size+sz; if(!unitOk(n)) return false; if(sz>c.size && free()<(sz-c.size)*unitFor()-.5) return false;
    const old=c.size; c.size=sz; relayout(); const ok=fits(c.interior,c.w,colSpans()[i]) && dblSlopeOk(); c.size=old; relayout(); return ok; });
}

const SLOPE_DBL=TX.slopeDouble;
function slopeBlocksDbl(i){ const c=S.cols[i]; if(c.size===2) return false; const n=units()+1; if(!unitOk(n) || free()<unitFor()-.5) return false; c.size=2; relayout(); const hit=!dblSlopeOk(); c.size=1; relayout(); return hit; }
function addBlockedBySlope(){ if(S.addFront!=='deuren') return false; if(!unitOk(units()+2) || free()<2*unitFor()-.5) return false; const sl=slotSpan(addPreviewW(2)); return dblHitsSlope(sl.x0,sl.x1); }
const sizeName = sz => sz===2 ? TX.double : TX.single;
function bestInterior(w,s,prefs){ for(const id of prefs) if(fits(id,w,s)) return id; return 'leeg'; }
function fixLayout(){
  const msgs=[];
  for(let i=S.cols.length-1;i>=0;i--){ const c=S.cols[i], s=colSpans()[i];
    if(c.size===2 && c.front==='deuren' && dblHitsSlope(s.x0,s.x1)){
      S.cols.splice(i,1,{...c,size:1,hinge:undefined},{...c,size:1,hinge:undefined}); if(S.sel>i) S.sel++; relayout();
      msgs.unshift(TX.slopeSplit(i+1)); } }
  const sp=colSpans();
  S.cols.forEach((c,i)=>{ if(!fits(c.interior,c.w,sp[i])){
    const alt=bestInterior(c.w,sp[i],['planken','schoenen','leeg']);
    msgs.push(TX.swapped(INT[c.interior].name,i+1,INT[alt].name));
    c.interior=alt; }});
  return msgs;
}
function layoutValid(){ return unitOk(units()); }
function propose(){
  let N=Math.max(1,Math.round(S.W/MOD.target)); while(S.W/N>MOD.max) N++; while(N>1&&S.W/N<MOD.min) N--;
  const sizes=[], u=S.W/N; let left=N, k=0; while(left>0){ let sz=S.kind==='toestel'?(k===2&&left>=2?2:1):((left>=2&&k%2===0)?2:1); const x0=(N-left)*u; if(sz===2&&dblHitsSlope(x0,x0+2*u)) sz=1; sizes.push(sz); left-=sz; k++; }
  S.cols=sizes.map(sz=>({size:sz,w:0,interior:'planken',front:'deuren'})); relayout();
  let a=0,b=0;
  if(S.kind==='toestel'){
    if(combi() && S.cols.length>=2){ S.cols[0].low=true; S.cols[0].front='open'; if(S.cols.length>=3){ S.cols[1].low=true; S.cols[1].front='open'; } }
    const sp=colSpans(), tall=['wasdroog','koelkast','planken','laden'], lowp=['wasmachine','wasmachine'];
    S.cols.forEach((c,i)=>{ const pref=c.low?lowp[a++%2]:tall[b++%tall.length]; c.interior=bestInterior(c.w,sp[i],[pref,'wasmachine','planken','leeg']); });
  } else {
    const dbl=['hang2','ladenhang','dubbel'], sgl=['planken','laden','hang3'], sp=colSpans();
    S.cols.forEach((c,i)=>{ const pref=c.size===2?dbl[a++%dbl.length]:sgl[b++%sgl.length]; c.interior=bestInterior(c.w,sp[i],[pref,'planken','schoenen','leeg']); });
  }
  S.sel=-1; S.custom=false;
}

function shelfRange(s,y){
  const [a,b]=innerX(s), need=y+T+1; let l=null,r=null;
  for(let x=a;x<=b+0.001;x+=0.5){ if(topAt(x)-T>=need){ if(l===null) l=x; r=x; } }
  if(l===null || r-l<15) return null; return [l,r];
}

const railOf = r => typeof r==='number' ? {y:r,l:null,r:null} : r;
function recipeLayout(r,g,P){
  const {yb,yt,a,b}=g; let base=yb;
  if(r.o){ g.add(yb+28); base=yb+28+T; }
  for(let k=0;k<(r.d||0);k++) P.drawers.push([base+1+k*20, base+19.5+k*20]);
  let cap=null; if(r.d){ cap=base+r.d*20+2; g.add(cap); base=cap+T; }
  const floor=cap===null?(r.o?yb+28:yb):cap;
  switch(r.z){
    case 'shelves': g.fill(floor,g.ytMax); break;
    case 'rod': { const t=r.t||1, low=yt-32*t; for(let k=1;k<=t;k++) g.add(yt-32*k); P.rails.push(low-6); g.fill(yt-32,g.ytMax);
      if(r.b) g.add(floor+32); break; }
    case 'double': { const hat=yt-32; g.add(hat); P.rails.push(hat-6); const mid=floor+Math.max(92,(hat-floor)/2); g.add(mid); P.rails.push(mid-6); g.fill(hat,g.ytMax); break; }
    case 'lift': { const ly=yt-10; P.lifts.push({y:ly,drop:Math.min(72,yt-floor-40)}); const lz=yt-112;
      if(r.sh){ g.add(lz); g.fill(floor,lz); } g.fill(yt,g.ytMax); break; }
    case 'split': { const top=yt-64, dx=a+(b-a)*.56; g.add(yt-32); g.add(top); g.fill(yt-32,g.ytMax);
      P.divs.push({x:dx,y0:floor,y1:top}); P.rails.push({y:top-6,l:a,r:dx-T/2});
      const n=Math.max(1,Math.round((top-floor)/30)); for(let k=1;k<n;k++) g.addSeg(floor+k*(top-floor)/n,dx+T/2,b); break; }
  }
}
function planFor(c,s){
  const yb=PL+T, yt=innerTopMin(s.x0,s.x1), ytMax=Math.max(...profile(s.x0+.05,s.x1-.05).map(p=>p[1]))-T;
  const P={shelves:[],rails:[],drawers:[],shoes:[],app:[],lifts:[],divs:[]};
  const add=y=>{ const r=shelfRange(s,y); if(r) P.shelves.push({y,l:r[0],r:r[1]}); };
  const fill=(from,to,step=32)=>{ const span=to-from, n=Math.round(span/step); for(let k=1;k<n;k++) add(from+k*span/n); };
  const hat=yt-32;
  const drawers=()=>{ for(let k=0;k<3;k++) P.drawers.push([yb+1+k*20, yb+19.5+k*20]); };
  const it=INT[c.interior];
  if(it&&it.r){ const [a,b]=innerX(s); recipeLayout(it.r,{yb,yt,ytMax,a,b,add,fill,addSeg:(y,l,r)=>{ const q=shelfRange(s,y); if(q&&Math.min(r,q[1])-Math.max(l,q[0])>10) P.shelves.push({y,l:Math.max(l,q[0]),r:Math.min(r,q[1])}); }},P); return P; }
  switch(c.interior){
    case 'wasmachine': P.app.push({t:'was',y0:yb,y1:yb+85}); if(yt-yb>100){ add(yb+88); fill(yb+88,ytMax); } break;
    case 'wasdroog': P.app.push({t:'was',y0:yb,y1:yb+85}); add(yb+87); P.app.push({t:'droog',y0:yb+87+T,y1:yb+87+T+85}); if(yt-(yb+175+T)>30){ add(yb+177+T); fill(yb+177+T,ytMax); } break;
    case 'koelkast': P.app.push({t:'koel',y0:yb,y1:yb+180}); if(yt-yb>196){ add(yb+183); fill(yb+183,ytMax); } break;
    case 'schoenen': { let y=yb+4; const lim=Math.min(yb+125,yt-25); while(y<lim){ P.shoes.push(y); y+=21; } add(y+2); fill(y+2,ytMax); break; }
  }
  return P;
}

/* ---------- price ---------- */
function calc(){
  const P=CONFIG.price, sp=colSpans(), n=S.cols.length, lines=[];
  if(!n) return {lines, sub:0, disc:0, pct:0, total:0};
  const xs=sp[0].x0, xe=sp[n-1].x1, width=xe-xs, Dc=S.D-2;
  let hs=0; for(let k=0;k<=20;k++) hs+=topAt(xs+width*k/20); const avg=hs/21;
  const fIn=COL[S.inn].f, fOut=COL[S.out].f;
  const carc=((n+1)*Dc*avg + 2*width*Dc)/1e4, backA=width*avg/1e4;
  let doors=0, front=0, sh=0, rails=0, lifts=0, drw=0, shoes=0, handles=0;
  S.cols.forEach((c,i)=>{ const s=sp[i], pl=planFor(c,s);
    sh+=pl.shelves.length+pl.divs.length; rails+=pl.rails.length; lifts+=pl.lifts.length; drw+=pl.drawers.length; shoes+=pl.shoes.length;
    if(c.front==='deuren'){ const lv=c.size===2?2:1; doors+=lv; front+=c.w*((topAt(s.x0)+topAt(s.x1))/2-PL)/1e4; handles+=lv; }
    else handles+=pl.drawers.length; });
  const bx = S.metal==='zwart' ? P.blackExtra : 0;
  lines.push([TX.lines.carcass, `${dec.format(carc)} m² - ${COL[S.inn].name}`, carc*P.carcM2*fIn]);
  if(doors) lines.push([TX.lines.doors, `${TX.pieces(doors)} - ${COL[S.out].name}`, front*P.frontM2*fOut]);
  if(sh) lines.push([TX.lines.shelves, `${TX.pieces(sh)}`, sh*P.shelf]);
  if(rails) lines.push([TX.lines.rails, `${TX.pieces(rails)}`, rails*(P.rail+bx)]);
  if(lifts) lines.push([TX.lines.lift, `${TX.pieces(lifts)}`, lifts*(P.lift+bx)]);
  if(drw) lines.push([TX.lines.drawers, `${TX.pieces(drw)}`, drw*P.drawer]);
  if(shoes) lines.push([TX.lines.shoes, `${TX.pieces(shoes)}`, shoes*P.shoe]);
  if(handles) lines.push([TX.lines.handles, `${TX.pieces(handles)} - ${METALS.find(m=>m.id===S.metal).name}`, handles*(P.handle[S.handle]+(S.handle==='greeploos'?0:bx))]);
  if(S.back) lines.push([TX.lines.back, `${dec.format(backA)} m² - ${COL[S.inn].name}`, backA*P.backM2*fIn]);
  lines.push([TX.lines.plinth, `${Math.round(width)} cm`, width/100*P.plinthM]);
  const vis=(hasWallL()?0:1)+(hasWallR()?0:1);
  if(vis) lines.push([TX.lines.side, `${TX.pieces(vis)} - ${COL[S.out].name}`, vis*Dc*avg/1e4*P.sideM2*fOut]);
  if(S.type!=='vrij'){ const p=PASLATTEN.find(x=>x.id===S.paslat); lines.push([TX.lines.filler, p.name, p.price]); }
  const sub=lines.reduce((a,l)=>a+l[2],0);
  const tier=[...CONFIG.discounts].reverse().find(d=>sub>=d.from); const pct=tier?tier.pct:0;
  const disc=sub*pct/100;
  return {lines, sub, disc, pct, total:sub-disc};
}
function deliveryDate(){
  const d=new Date(); d.setDate(d.getDate()+7*(CONFIG.leadWeeks+((COL[S.out].kind==='wood'||COL[S.inn].kind==='wood')?CONFIG.woodExtraWeeks:0)));
  return d.toLocaleDateString(CONFIG.locale,{day:'numeric',month:'long'});
}
const vatv = v => S.vat ? v : v/(1+CONFIG.vat);

const TILE = {u:.5, v:2};
function mulberry(a){ return function(){ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }

function makeNoise(seed){
  const r=mulberry(seed), perm=new Uint16Array(512), vals=new Float32Array(256), p=[...Array(256).keys()];
  for(let i=255;i>0;i--){ const j=Math.floor(r()*(i+1)); [p[i],p[j]]=[p[j],p[i]]; }
  for(let i=0;i<512;i++) perm[i]=p[i&255]; for(let i=0;i<256;i++) vals[i]=r();
  const lat=(ix,iy,px,py)=>{ ix=((ix%px)+px)%px; iy=((iy%py)+py)%py; return vals[perm[(perm[ix&255]+iy)&255]]; };
  return (x,y,px,py)=>{ const ix=Math.floor(x), iy=Math.floor(y), fx=x-ix, fy=y-iy, sx=fx*fx*(3-2*fx), sy=fy*fy*(3-2*fy);
    const a=lat(ix,iy,px,py), b=lat(ix+1,iy,px,py), c=lat(ix,iy+1,px,py), d=lat(ix+1,iy+1,px,py);
    return a+(b-a)*sx+(c-a)*sy+(a-b-c+d)*sx*sy; };
}
function fbm(n,u,v,fu,fv,oct){ let s=0,a=.5,t=0; for(let o=0;o<oct;o++){ const k=1<<o; s+=a*n(u*fu*k,v*fv*k,fu*k,fv*k); t+=a; a*=.5; } return s/t; }
const hex2rgb = h => { const n=parseInt(h.slice(1),16); return [n>>16&255,n>>8&255,n&255]; };

const MAPCACHE={};

const WGEN={};
function woodMaps(f){
  if(MAPCACHE[f.id]) return MAPCACHE[f.id];
  const g=WGEN[f.id]||(WGEN[f.id]=woodGen(f)); let r; do r=g.next(); while(!r.done); delete WGEN[f.id]; return MAPCACHE[f.id]=r.value;
}

function woodStep(f){ if(MAPCACHE[f.id]) return false; const g=WGEN[f.id]||(WGEN[f.id]=woodGen(f)); const r=g.next(); if(r.done){ MAPCACHE[f.id]=r.value; delete WGEN[f.id]; return false; } return true; }
function* woodGen(f){
  const G=f.wood, W=512, H=2048, n=makeNoise(G.seed), n2=makeNoise(G.seed+7), n3=makeNoise(G.seed+13), n4=makeNoise(G.seed+29);
  const base=hex2rgb(G.base), late=hex2rgb(G.late), height=new Float32Array(W*H);
  const cA=document.createElement('canvas'); cA.width=W; cA.height=H; const gA=cA.getContext('2d'), iA=gA.createImageData(W,H);
  const cR=document.createElement('canvas'); cR.width=W; cR.height=H; const gR=cR.getContext('2d'), iR=gR.createImageData(W,H);
  for(let y=0;y<H;y++){ const v=y/H;
    for(let x=0;x<W;x++){ const u=x/W, i=y*W+x;
      const uu=u+(fbm(n,u,v,2,2,3)-.5)*G.warp*.02+(n2(u*9,v*6,9,6)-.5)*.004;
      const fine=n3(uu*240,v*4,240,4), fine2=n4(uu*560,v*10,560,10);
      const band=fbm(n2,uu,v,26,2,2), broad=fbm(n,u,v,2,1,2);
      const pore=Math.max(0,n4(uu*700,v*160,700,160)-.8)*5*G.pores;
      let t=.34+(fine-.5)*G.contrast+(fine2-.5)*G.contrast*.45+(band-.5)*G.bands+(broad-.5)*G.broad+pore*.12;
      t=clamp(t,0,1);
      const o=i*4; for(let k=0;k<3;k++) iA.data[o+k]=base[k]+(late[k]-base[k])*t; iA.data[o+3]=255;
      height[i]=-(fine-.5)*.5-(fine2-.5)*.25-pore;
      const r=clamp((G.rough+(fine-.5)*.06+pore*.12)*255,0,255); iR.data[o]=iR.data[o+1]=iR.data[o+2]=r; iR.data[o+3]=255;
    } if((y&15)===15) yield; }
  gA.putImageData(iA,0,0); gR.putImageData(iR,0,0);
  const cN=document.createElement('canvas'); cN.width=W; cN.height=H; const gN=cN.getContext('2d'), iN=gN.createImageData(W,H), st=1.4;
  for(let y=0;y<H;y++){ if((y&63)===63) yield; for(let x=0;x<W;x++){ const i=y*W+x, l=height[y*W+(x+W-1)%W], r=height[y*W+(x+1)%W], up=height[((y+H-1)%H)*W+x], dn=height[((y+1)%H)*W+x];
    const nx=(l-r)*st, ny=(dn-up)*st, m=Math.hypot(nx,ny,1), o=i*4;
    iN.data[o]=(nx/m*.5+.5)*255; iN.data[o+1]=(ny/m*.5+.5)*255; iN.data[o+2]=(1/m*.5+.5)*255; iN.data[o+3]=255; } }
  gN.putImageData(iN,0,0);
  return {albedo:cA, rough:cR, normal:cN};
}

function lacquerMaps(){
  if(MAPCACHE._lak) return MAPCACHE._lak;
  const W=256, n=makeNoise(5), n2=makeNoise(9), c=document.createElement('canvas'); c.width=c.height=W;
  const g=c.getContext('2d'), im=g.createImageData(W,W);
  for(let y=0;y<W;y++) for(let x=0;x<W;x++){ const u=x/W, v=y/W, t=n2(u*96,v*96,96,96), o=(y*W+x)*4, val=236+t*8;
    im.data[o]=im.data[o+1]=im.data[o+2]=val; im.data[o+3]=255; }
  g.putImageData(im,0,0);
  const ca=document.createElement('canvas'); ca.width=ca.height=W; const ga=ca.getContext('2d'), ia=ga.createImageData(W,W), n3=makeNoise(17);
  for(let y=0;y<W;y++) for(let x=0;x<W;x++){ const u=x/W, v=y/W, t=n2(u*96+37,v*96+11,96,96), o=(y*W+x)*4, val=253+t*2;
    ia.data[o]=ia.data[o+1]=ia.data[o+2]=val; ia.data[o+3]=255; }
  ga.putImageData(ia,0,0);
  return MAPCACHE._lak={rough:c, bump:c, albedo:ca};
}

/* A wood photo is fetched once. The cabinet only takes a colour whose photo has
   arrived: a texture without its image would show white. */
const PHOTOS={};
function photo(url){
  if(PHOTOS[url]) return PHOTOS[url];
  const p=PHOTOS[url]={img:new Image(),ok:false};
  p.done=new Promise(res=>{ p.img.onload=()=>{ p.ok=true; res(); }; p.img.onerror=()=>{ delete PHOTOS[url]; res(); }; });
  p.img.src=url; return p;
}
const woodPhoto=id=>photo(COL[id].maps.albedo);
let wanted=null;
function pickColor(id){
  wanted=id; renderSwatches();
  const apply=()=>{ if(wanted!==id||gone.signal.aborted) return; S.out=S.inn=id; refresh(); };
  const p=woodPhoto(id); if(p.ok) apply(); else p.done.then(apply);
}
function loadedMaps(f){
  const out={};
  Object.entries(f.maps).forEach(([k,url])=>{ if(!url) return; const p=photo(url), t=new THREE.Texture(p.img); if(p.ok) t.needsUpdate=true; else p.done.then(()=>{ if(p.ok) t.needsUpdate=true; }); t.wrapS=t.wrapT=THREE.RepeatWrapping; if(k==='albedo') t.encoding=THREE.sRGBEncoding;
    t.repeat.set(TILE.u/(f.tile?f.tile.u:TILE.u), TILE.v/(f.tile?f.tile.v:TILE.v)); t.anisotropy=renderer.capabilities.getMaxAnisotropy(); t.format=THREE.RGBFormat; out[k]=t; });
  return out;
}
function canvasTex(c,srgb){ const t=new THREE.CanvasTexture(c); t.wrapS=t.wrapT=THREE.RepeatWrapping; if(srgb) t.encoding=THREE.sRGBEncoding; t.anisotropy=renderer.capabilities.getMaxAnisotropy(); return t; }

function applyMaps(m,mp,opt={}){
  if(mp.albedo) m.map=mp.albedo;
  if(mp.normal){ m.normalMap=mp.normal; m.normalScale=new THREE.Vector2(opt.normal||.3,opt.normal||.3); }
  if(mp.roughness){ m.roughnessMap=mp.roughness; m.roughness=opt.roughness!=null?opt.roughness:1; }
  if(mp.ao){ m.aoMap=mp.ao; m.aoMapIntensity=opt.ao||.8; }
  if(mp.bump&&!mp.normal){ m.bumpMap=mp.bump; m.bumpScale=opt.bump||.0004; }
  return m;
}
function createWoodMaterial(f){
  const mp=f.maps?loadedMaps(f):(()=>{ const c=woodMaps(f); return {albedo:canvasTex(c.albedo,true), roughness:canvasTex(c.rough), normal:canvasTex(c.normal)}; })();
  const m=applyMaps(new THREE.MeshStandardMaterial({color:f.maps?new THREE.Color(.64,.64,.655):0xdadada, roughness:f.maps&&!f.maps.roughness?.6:1, metalness:0}), mp, {normal:f.maps?.35:.22});
  m.envMapIntensity=.55; return m;
}
function lacquerTex(){ const lm=lacquerMaps(), rt=canvasTex(lm.rough), at=canvasTex(lm.albedo,true), k=[TILE.u/.3,TILE.v/.3];
  rt.repeat.set(...k); at.repeat.set(...k); return {roughness:rt, bump:rt, albedo:at}; }
function createMatteMaterial(f){
  const col=new THREE.Color(f.color).convertSRGBToLinear();
  const m=applyMaps(new THREE.MeshStandardMaterial({color:col, metalness:0}), f.maps?loadedMaps(f):lacquerTex(), {roughness:f.roughness*1.08, bump:.0004});
  m.envMapIntensity=.55; return m;
}

function glossSheen(m){
  m.onBeforeCompile=sh=>{
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vGW;').replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvGW=(modelMatrix*vec4(transformed,1.0)).xyz;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vGW;').replace('#include <dithering_fragment>',
      'float gs=vGW.x*0.9+vGW.y*0.55-cameraPosition.x*0.45;\n'+
      'float band=exp(-pow((fract(gs*0.32+0.15)-0.5)*7.0,2.0))*0.75+exp(-pow((fract(gs*0.32+0.47)-0.5)*16.0,2.0))*0.45;\n'+
      'float facing=clamp(dot(normalize(vNormal),vec3(0.0,0.0,1.0)),0.0,1.0);\n'+
      'gl_FragColor.rgb+=vec3(1.0,0.99,0.97)*band*0.11*facing;\n#include <dithering_fragment>');
  };
  m.customProgramCacheKey=()=>'gloss-sheen';
}
function createGlossMaterial(f){
  const col=new THREE.Color(f.color).convertSRGBToLinear().multiplyScalar(.7);
  const m=applyMaps(new THREE.MeshPhysicalMaterial({color:col, metalness:0, clearcoat:.45, clearcoatRoughness:.12, reflectivity:.35}), f.maps?loadedMaps(f):lacquerTex(), {roughness:.28, bump:.00008});
  m.envMapIntensity=.3; return m;
}
function createMetalMaterial(spec){
  const m=new THREE.MeshStandardMaterial({color:new THREE.Color(spec.color).convertSRGBToLinear(), metalness:spec.metalness, roughness:spec.roughness});
  if(spec.maps) applyMaps(m,loadedMaps(spec)); m.envMapIntensity=spec.env||1; return m;
}
const matCache={};
function getMat(id){
  if(matCache[id]) return matCache[id];
  const f=COL[id];
  return matCache[id] = f.kind==='wood' ? createWoodMaterial(f) : f.kind==='gloss' ? createGlossMaterial(f) : createMatteMaterial(f);
}

const edgeCol=id=>COL[id].kind==='wood'?new THREE.Color(COL[id].wood.base).convertSRGBToLinear():outMat(id).color.clone();
function outMat(id){
  const k='out_'+id; if(matCache[k]) return matCache[k];
  const b=getMat(id); if(b.clearcoat>=1) return matCache[k]=b;
  const m=new THREE.MeshPhysicalMaterial({color:b.color.clone(),map:b.map,roughnessMap:b.roughnessMap,roughness:b.roughness*.62,metalness:0,
    normalMap:b.normalMap,normalScale:b.normalScale,bumpMap:b.bumpMap,bumpScale:b.bumpScale,clearcoat:COL[id].kind==='wood'?.25:.85,clearcoatRoughness:.1});
  m.envMapIntensity=COL[id].kind==='wood'?.7:.95;

  m.onBeforeCompile=sh=>{ sh.fragmentShader=sh.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nfloat gz=mix(0.12,1.0,smoothstep(0.15,0.75,saturate(dot(geometry.normal,geometry.viewDir)))); reflectedLight.directSpecular*=gz; reflectedLight.indirectSpecular*=gz;'); };
  m.customProgramCacheKey=()=>'out-mat'; return matCache[k]=m;
}

function inMat(id){
  const k='in_'+id; if(matCache[k]) return matCache[k];
  const b=getMat(id); if(COL[id].kind==='wood') return matCache[k]=b;
  const m=new THREE.MeshStandardMaterial({color:b.color.clone().multiplyScalar(1.2),map:b.map,roughness:1,metalness:0}); m.envMapIntensity=b.envMapIntensity;
  m.onBeforeCompile=sh=>{ sh.fragmentShader=sh.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nreflectedLight.directSpecular*=0.0; reflectedLight.indirectSpecular*=0.0;'); };
  m.customProgramCacheKey=()=>'in-mat'; return matCache[k]=m;
}
function metalMat(){
  const k='metal_'+S.metal; if(matCache[k]) return matCache[k];
  return matCache[k] = createMetalMaterial(S.metal==='zwart' ? {color:'#1C1C1E',metalness:.5,roughness:.45} : {color:'#DCDCDA',metalness:.9,roughness:.28});
}

const SWATCH={};
function swatchURL(f){
  if(f.swatch) return f.swatch;
  if(SWATCH[f.id]) return SWATCH[f.id];
  const cv=document.createElement('canvas'); cv.width=240; cv.height=300; const g=cv.getContext('2d');
  if(f.kind==='wood'){ const c=woodMaps(f); g.drawImage(c.albedo,40,300,240,300,0,0,240,300); }
  else { g.fillStyle=f.color; g.fillRect(0,0,240,300); const lm=lacquerMaps(); g.globalAlpha=f.kind==='gloss'?.05:.1; g.globalCompositeOperation='multiply'; g.drawImage(lm.rough,0,0,240,300); g.globalAlpha=1; g.globalCompositeOperation='source-over';
    if(f.kind==='gloss'){ const gr=g.createLinearGradient(0,0,240,300); gr.addColorStop(0,'rgba(255,255,255,.55)'); gr.addColorStop(.35,'rgba(255,255,255,0)'); gr.addColorStop(.7,'rgba(255,255,255,0)'); gr.addColorStop(1,'rgba(255,255,255,.2)'); g.fillStyle=gr; g.fillRect(0,0,240,300); } }
  return SWATCH[f.id]=cv.toDataURL('image/jpeg',.86);
}

function bevelBox(w,h,d,axis,seed,r){
  const g=new THREE.BoxGeometry(1,1,1,3,3,3).toNonIndexed(), P=g.attributes.position.array, N=g.attributes.normal.array, UV=g.attributes.uv.array;
  r=Math.min(r,w*.45,h*.45,d*.45); const bx=w/2-r, by=h/2-r, bz=d/2-r, hs=.5/3, nv=new THREE.Vector3();
  const per=P.length/3/6, rnd=mulberry(seed||1), ou=rnd(), ov=rnd();
  const dims=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]], ax=['z','z','x','x','x','x'], ay=['y','y','z','z','y','y'];
  for(let k=0;k<P.length/3;k++){ const i=k*3, x=P[i], y=P[i+1], z=P[i+2];
    nv.set(x-Math.sign(x)*hs, y-Math.sign(y)*hs, z-Math.sign(z)*hs).normalize();
    const X=bx*Math.sign(x)+nv.x*r, Y=by*Math.sign(y)+nv.y*r, Z=bz*Math.sign(z)+nv.z*r;
    P[i]=X; P[i+1]=Y; P[i+2]=Z; N[i]=nv.x; N[i+1]=nv.y; N[i+2]=nv.z;
    const f=Math.floor(k/per), [a,b]=dims[f], c={x:X+w/2,y:Y+h/2,z:Z+d/2}, A=c[ax[f]], B=c[ay[f]];
    let along = axis==='v' ? ax[f]==='y' : axis==='h' ? ax[f]==='x' : a>b;
    if(axis==='v' && ay[f]!=='y') along=a>b; if(axis==='h' && ax[f]!=='x' && ay[f]!=='x') along=a>b;
    if(along){ UV[k*2]=B/TILE.u+ou; UV[k*2+1]=A/TILE.v+ov; } else { UV[k*2]=A/TILE.u+ou; UV[k*2+1]=B/TILE.v+ov; }
  }
  g.clearGroups(); for(let f=0;f<6;f++) g.addGroup(f*per,per,f===4?1:0);
  g.setAttribute('uv2',g.attributes.uv); return g;
}
const seedOf = (...n) => Math.abs(n.reduce((a,b)=>Math.imul(a^Math.round(b*10),16777619),2166136261))>>>0;
function scaleUV(g,seed){ const uv=g.attributes.uv, r=mulberry(seed||3), ou=r(), ov=r(); for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)/TILE.u+ou,uv.getY(i)/TILE.v+ov); }

const spots=[], spotU={value:[new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3()]};
let zoomGoal=null;
let roomZ=6, renderer, scene, camera, controls, roomG, cabG, hoverG, doors=[], doorT=0, fitting=false, has3D=false, roomKey='', freeAspect=1.5;
const camGoal={pos:null,target:null};
const labels=[]; let hoverCol=-1;
const wx = x => (x-S.W/2)*U;

const BEVEL=.0012;
function boxGeo(w,h,d,axis,seed){ return bevelBox(w*U,h*U,d*U,axis,seed,BEVEL); }
function addBox(parent,x0,y0,z0,w,h,d,mat,shadow=true,axis){
  const m=new THREE.Mesh(boxGeo(w,h,d,axis,seedOf(x0,y0,z0,w,h)),mat); m.position.set(wx(x0+w/2),(y0+h/2)*U,(z0+d/2)*U);
  m.castShadow=shadow; m.receiveShadow=true; parent.add(m); return m;
}
function segBoard(parent,p,q,th,z0,d,mat){
  const dx=q[0]-p[0], dy=q[1]-p[1], L=Math.hypot(dx,dy), ang=Math.atan2(dy,dx);
  const m=new THREE.Mesh(boxGeo(L+th*.8,th,d,null,seedOf(p[0],p[1],q[0])),mat), nx=-Math.sin(ang), ny=Math.cos(ang);
  m.position.set(wx((p[0]+q[0])/2-nx*th/2), ((p[1]+q[1])/2-ny*th/2)*U, (z0+d/2)*U); m.rotation.z=ang;
  m.castShadow=m.receiveShadow=true; parent.add(m); return m;
}
function segBar(parent,p,q,th,z,mat){
  const dx=q[0]-p[0], dy=q[1]-p[1], L=Math.hypot(dx,dy);
  const m=new THREE.Mesh(new THREE.BoxGeometry((L+th)*U,th*U,th*U*.5),mat);
  m.position.set(wx((p[0]+q[0])/2),((p[1]+q[1])/2)*U,z*U); m.rotation.z=Math.atan2(dy,dx); m.renderOrder=5; parent.add(m); return m;
}
function prism(pts,ox,depth,mat,bevel){
  const sh=new THREE.Shape(pts.map(p=>new THREE.Vector2((p[0]-ox)*U,p[1]*U)));
  const g=new THREE.ExtrudeGeometry(sh, bevel ? {depth:depth*U-2*BEVEL,bevelEnabled:true,bevelThickness:BEVEL,bevelSize:BEVEL,bevelOffset:-BEVEL,bevelSegments:2}
    : {depth:depth*U,bevelEnabled:false});
  if(bevel) g.translate(0,0,BEVEL);
  scaleUV(g,seedOf(pts[0][0],pts[1][0],pts.length)); g.setAttribute('uv2',g.attributes.uv);
  const m=new THREE.Mesh(g,mat); m.castShadow=m.receiveShadow=true; return m;
}
function quad(parent,a,b,c,d,mat,recv=true){
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute([a,b,c,a,c,d].flat(),3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,1,0,1,1,0,0,1,1,0,1],2)); g.computeVertexNormals();
  const m=new THREE.Mesh(g,mat); m.receiveShadow=recv; parent.add(m); return m;
}
function clearGroup(g){ g.traverse(o=>{ if(o.geometry) o.geometry.dispose(); }); while(g.children.length) g.remove(g.children[0]); }

const softCache={};
function softRect(){ if(softCache.r) return softCache.r;
  const c=document.createElement('canvas'); c.width=256; c.height=128; const g=c.getContext('2d');
  g.shadowColor='rgba(0,0,0,1)'; g.shadowBlur=22; g.shadowOffsetX=1000; g.fillStyle='#000'; g.fillRect(34-1000,30,188,68);
  return softCache.r=new THREE.CanvasTexture(c); }
function softEdge(){ if(softCache.e) return softCache.e;
  const c=document.createElement('canvas'); c.width=4; c.height=128; const g=c.getContext('2d'), gr=g.createLinearGradient(0,0,0,128);
  gr.addColorStop(0,'rgba(0,0,0,1)'); gr.addColorStop(.35,'rgba(0,0,0,.35)'); gr.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=gr; g.fillRect(0,0,4,128);
  return softCache.e=new THREE.CanvasTexture(c); }
function shade(tex,op){ return new THREE.MeshBasicMaterial({color:0x3a2e24,alphaMap:tex,transparent:true,opacity:op,depthWrite:false}); }

const lightTint=(k=1)=>{ const w=(BRAND.scene.warmth||0)*k; return new THREE.Color(1,1-.055*w,1-.14*w); };
function makeEnv(){
  const s=new THREE.Scene();
  s.add(new THREE.Mesh(new THREE.BoxGeometry(12,6,12),new THREE.MeshBasicMaterial({color:new THREE.Color(0x8a8c8e).multiply(lightTint()),side:THREE.BackSide})));
  const panel=(w,h,pos,rot,i,warm)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(i,i,i).multiply(lightTint()),side:THREE.DoubleSide})); m.position.set(...pos); m.rotation.set(...rot); s.add(m); };
  panel(6,3,[0,2.95,1],[Math.PI/2,0,0],2.2,false);
  panel(3.5,2.6,[-5.95,1.6,1.5],[0,Math.PI/2,0],3.4,true);
  panel(12,6,[0,1.4,5.97],[0,0,0],.28,true);
  panel(3,2,[5.95,1.6,0],[0,-Math.PI/2,0],.7,false);

  panel(1.4,5,[-2.4,1.6,5.9],[0,Math.PI,0],4.5,false); panel(.7,5,[1.8,1.6,5.9],[0,Math.PI,0],3,false);
  return s;
}

/* ---------- 3D scene ---------- */
function init3D(){
    const el=$('#viewer');
  renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.outputEncoding=THREE.sRGBEncoding; renderer.toneMapping=THREE.NoToneMapping;
  renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFShadowMap;
  el.prepend(renderer.domElement);
  scene=new THREE.Scene();
  camera=new THREE.PerspectiveCamera(24,1,.3,80);
  const pm=new THREE.PMREMGenerator(renderer); scene.environment=pm.fromScene(makeEnv(),.04).texture;
  scene.add(new THREE.HemisphereLight(lightTint(),new THREE.Color(0xe0e0e2).multiply(lightTint()),.44));
  const key=new THREE.DirectionalLight(lightTint(1.3),.48); key.position.set(-1.1,5.2,4.4); key.castShadow=false;
  key.shadow.mapSize.set(2048,2048); Object.assign(key.shadow.camera,{left:-4.5,right:4.5,top:4,bottom:-1,near:.5,far:14}); key.shadow.bias=-.0004; key.shadow.normalBias=.02; key.shadow.radius=7;
  scene.add(key);
  const fill=new THREE.DirectionalLight(lightTint(),.12); fill.position.set(3,2,5); scene.add(fill);

  for(let k=0;k<3;k++){ const sp=new THREE.SpotLight(0xfff6ea,1.25,6,.46,.7,1.2); sp.castShadow=false; scene.add(sp,sp.target); spots.push(sp); }
  roomG=new THREE.Group(); cabG=new THREE.Group(); hoverG=new THREE.Group(); hiG=new THREE.Group(); scene.add(roomG,cabG,hoverG,hiG);
  controls=new OrbitControls(camera,renderer.domElement);
  Object.assign(controls,{enableDamping:true,dampingFactor:.045,enablePan:false,enableZoom:false,minAzimuthAngle:-.6,maxAzimuthAngle:.6,minPolarAngle:1.02,maxPolarAngle:1.66,rotateSpeed:.42,zoomSpeed:.6});

  renderer.domElement.addEventListener('wheel',e=>{ e.preventDefault(); fitting=false; const d=zoomGoal??camera.position.distanceTo(controls.target);
    zoomGoal=clamp(d*Math.exp(e.deltaY*.0012),controls.minDistance,controls.maxDistance); },{passive:false});
  controls.addEventListener('start',()=>{fitting=false;});
  controls.enableRotate=false; controls.enableDamping=false; bindOrbit();
  const sizes=new ResizeObserver(resize); sizes.observe(el); gone.signal.addEventListener('abort',()=>sizes.disconnect()); resize();
  bindPick(); initBackdrop(); has3D=true; loop();
  woodPhoto(S.out).done.then(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('ready'))));
}
function resize(){
  const el=$('#viewer'), w=el.clientWidth, h=el.clientHeight; if(!w||!h) return;
  renderer.setSize(w,h,false); camera.aspect=w/h; freeAspect=w/h; camera.updateProjectionMatrix(); fitCamera(true);
}

function fitCamera(instant){
  if(!camera) return;
  const w=Math.max(S.W,90)*U, h=S.H*U, vf=camera.fov*Math.PI/180, hf=2*Math.atan(Math.tan(vf/2)*freeAspect);
  const nar=$('#viewer').clientWidth<=860, dist=Math.max((w+(nar?.35:1.5))*1.12/(2*Math.tan(hf/2)), h*1.6/(2*Math.tan(vf/2)));
  camGoal.target=new THREE.Vector3(0,h*.385,S.D*U*.4);
  camGoal.pos=new THREE.Vector3(0,h*.56,S.D*U+dist); // straight in front of the cabinet
  const distFull=Math.max(w*1.08/(2*Math.tan(hf/2)), h*1.1/(2*Math.tan(vf/2)))+S.D*U*.6;
  controls.minDistance=Math.min(distFull,dist*.95); controls.maxDistance=dist*1.4;
  applyCamLimits();
  const off=camGoal.pos.clone().sub(camGoal.target), sp=new THREE.Spherical().setFromVector3(off);
  sp.radius=clamp(sp.radius,controls.minDistance,controls.maxDistance);
  sp.theta=clamp(sp.theta+hiAz,controls.minAzimuthAngle*.9,controls.maxAzimuthAngle*.9);
  sp.phi=clamp(sp.phi,controls.minPolarAngle+.01,controls.maxPolarAngle-.01);
  camGoal.pos=new THREE.Vector3().setFromSpherical(sp).add(camGoal.target);
  if(instant){ camera.position.copy(camGoal.pos); controls.target.copy(camGoal.target); fitting=false; } else fitting=true;
  buildRoom();
}

function roomPhoto(){
  const P=BRAND.scene.backdrop.photos;

  return {key:'vrij',P:P.vrij,back:[.004,.996]};
}
// Wall height in cm. Without a sloped roof there is no ceiling: the wall simply runs on.
const WALL_TOP=1400, noCeiling=()=>S.type==='vrij'||S.slope==='geen';
function buildRoom(){
  const zR=Math.max(6,(camGoal.pos?camGoal.pos.z:5)+1.4);
  const BD=S.env==='foto'?BRAND.scene.backdrop:null, rp=BD?roomPhoto():null, tex=rp?photoTex(rp.key):null;
  const key=[S.env,S.type,S.wall,S.slope,S.W,S.H,S.D,S.kneeL,S.slopeWL,S.kneeR,S.slopeWR,zR.toFixed(1),tex&&tex.image?1:0].join('|');
  if(key===roomKey) return; roomKey=key; roomZ=zR;
  clearGroup(roomG);
  const Z=zR, rx0=hasWallL()?0:-360, rx1=hasWallR()?S.W:S.W+360;
  const roomH=S.type==='vrij'?Math.max(S.R,S.H):null;
  const openTop=noCeiling();
  const ceil=x=>openTop?WALL_TOP:ceilAt(clamp(x,0,S.W));
  const pts=[[rx0,ceil(rx0)]]; breaks().forEach(b=>pts.push([b,ceil(b)])); pts.push([rx1,ceil(rx1)]);

  spots.forEach(sp=>sp.visible=false);
  { const n=spots.length, cw=S.type==='vrij'?S.W+160:S.W;
    spots.forEach((sp,k)=>{ const x=wx(S.W/2+(k-(n-1)/2)*cw/n), hc=(openTop?(roomH||S.H)+250:ceilAt(clamp(x/U+S.W/2,0,S.W)))*U-.02, z=S.type==='vrij'?.4:S.D*U+.35;
      sp.position.set(x,hc,z); sp.target.position.set(x,hc-1.6,S.type==='vrij'?0:S.D*U*.4); sp.target.updateMatrixWorld(); spotU.value[k].set(k===0?wx(S.W/2):x,hc,.3); }); }
  let backM, sideL, sideR, floorM, ceilM, slopeM;
  const photo=BD&&tex&&tex.image;
  if(photo){
    const P=rp.P, vr=S.type==='vrij', Wr=Math.max(S.W*U*2.2,6), Hc=(vr?roomH:S.H)*U, zc=zR+9;
    const kx=(P.uR-P.uL)*zc/Wr, cx=(P.vp[0]-(P.uL+P.uR)/2)*Wr/(P.uR-P.uL);
    const ky=(P.vC-P.vF)*zc/Hc, cy=(P.vp[1]-P.vF)*Hc/(P.vC-P.vF), a=2*P.vp[0]-1, b=2*P.vp[1]-1;

    const pVP=new THREE.Matrix4().set(2*kx,0,-a,a*zc-2*kx*cx, 0,2*ky,-b,b*zc-2*ky*cy, 0,0,0,0, 0,0,-1,zc);
    const e=.003;
    backM =photoMat(tex,pVP,rp.back,[P.vF+e,P.vC-2*e],0,0);

    floorM=photoMat(tex,pVP,[rp.back[0]+.012,rp.back[1]-.012],[.004,P.vF-e],2,1); floorM=parquetMat(false)||floorM;
    sideL =photoMat(tex,pVP,rp.back,[P.vF+e,P.vC-2*e],0,2,{off:wx(0),sgn:-1});
    sideR =photoMat(tex,pVP,rp.back,[P.vF+e,P.vC-2*e],0,2,{off:wx(S.W),sgn:1});

    ceilM =photoMat(tex,pVP,rp.back,[P.vF+(P.vC-P.vF)*.45,P.vF+(P.vC-P.vF)*.85],0,3,{off:0,sgn:2});

    slopeM=photoMat(tex,pVP,rp.back,[P.vF+e,P.vC-2*e],0,4,{off:0,sgn:2});

    const avg=photoAvg(tex,rp.back,[P.vF+(P.vC-P.vF)*.2,P.vF+(P.vC-P.vF)*.9]);
    [sideL,sideR,ceilM,slopeM].forEach(m=>{ m.uniforms.flatC.value.copy(avg); m.uniforms.useFlat.value=1; });

    ceilM=slopeM=ceilingMat();
    const fz=zR+7, pf=new THREE.Mesh(new THREE.PlaneGeometry(80,fz),floorM); pf.rotation.x=-Math.PI/2; pf.position.set(0,0,fz/2); roomG.add(pf);
    if(vr){

      const pw=new THREE.Mesh(new THREE.PlaneGeometry(80,WALL_TOP*U),backM); pw.position.set(0,WALL_TOP*U/2,0); roomG.add(pw);
    }
  } else {
    const lm=lacquerMaps(), rt=canvasTex(lm.rough); rt.repeat.set(8,8);

    const wall=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:.32,roughnessMap:rt,clearcoat:.55,clearcoatRoughness:.18,side:THREE.DoubleSide}); wall.envMapIntensity=.45;
    ceilM=new THREE.MeshPhysicalMaterial({color:0xffffff,emissive:0x2a2a2a,roughness:.35,clearcoat:.4,side:THREE.DoubleSide}); ceilM.envMapIntensity=.35;
    wall.color=new THREE.Color('#F8F8F9').convertSRGBToLinear();
    backM=wall.clone(); backM.color=new THREE.Color('#F2F3F5').convertSRGBToLinear(); backM.envMapIntensity=.3;
    floorM=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:.12,roughnessMap:rt,clearcoat:1,clearcoatRoughness:.05}); floorM.envMapIntensity=1.1; floorM=parquetMat(false)||floorM;
    sideL=sideR=wall;
    slopeM=wall;
    const floor=new THREE.Mesh(new THREE.PlaneGeometry(18,18),floorM); floor.rotation.x=-Math.PI/2; floor.position.z=3; floor.receiveShadow=true; roomG.add(floor);
  }
  for(let i=0;i<pts.length-1;i++){ const [x0,y0]=pts[i], [x1,y1]=pts[i+1];
    if(!photo||S.type!=='vrij') quad(roomG,[wx(x0),0,0],[wx(x1),0,0],[wx(x1),y1*U,0],[wx(x0),y0*U,0],backM);
    if(!openTop) quad(roomG,[wx(x0),y0*U,0],[wx(x1),y1*U,0],[wx(x1),y1*U,Z],[wx(x0),y0*U,Z],Math.abs(y1-y0)>.5?slopeM:ceilM,false);
  }
  // Push the wall back in depth: seen from far it would shine through the back panel of the cabinet.
  backM.polygonOffset=true; backM.polygonOffsetFactor=1; backM.polygonOffsetUnits=4;
  const edge=softEdge(), W=(rx1-rx0)*U, cxr=wx((rx0+rx1)/2);
  if(!photo){
    const fl=new THREE.Mesh(new THREE.PlaneGeometry(W,.5),shade(edge,.2)); fl.rotation.x=-Math.PI/2; fl.rotation.z=Math.PI; fl.position.set(cxr,.0012,.25); roomG.add(fl);
    const wl=new THREE.Mesh(new THREE.PlaneGeometry(W,.35),shade(edge,.14)); wl.rotation.z=Math.PI; wl.position.set(cxr,.175,.001); roomG.add(wl);
  }
  const side=(x,dir)=>{ const h=ceil(x)*U, m=dir>0?sideL:sideR;
    quad(roomG,dir>0?[wx(x),0,Z]:[wx(x),0,0],dir>0?[wx(x),0,0]:[wx(x),0,Z],dir>0?[wx(x),h,0]:[wx(x),h,Z],dir>0?[wx(x),h,Z]:[wx(x),h,0],m);
    if(photo) return;
    const f=new THREE.Mesh(new THREE.PlaneGeometry(.5,Z),shade(new THREE.CanvasTexture(rotEdge()),.14)); f.rotation.x=-Math.PI/2; f.position.set(wx(x)+dir*.25,.0012,Z/2); if(dir<0) f.rotation.z=Math.PI; roomG.add(f);
    const k=new THREE.Mesh(new THREE.BoxGeometry(.012,.06,Z-S.D*U-.02),new THREE.MeshBasicMaterial({color:new THREE.Color(BRAND.scene.floor).convertSRGBToLinear()}));
    k.position.set(wx(x)+dir*.006,.03,S.D*U+(Z-S.D*U)/2); k.receiveShadow=true; roomG.add(k); };
  const rl=new THREE.LineBasicMaterial({color:photo?0x8a8078:0x5a6273,transparent:true,opacity:photo?.22:.3});
  const line=pts2=>{ const g=new THREE.BufferGeometry().setFromPoints(pts2.map(q=>new THREE.Vector3(...q))); roomG.add(new THREE.Line(g,rl)); };
  if(!photo) line([[wx(rx0),.001,.001],[wx(rx1),.001,.001]]);
  if(!openTop) line(pts.map(([x,y])=>[wx(x),y*U-.001,.001]));
  if(!openTop) pts.slice(1,-1).forEach(([x,y])=>line([[wx(x),y*U,.001],[wx(x),y*U,Z]]));
  [[0,hasWallL()],[S.W,hasWallR()]].forEach(([x,has])=>{ if(!has) return; const h=ceil(x)*U;
    if(!photo){ line([[wx(x),0,.001],[wx(x),h,.001]]); line([[wx(x),.001,0],[wx(x),.001,Z]]); }
    if(!openTop) line([[wx(x),h,0],[wx(x),h,Z]]); });
  if(hasWallL()) side(0,1);
  if(hasWallR()) side(S.W,-1);
}

const parquet={tex:null,size:1,busy:false};
function parquetTex(){
  const Q=BRAND.scene.parquet; if(!Q) return null;
  if(parquet.tex||parquet.busy) return parquet.tex;
  parquet.busy=true; const im=new Image();
  im.onload=()=>{ parquet.tex=layParquet(im,Q); roomKey=''; buildRoom(); };
  im.src=Q.src; return null;
}
function layParquet(im,Q){
  const L=Q.plank[0]/100, W=Q.plank[1]/100, r2=Math.SQRT2, nx=4, nz=Math.round(nx*L/W), size=nx*L*r2;
  const px=Math.min(renderer.capabilities.maxTextureSize,matchMedia('(pointer:coarse)').matches?2048:4096), k=px/size;
  const c=document.createElement('canvas'); c.width=c.height=px; const g=c.getContext('2d'); g.imageSmoothingQuality='high';
  let seed=11; const rnd=()=>{ seed=(seed*16807)%2147483647; return seed/2147483647; };
  const pw=im.width/Q.n, used={}, lw=Math.max(1,.001*k);
  const pick=(t,i,j)=>{ const near=[[t,i-1,j],[t,i-2,j],[t,i-3,j],[t,i,j-1],[1-t,i,j],[1-t,i-1,j],[1-t,i-4,j],[t,i+1-nz,j]].map(q=>used[q.join()]);
    let v,n=0; do v=Math.floor(rnd()*Q.n); while(near.includes(v)&&n++<20); return used[[t,i,j].join()]=v; };
  for(let j=0;j<nx;j++) for(let i=0;i<nz;i++) for(let t=0;t<2;t++){
    const v=pick(t,i,j), fu=rnd()<.5?-1:1, fv=rnd()<.5?-1:1, tone=(rnd()-.55)*.034;

    const a=i*W+j*L+(t?L+W/2:L/2), b=i*W-j*L+(t?W-L/2:W/2);
    const x0=(((a-b)/r2)%size+size)%size, y0=(((a+b)/r2)%size+size)%size;
    for(const ox of [-size,0,size]) for(const oy of [-size,0,size]){
      const x=x0+ox, y=y0+oy, m=L*.75; if(x<-m||y<-m||x>size+m||y>size+m) continue;
      g.save(); g.translate(x*k,y*k); g.rotate(Math.PI/4+(t?0:-Math.PI/2)); g.save(); g.scale(fu,fv);
      g.drawImage(im,v*pw+.5,0,pw-1,im.height,-W/2*k-.5,-L/2*k-.5,W*k+1,L*k+1); g.restore();
      g.fillStyle=tone<0?`rgba(96,76,58,${-tone*1.5})`:`rgba(255,253,248,${tone*2.4})`; g.fillRect(-W/2*k-.5,-L/2*k-.5,W*k+1,L*k+1);
      g.strokeStyle='rgba(74,54,38,.72)'; g.lineWidth=lw; g.strokeRect(-W/2*k,-L/2*k,W*k,L*k);
      g.restore();
    }
  }
  const t=new THREE.CanvasTexture(c); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.anisotropy=renderer.capabilities.getMaxAnisotropy(); parquet.size=size; return t;
}

function ceilingMat(){
  return new THREE.ShaderMaterial({ side:THREE.DoubleSide, uniforms:{col:{value:new THREE.Color(BRAND.scene.ceilTone).multiply(lightTint(.2))}},
    vertexShader:'varying vec3 wP; void main(){ vec4 w=modelMatrix*vec4(position,1.0); wP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader:'uniform vec3 col; varying vec3 wP; void main(){ float z=max(wP.z,0.0); vec3 c=col*(0.945+0.055*smoothstep(0.0,2.2,z))*(1.0-0.05*exp(-z*6.0)); gl_FragColor=vec4(c,1.0); }' });
}

function parquetMat(photo){
  const t=parquetTex(); if(!t) return null;
  return new THREE.ShaderMaterial({
    uniforms:{lightC:{value:lightTint(.42)},depth:{value:BRAND.scene.floorDepth||1},map:{value:t},size:{value:parquet.size},spots:spotU,sheen:{value:new THREE.Color(photo?'#F1E9E0':'#FFFFFF')},warm:{value:photo?1:0},
      wl:{value:hasWallL()?wx(0):-99},wr:{value:hasWallR()?wx(S.W):99}},
    vertexShader:'varying vec3 wP; void main(){ vec4 w=modelMatrix*vec4(position,1.0); wP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader:'uniform sampler2D map; uniform vec3 lightC; uniform float depth; uniform float size; uniform vec3 spots[3]; uniform vec3 sheen; uniform float warm; uniform float wl; uniform float wr; varying vec3 wP;'+
      'void main(){ vec3 c=texture2D(map,wP.xz/size).rgb; c=pow(c,vec3(depth)); c=mix(vec3(dot(c,vec3(0.3,0.59,0.11))),c,1.0+(depth-1.0)*0.55)*1.03;'+
      ' float ao=0.16*exp(-max(wP.z,0.0)*5.0)+0.12*exp(-max(wP.x-wl,0.0)*5.0)+0.12*exp(-max(wr-wP.x,0.0)*5.0); c*=1.0-ao;'+
      ' float d=length(wP.xz-vec2(spots[0].x,1.3)); c*=0.93+0.13*exp(-d*d*0.16); c*=mix(vec3(1.0),vec3(1.0,0.985,0.965),warm);'+
      ' vec3 v=normalize(cameraPosition-wP); float f=pow(1.0-max(v.y,0.0),4.0); c=mix(c,sheen,f*0.26);'+
      ' gl_FragColor=vec4(c*lightC,1.0); }'
  });
}
function rotEdge(){ if(softCache.re) return softCache.re; const c=document.createElement('canvas'); c.width=128; c.height=4; const g=c.getContext('2d'), gr=g.createLinearGradient(0,0,128,0);
  gr.addColorStop(0,'rgba(0,0,0,1)'); gr.addColorStop(.35,'rgba(0,0,0,.35)'); gr.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=gr; g.fillRect(0,0,128,4); return softCache.re=c; }

function buildContact(xs,xe){
  const w=(xe-xs)+12, d=S.D+22, m=new THREE.Mesh(new THREE.PlaneGeometry(w*U*256/188,d*U*128/68),shade(softRect(),.85));
  m.rotation.x=-Math.PI/2; m.position.set(wx((xs+xe)/2),.0016,(S.D/2+6)*U); cabG.add(m);
}

const gapMats=[];
function gapPlane(x0,x1,y0,y1,z,fade){
  const oc=edgeCol(S.out); oc.multiplyScalar(.35); const m=new THREE.MeshBasicMaterial({color:oc,transparent:true,opacity:.9,depthWrite:false}); if(fade) gapMats.push(m);
  const pl=new THREE.Mesh(new THREE.PlaneGeometry((x1-x0)*U,(y1-y0)*U),m); pl.position.set(wx((x0+x1)/2),(y0+y1)/2*U,z*U); pl.renderOrder=-1; return pl;
}

function aoStrip(x0,x1,y,h,z,op){
  const m=new THREE.Mesh(new THREE.PlaneGeometry((x1-x0)*U,h*U),shade(softEdge(),op)); m.position.set(wx((x0+x1)/2),(y-h/2)*U,z*U); return m;
}

function buildFillers(xs,xe,Dc,mOut,sides,runs=[{x0:xs,x1:xe,low:false}]){
  const put=(pts)=>{ const m=prism(pts,0,T,mOut,true); m.position.set(wx(0),0,Dc*U); cabG.add(m); };
  const hf=r=>r.low?(()=>CONFIG.lowH):ceilAt;
  if(sides && hasWallL() && xs>.3) put([[0,0],[xs,0],...profile(0,xs,hf(runs[0])).reverse()]);
  if(sides && hasWallR() && S.W-xe>.3) put([[xe,0],[S.W,0],...profile(xe,S.W,hf(runs[runs.length-1])).reverse()]);
  if(S.type!=='vrij' && gap()>0) runs.filter(r=>!r.low).forEach(r=>put([...profile(r.x0,r.x1,tallTop),...profile(r.x0,r.x1,ceilAt).reverse()]));
}

function buildCast(xs,xe){
  const room=hasWallR()?S.W-xe:120; if(room<8) return;
  const h=Math.min(...[xs,xe].map(topAt)), w=Math.min(room,Math.max(40,h*.35));
  const f=new THREE.Mesh(new THREE.PlaneGeometry(w*U,S.D*U),shade(new THREE.CanvasTexture(rotEdge()),.30)); f.rotation.x=-Math.PI/2; f.position.set(wx(xe+w/2),.0014,S.D/2*U); cabG.add(f);
  const b=new THREE.Mesh(new THREE.PlaneGeometry(w*U,h*U),shade(new THREE.CanvasTexture(rotEdge()),.22)); b.position.set(wx(xe+w/2),h/2*U,.0015); cabG.add(b);
}

function miterBand(xs,xe,fn=topAt){
  const outer=profile(xs,xe,fn), n=outer.length, lines=[];
  for(let i=0;i<n-1;i++){ const [x0,y0]=outer[i], [x1,y1]=outer[i+1], L=Math.hypot(x1-x0,y1-y0), nx=(y1-y0)/L, ny=-(x1-x0)/L;
    lines.push({p:[x0+nx*T,y0+ny*T], d:[x1-x0,y1-y0]}); }
  const atX=(l,x)=>[x, l.p[1]+(x-l.p[0])*l.d[1]/l.d[0]];
  const cross=(a,b)=>{ const den=a.d[0]*b.d[1]-a.d[1]*b.d[0]; if(Math.abs(den)<1e-9) return atX(b,b.p[0]);
    const t=((b.p[0]-a.p[0])*b.d[1]-(b.p[1]-a.p[1])*b.d[0])/den; return [a.p[0]+a.d[0]*t, a.p[1]+a.d[1]*t]; };
  const innerPts=[atX(lines[0],xs)]; for(let i=0;i<lines.length-1;i++) innerPts.push(cross(lines[i],lines[i+1])); innerPts.push(atX(lines[lines.length-1],xe));
  const inner=x=>{ for(let i=0;i<innerPts.length-1;i++){ const [a,ya]=innerPts[i], [b,yb]=innerPts[i+1]; if(x<=b+1e-6||i===innerPts.length-2) return b-a<1e-6?ya:ya+(clamp(x,a,b)-a)*(yb-ya)/(b-a); } return innerPts[0][1]; };
  return {outer, innerPts, inner};
}
function swapUV(g){ ['uv','uv2'].forEach(k=>{ const a=g.attributes[k]; if(!a) return; for(let i=0;i<a.count;i++){ const u=a.getX(i); a.setX(i,a.getY(i)); a.setY(i,u); } a.needsUpdate=true; }); }

function buildCarcass(run,ri,runs,allBounds,Dc,mIn,mOut,frameOnly,sp){
  const {x0:xs,x1:xe,low}=run, fn=low?(()=>CONFIG.lowH):tallTop;
  const band=miterBand(xs,xe,fn), bounds=[xs,...allBounds.filter(b=>b>xs+.5&&b<xe-.5),xe];
  bounds.forEach((b,k)=>{
    const end=k===0||k===bounds.length-1, x0p=k===0?b:(k===bounds.length-1?b-T:b-T/2);
    if(end){ const left=k===0, outer=left?ri===0:ri===runs.length-1, nb=left?runs[ri-1]:runs[ri+1];
      const vis=outer ? (left?!hasWallL():!hasWallR()) : (!low && nb && nb.low);
      const m=prism([[x0p,0],[x0p+T,0],[x0p+T,band.inner(x0p+T)],[x0p,band.inner(x0p)]],0,Dc,vis?mOut:[mOut,mIn],true); m.position.x=wx(0); cabG.add(m);

      if(vis) addBox(cabG,left?x0p+T:x0p-.04,PL+T,.8,.04,band.inner(left?x0p+T:x0p)-PL-T,Dc-.95,mIn,false).userData.noEdge=true;
      if(!vis) addBox(cabG,left?x0p+T:x0p-.04,0,Dc-6,.04,PL+.02,6,mOut,false).userData.noEdge=true; }
    else addBox(cabG,x0p,PL+T,.8,T,Math.max(band.inner(x0p),band.inner(x0p+T))-(PL+T),Dc-.8,[mIn,mOut]);
  });
  addBox(cabG,xs+T,PL,.8,(xe-T)-(xs+T),T,Dc-.8,[mIn,mOut]);
  addBox(cabG,xs+T,0,Dc-6,xe-xs-2*T,PL,T,mOut,true,'h');

  addBox(cabG,xs+T,PL-.04,Dc-6,xe-xs-2*T,.04,5.2,mOut,false).userData.noEdge=true;
  { const ps=new THREE.Mesh(new THREE.PlaneGeometry((xe-xs-2*T)*U,PL*U),shade(softEdge(),.45)); ps.position.set(wx((xs+xe)/2),PL/2*U,(Dc-6+T+.03)*U); cabG.add(ps); }
  { const m=prism([...band.outer,...band.innerPts.slice().reverse()],0,Dc-.8,[mOut,mIn],true); swapUV(m.geometry); m.position.set(wx(0),0,.8*U); cabG.add(m); }

  [[xs,true],[xe,false]].forEach(([x,left])=>{ const outer=left?ri===0:ri===runs.length-1, nb=left?runs[ri-1]:runs[ri+1];
    const vis=outer ? (left?!hasWallL():!hasWallR()) : (!low && nb && nb.low); if(!vis) return;
    const yt=fn(x), yi=band.inner(left?x+T*.5:x-T*.5), h=Math.max(.5,yt-yi);
    addBox(cabG,left?x-.06:x-.02,yi-.3,.8,.08,h+.3,Dc-.8,mOut).userData.noEdge=true; });
  let segs=[[xs+T,xe-T]];
  if(!frameOnly) sp.forEach((s,i)=>{ if(S.cols[i].interior!=='techniek') return; const [a,b]=innerX(s);
    segs=segs.flatMap(([u,v])=>b<=u||a>=v?[[u,v]]:[[u,a],[b,v]].filter(([p,q])=>q-p>.5)); });
  if(S.back) segs.forEach(([a,b])=>{ const back=prism([[a,PL],[b,PL],...profile(a,b,fn).reverse()],0,.8,mIn); back.position.x=wx(0); cabG.add(back); });
}
function buildCabinet(){
  clearGroup(cabG); doors=[]; gapMats.length=0; clearLabels();
  const n=S.cols.length, Dc=S.D-2, mIn=inMat(S.inn), mOut=outMat(S.out), mMet=metalMat(), sp=colSpans();
  {
    const building=S.step===0 || !n || addSizes().length>0;
    let xs=n?sp[0].x0:0, xe=n?sp[n-1].x1:S.W;
    if(building){ xs=Math.min(xs,0); xe=Math.max(xe,S.W); if(S.type==='ingebouwd'&&n&&!addSizes().length){ xs=sp[0].x0; xe=sp[n-1].x1; } }
    const frameOnly=S.step===0 || !n;
    const bounds=frameOnly?[xs,xe]:[...new Set([xs,...sp.flatMap(s=>[s.x0,s.x1]),xe].map(v=>Math.round(v*10)/10))].sort((a,b)=>a-b);

    let runs=[{x0:xs,x1:xe,low:false}];
    if(!frameOnly && combi()){ runs=[]; sp.forEach((s2,i)=>{ const lo=!!S.cols[i].low, L=runs[runs.length-1]; if(L&&L.low===lo) L.x1=s2.x1; else runs.push({x0:s2.x0,x1:s2.x1,low:lo}); });
      runs[0].x0=Math.min(runs[0].x0,xs); const lr=runs[runs.length-1]; if(xe>lr.x1+.5){ if(lr.low) runs.push({x0:lr.x1,x1:xe,low:false}); else lr.x1=xe; } }
    runs.forEach((run,ri)=>buildCarcass(run,ri,runs,bounds,Dc,mIn,mOut,frameOnly,sp));
    if(!frameOnly) sp.forEach((s,i)=>buildColumn(S.cols[i],s,i,Dc,mIn,mOut,mMet));
    buildFillers(xs,xe,Dc,mOut,!frameOnly && !building,runs);
    buildCast(xs,xe);
    buildContact(xs,xe);
    if(S.dims) buildDims(xs,xe);

  }
  if(S.sel<0 && ui.pop==='add' && ui.size){ S.addSize=ui.size; const list=ensureAdd(), gw=addPreviewW(S.addSize); if(list.length && gw<=free()+.5) buildGhost(slotSpan(gw),Dc); }

  if(S.step===1){ const u=unitFor(), n0=Math.round(free()/u), ar=anchorRight(), start=ar?0:used(), skip=ui.pop==='add'&&ui.size&&ensureAdd().length?Math.round(addPreviewW(S.addSize)/u):0;
    const m=n0-skip; if(m>0){ const x0=start+(ar?0:skip)*u, cuts=[]; for(let k=1;k<m;k++) cuts.push(x0+k*u); dashFrame(cabG,{x0,x1:x0+m*u},S.D+.8,darkWood()?.9:.7,skip?(ar?'R':'L'):'',cuts); } }
  if(S.step===1 && S.sel>=0 && sp[S.sel]) frame(cabG,sp[S.sel],lineCol(),1,true);
  const em=new THREE.LineBasicMaterial({color:edgeCol(S.out).multiplyScalar(.35),transparent:true,opacity:.6}), cm=new Set([inMat(S.inn),outMat(S.out)]), el=[];
  cabG.traverse(o=>{ if(!o.isMesh||o.userData.noEdge) return; const mm=Array.isArray(o.material)?o.material:[o.material]; if(mm.some(m=>cm.has(m))) el.push(o); });
  cm.forEach(m=>{ m.polygonOffset=true; m.polygonOffsetFactor=1; m.polygonOffsetUnits=1; });
  el.forEach(o=>o.add(new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry,25),em)));
  applyDoors(true);
  buildHi();
}
function buildColumn(c,s,i,Dc,mIn,mOut,mMet){
  const g=new THREE.Group(); g.userData.col=i; cabG.add(g);
  const [a,b]=innerX(s), pl=planFor(c,s);
  pl.shelves.forEach(sh=>{ sh.front ? addBox(g,sh.l,sh.y,1,sh.r-sh.l,T,Dc-1,[mIn,mOut]) : addBox(g,sh.l+.1,sh.y,1,sh.r-sh.l-.2,T,Dc-3,mIn); g.add(aoStrip(sh.l,sh.r,sh.y,9,.81,.16)); });
  g.add(aoStrip(a,b,innerTopMin(s.x0,s.x1),10,.81,.18));
  pl.rails.map(railOf).forEach(({y,l,r:rr})=>{ const a=l??innerX(s)[0], b=rr??innerX(s)[1];
    const r=new THREE.Mesh(new THREE.CylinderGeometry(1.1*U,1.1*U,(b-a-1)*U,20),mMet); r.rotation.z=Math.PI/2; r.position.set(wx((a+b)/2),y*U,Dc*.5*U); r.castShadow=true; g.add(r);
    addBox(g,a,y-1.5,Dc*.5-2,1,3,4,mMet); addBox(g,b-1,y-1.5,Dc*.5-2,1,3,4,mMet);
  });

  pl.divs.forEach(d=>addBox(g,d.x-T/2,d.y0,1,T,d.y1-d.y0,Dc-3,mIn));

  pl.lifts.forEach(({y,drop})=>{ const zc=Dc*.5;
    const rod=new THREE.Mesh(new THREE.CylinderGeometry(1.1*U,1.1*U,(b-a-8)*U,20),mMet); rod.rotation.z=Math.PI/2; rod.position.set(wx((a+b)/2),y*U,zc*U); g.add(rod);
    [a+1.5,b-3.5].forEach(x=>{ addBox(g,x,y-drop,zc-1,2,drop+2,2,mMet); addBox(g,x-.5,y-drop-1,zc-2,3,7,4,mMet); addBox(g,x-.3,y-2,zc-3,2.6,5,6,mMet); });
  });
  pl.drawers.forEach(([y0,y1])=>{
    const inside=c.front==='deuren', zF=inside?Dc-4-T:Dc-T;
    addBox(g,a+1.5,y0+2,4,b-a-3,y1-y0-5,zF-4,mIn);
    addBox(g,a+.3,y0+.15,zF,b-a-.6,y1-y0-.3,T,inside?mIn:mOut,true,'h');
    if(!inside) g.add(gapPlane(a,b,y0,y1,zF-.05,false));
    if(!inside && S.handle!=='greeploos') addHandleH(g,(a+b)/2,(y0+y1)/2,zF+T,mMet);
  });
  pl.shoes.forEach(y=>{
    const m=addBox(g,a+.2,y,6,b-a-.4,1.2,Dc-12,mIn); m.rotation.x=.26;
    const rod=new THREE.Mesh(new THREE.CylinderGeometry(.5*U,.5*U,(b-a-2)*U,10),mMet); rod.rotation.z=Math.PI/2; rod.position.set(wx((a+b)/2),(y+1)*U,(Dc-9)*U); g.add(rod);
  });
  if(c.interior==='techniek') buildTech(g,s,Dc);
  pl.app.forEach(ap=>buildAppliance(g,s,Dc,ap));
  if(c.front==='deuren'){ const tp=innerTopMin(s.x0,s.x1)+T; buildDoors(g,c,s,i,Dc,mOut,mMet); g.add(gapPlane(s.x0,s.x1,PL,tp,Dc+.05,true)); gapMats[gapMats.length-1].userData.col=i; }
  if(S.props) buildProps(g,c,s,pl,Dc,i);
}

function buildTech(g,s,Dc){
  const [a,b]=innerX(s), w=b-a, top=innerTopMin(s.x0,s.x1), yb=PL+T, cx=(a+b)/2;
  const white=new THREE.MeshStandardMaterial({color:0xf4f4f2,roughness:.35,metalness:0}), grey=new THREE.MeshStandardMaterial({color:0xc9ccd1,roughness:.5}),
        dark=new THREE.MeshStandardMaterial({color:0x3a3f47,roughness:.6}), cu=new THREE.MeshStandardMaterial({color:0xb87a4b,metalness:.8,roughness:.35});
  const bw=Math.min(40,w-8), bh=Math.min(68,(top-yb)*.42), bd=Math.min(30,Dc-6);
  const fw=Math.min(34,w-10), fh=Math.min(44,(top-yb)*.3), hasF=fw>16&&fh>20, fx=a+4, fy=yb+14;
  if(hasF){ addBox(g,fx,fy,.5,fw,fh,9,grey); addBox(g,fx+3,fy+fh-10,9.5,fw-6,6,.5,dark);
    for(let k=0;k<4;k++) addBox(g,fx+4+k*(fw-8)/4,fy+fh-9,10,(fw-8)/4-1,4,.6,white); }
  if(bw>18 && bh>30){
    const by=top-8-bh, boiler=addBox(g,cx-bw/2,by,.5,bw,bh,bd,white); boiler.castShadow=true;
    addBox(g,cx-bw*.3,by+bh*.18,bd+.5,bw*.6,bh*.16,.6,dark);
    const y0=hasF?fy+fh+8:yb;
    [-.3,-.1,.1,.3].forEach((k,n)=>{ const px=cx+k*bw, len=by-y0; if(len<5) return; const mat=n===1?grey:cu;
      const m=new THREE.Mesh(new THREE.CylinderGeometry(.9*U,.9*U,len*U,12),mat); m.position.set(wx(px),(y0+len/2)*U,4*U); g.add(m);
      if(hasF){ const e=new THREE.Mesh(new THREE.CylinderGeometry(.9*U,.9*U,4*U,12),mat); e.rotation.x=Math.PI/2; e.position.set(wx(px),y0*U,2*U); g.add(e); } });
  }
}

const appMats={};
function appMat(k){ if(appMats[k]) return appMats[k];
  const d={wit:{color:'#F2F2F0',roughness:.3},paneel:{color:'#D9DBDE',roughness:.35},glas:{color:'#2B3440',roughness:.08,metalness:.2},ring:{color:'#B9BDC3',roughness:.25,metalness:.7},donker:{color:'#30343A',roughness:.5}}[k];
  return appMats[k]=new THREE.MeshStandardMaterial({color:new THREE.Color(d.color).convertSRGBToLinear(),roughness:d.roughness,metalness:d.metalness||0}); }
function buildAppliance(g,s,Dc,ap){
  const [a,b]=innerX(s), cx=(a+b)/2, w=Math.min(59.5,b-a-1), d=Math.min(58,Dc-3), h=ap.y1-ap.y0, z0=Math.max(1,Dc-2-d);
  const body=addBox(g,cx-w/2,ap.y0,z0,w,h,d,appMat('wit')); body.castShadow=true;
  const zf=(z0+d)*U;
  if(ap.t==='koel'){
    const split=ap.y0+h*.34; addBox(g,cx-w/2+.3,split-.2,z0+d,w-.6,.4,.2,appMat('paneel'));
    [[split+6,split+40],[ap.y0+6,split-8]].forEach(([y1,y2])=>addBox(g,cx+w/2-5,y1,z0+d,1.4,y2-y1,2.2,appMat('ring')));
    return;
  }
  addBox(g,cx-w/2+.3,ap.y1-10,z0+d,w-.6,9.5,.3,appMat('paneel'));
  addBox(g,cx-w/2+4,ap.y1-8,z0+d+.3,14,4,.2,appMat('donker'));
  const k=new THREE.Mesh(new THREE.CylinderGeometry(2.4*U,2.4*U,1.2*U,24),appMat('ring')); k.rotation.x=Math.PI/2; k.position.set(wx(cx+w/2-9),(ap.y1-5)*U,zf+.6*U); g.add(k);
  const yc=ap.y0+(h-10)/2+1, r=Math.min(16,(w-10)/2);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(r*U,2.2*U,14,40),appMat('ring')); ring.position.set(wx(cx),yc*U,zf+.8*U); g.add(ring);
  const glass=new THREE.Mesh(new THREE.CircleGeometry((r-1.5)*U,40),appMat(ap.t==='droog'?'donker':'glas')); glass.position.set(wx(cx),yc*U,zf+.5*U); g.add(glass);
}
function addHandleH(g,xc,yc,z,mat){
  if(S.handle==='knop'){ const k=new THREE.Mesh(new THREE.CylinderGeometry(1.3*U,1.3*U,2.4*U,24),mat); k.rotation.x=Math.PI/2; k.position.set(wx(xc),yc*U,(z+1.2)*U); k.castShadow=true; g.add(k); return; }
  const len=16, bar=new THREE.Mesh(new THREE.CylinderGeometry(.6*U,.6*U,len*U,16),mat); bar.rotation.z=Math.PI/2; bar.position.set(wx(xc),yc*U,(z+2.2)*U); bar.castShadow=true; g.add(bar);
  [-1,1].forEach(sg=>{ const p=new THREE.Mesh(new THREE.CylinderGeometry(.45*U,.45*U,2.2*U,10),mat); p.rotation.x=Math.PI/2; p.position.set(wx(xc+sg*(len/2-1.5)),yc*U,(z+1.1)*U); g.add(p); });
}
function buildDoors(g,c,s,i,Dc,mOut,mMet){
  const y0=PL+.3, l=s.x0+.15, r=s.x1-.15;

  const hinge=(a,b,def)=>{ const ta=topAt(a+.3), tb=topAt(b-.3); return tb>ta+1?'R':ta>tb+1?'L':def; };
  const leaves = c.size===2 ? [[l,(l+r)/2-.15,hinge(l,(l+r)/2,'L')],[(l+r)/2+.15,r,hinge((l+r)/2,r,'R')]] : [[l,r,doorSide(c,s)]];
  leaves.forEach(([dl,dr,side])=>{
    const top=profile(dl,dr,x=>topAt(x)-.25), hx=side==='L'?dl:dr;
    const mesh=prism([[dl,y0],[dr,y0],...top.slice().reverse()],hx,T,mOut,false);
    const pivot=new THREE.Group(); pivot.position.set(wx(hx),0,Dc*U); pivot.add(mesh); pivot.userData.col=i; g.add(pivot);
    const far=side==='L'?dr:dl, hxL=(far-hx)+(side==='L'?-4.5:4.5), tf=topAt(far)-.25, len=Math.min(34,(tf-y0)*.4);
    const hy=Math.min(108,(y0+tf)/2+6);
    if(S.handle==='staaf'){
      const bar=new THREE.Mesh(new THREE.CylinderGeometry(.6*U,.6*U,len*U,16),mMet); bar.position.set(hxL*U,hy*U,(T+2.2)*U); bar.castShadow=true; pivot.add(bar);
      [-1,1].forEach(sg=>{ const p=new THREE.Mesh(new THREE.CylinderGeometry(.45*U,.45*U,2.2*U,10),mMet); p.rotation.x=Math.PI/2; p.position.set(hxL*U,(hy+sg*(len/2-2))*U,(T+1.1)*U); pivot.add(p); });
    } else if(S.handle==='knop'){
      const k=new THREE.Mesh(new THREE.CylinderGeometry(1.3*U,1.3*U,2.4*U,24),mMet); k.rotation.x=Math.PI/2; k.position.set(hxL*U,hy*U,(T+1.2)*U); k.castShadow=true; pivot.add(k);
    }
    doors.push({pivot,sign:side==='L'?-1:1});
  });
}

const PROP={mats:{},geo:{}};
function propMat(hex,r=.95,sheen){ const k=hex+r; if(PROP.mats[k]) return PROP.mats[k];
  const m=new THREE.MeshStandardMaterial({color:new THREE.Color(hex).convertSRGBToLinear(),roughness:r,metalness:0}); m.envMapIntensity=.35; return PROP.mats[k]=m; }
function garmentGeo(len,wide,kind){ const k=[len|0,wide|0,kind].join('|'); if(PROP.geo[k]) return PROP.geo[k];
  const W=wide/2, sh=kind==='coat'?W:W*.94, h=len, sp=new THREE.Shape();

  sp.moveTo(-3,0); sp.lineTo(-sh+2,-3.2); sp.quadraticCurveTo(-sh-1,-5,-sh,-9);
  if(kind==='trouser'){ sp.lineTo(-W*.72,-h); sp.lineTo(W*.72,-h); }
  else { sp.lineTo(-W*(kind==='dress'?1.18:1.02),-h); sp.quadraticCurveTo(0,-h-1.2,W*(kind==='dress'?1.18:1.02),-h); }
  sp.lineTo(sh,-9); sp.quadraticCurveTo(sh+1,-5,sh-2,-3.2); sp.lineTo(3,0); sp.closePath();
  const t=kind==='coat'?5.5:kind==='trouser'?2.4:3.2;
  const g=new THREE.ExtrudeGeometry(sp,{depth:t,bevelEnabled:true,bevelThickness:1.1,bevelSize:.9,bevelSegments:3,curveSegments:8});
  g.translate(0,0,-t/2); g.rotateY(Math.PI/2); g.scale(U,U,U); g.computeVertexNormals(); return PROP.geo[k]=g; }
function hangerGeo(){ if(PROP.geo.h) return PROP.geo.h;
  const sp=new THREE.Shape(); sp.moveTo(-21,-4.2); sp.quadraticCurveTo(-8,-.6,-1.2,0); sp.lineTo(1.2,0); sp.quadraticCurveTo(8,-.6,21,-4.2); sp.lineTo(21,-5.6); sp.quadraticCurveTo(8,-2,0,-1.6); sp.quadraticCurveTo(-8,-2,-21,-5.6); sp.closePath();
  const g=new THREE.ExtrudeGeometry(sp,{depth:1,bevelEnabled:true,bevelThickness:.3,bevelSize:.3,bevelSegments:2}); g.translate(0,0,-.5); g.rotateY(Math.PI/2); g.scale(U,U,U); return PROP.geo.h=g; }
function buildProps(g,c,s,pl,Dc,i){
  const rnd=mulberry(1000+i*31+Math.round(c.w));
  const fabric=['#EDE8DF','#D9D2C5','#BFC8C9','#9DAA9C','#8E9AAA','#C9AE93','#5E6B7B','#2F3645','#E7DCCB','#A8988A'];
  const pick=()=>fabric[Math.floor(rnd()*fabric.length)];
  const wood=propMat('#C8A27A',.6), hook=metalMat();
  const [a,b]=innerX(s);

  const surfs=[{y:PL+T,l:a,r:b},...pl.shelves.map(x=>({y:x.y+T,l:x.l,r:x.r}))].sort((x,y)=>x.y-y.y);
  const surf=surfs.map(x=>x.y);
  const over=(p,q)=>Math.min(p.r,q.r)-Math.max(p.l,q.l)>5;
  const hangs=[...pl.rails.map(railOf).map(r=>({y:r.y,l:r.l??a,r:r.r??b})),...pl.lifts.map(l=>({y:l.y,l:a,r:b,low:l.y-l.drop}))];
  const drawTop=pl.drawers.length?pl.drawers[pl.drawers.length-1][1]:0;

  surfs.forEach(sf=>{ const y=sf.y;
    if(y<drawTop) return;
    const ab=surfs.filter(q=>q.y>y+.5&&over(q,sf)), next=ab.length?Math.min(...ab.map(q=>q.y))-T:topAt((s.x0+s.x1)/2)-T;

    const hz=hangs.filter(h=>over(h,sf)&&h.y>y-1&&(h.low??h.y)<next+1&&h.y<=next+T+8);
    if(hz.length){ if(hz.every(h=>h.l<=sf.l+1&&h.r>=sf.r-1)) return; }
    const room=next-y; if(room<14) return;
    const rr=shelfRange(s,y-T)||[a,b], zone=hz.length?[Math.max(rr[0],sf.l),Math.min(rr[1],hz[0].l>sf.l+1?hz[0].l:sf.r)]:[Math.max(rr[0],sf.l),Math.min(rr[1],sf.r)];
    if(hz.length&&hz[0].l<=sf.l+1){ zone[0]=Math.max(zone[0],hz[0].r+1); }
    let x=zone[0]+3; const end=zone[1]-3;
    while(x<end-20){
      if(rnd()<.2 && room>24 && end-x>30){
        const w=Math.min(34,end-x-2), h=Math.min(22,room-4), m=new THREE.Mesh(bevelBox(w*U,h*U,(Dc-12)*U,null,7,.012),propMat(rnd()<.5?'#CDBBA0':'#E3DDD2',.9));
        m.position.set(wx(x+w/2),(y+h/2)*U,(Dc*.45)*U); m.castShadow=true; g.add(m); x+=w+5; continue; }
      const w=24+rnd()*6; if(x+w>end) break;
      const n=Math.min(Math.floor((room-3)/5),2+Math.floor(rnd()*4)); let yy=y;
      for(let l=0;l<n;l++){ const th=3.6+rnd()*1.6, ww=w-(rnd()*2), m=new THREE.Mesh(bevelBox(ww*U,th*U,(Dc*.52)*U,null,l,.012),propMat(pick()));
        m.position.set(wx(x+w/2+(rnd()-.5)*1.2),(yy+th/2)*U,(Dc*.42)*U); m.rotation.y=(rnd()-.5)*.03; m.castShadow=true; g.add(m); yy+=th; }
      x+=w+4+rnd()*4;
    }
  });

  [...pl.rails.map(railOf),...pl.lifts.map(l=>({y:l.y,l:a+5,r:b-5}))].forEach(({y:ry,l:rl,r:rr})=>{
    const a=rl??innerX(s)[0], b=rr??innerX(s)[1], me={l:a,r:b};
    const below=Math.max(...surfs.filter(q=>q.y<ry&&over(q,me)).map(q=>q.y)); const hmax=Math.min(118,ry-below-10); if(hmax<30) return; let x=a+5; const zc=Dc*.5*U, hg=hangerGeo();
    while(x<b-5){
      const kind=hmax>95&&rnd()<.3?(rnd()<.5?'coat':'dress'):(rnd()<.25?'trouser':'shirt');
      const len=kind==='coat'||kind==='dress'?Math.min(hmax,90+rnd()*20):kind==='trouser'?Math.min(hmax,62+rnd()*8):Math.min(hmax,70+rnd()*12);
      const t=kind==='coat'?7:kind==='trouser'?3.6:4.4; if(x+t>b-3) break;
      const grp=new THREE.Group(); grp.position.set(wx(x+t/2),(ry-2)*U,zc); grp.rotation.y=(rnd()-.5)*.14;
      const cl=new THREE.Mesh(garmentGeo(len,kind==='trouser'?34:42,kind),propMat(pick(),.97)); cl.position.y=-3.5*U; cl.castShadow=true; grp.add(cl);
      const hn=new THREE.Mesh(hg,wood); hn.position.y=-2.2*U; grp.add(hn);
      const hk=new THREE.Mesh(new THREE.TorusGeometry(1.4*U,.22*U,6,16,Math.PI*1.3),hook); hk.rotation.y=Math.PI/2; hk.position.y=.2*U; grp.add(hk);
      g.add(grp); x+=t+.8+rnd()*1.6;
    }
  });

  pl.shoes.forEach(y=>{ const pairs=Math.floor((b-a-6)/24);
    for(let q=0;q<pairs;q++){ if(rnd()<.3) continue; const col=propMat(pick(),.7);
      [0,11].forEach(o=>{ const m=new THREE.Mesh(bevelBox(9*U,7*U,24*U,null,q,.03),col); m.position.set(wx(a+4+q*24+o+4.5),(y+5.5)*U,(Dc*.3+12)*U); m.rotation.x=.26; m.castShadow=true; g.add(m); }); }
  });
}
/* Lines on the wood: deep green on light wood, mint on dark wood. */
const darkWood=()=>{ const c=new THREE.Color(COL[S.out].wood.base); return c.r*.3+c.g*.59+c.b*.11<.45; };
const lineCol=()=>darkWood()?BRAND.scene.ghost:BRAND.scene.select;
function frame(parent,s,hex,op,fillFloor){
  const mat=new THREE.MeshBasicMaterial({color:new THREE.Color(hex),transparent:op<1,opacity:op,depthTest:true});
  const pts=[[s.x0+.6,.6],[s.x1-.6,.6],...profile(s.x0+.6,s.x1-.6,x=>topAt(x)-.6).reverse()];
  const z=S.D+.8; for(let i=0;i<pts.length;i++) segBar(parent,pts[i],pts[(i+1)%pts.length],1,z,mat);
  if(fillFloor){ const fl=new THREE.Mesh(new THREE.PlaneGeometry((s.x1-s.x0)*U,.45),new THREE.MeshBasicMaterial({color:new THREE.Color(BRAND.scene.ghost),transparent:true,opacity:.35,depthWrite:false}));
    fl.rotation.x=-Math.PI/2; fl.position.set(wx((s.x0+s.x1)/2),.002,S.D*U+.24); parent.add(fl); }
}

function glow(parent,s,op){
  const top=innerTopMin(s.x0,s.x1)+T, m=new THREE.Mesh(new THREE.PlaneGeometry((s.x1-s.x0-1)*U,(top-1)*U),new THREE.MeshBasicMaterial({color:new THREE.Color(BRAND.scene.ghost),transparent:true,opacity:op,depthWrite:false}));
  m.position.set(wx((s.x0+s.x1)/2),(top/2)*U,(S.D+1.2)*U); m.renderOrder=30; parent.add(m);
}

function dashFrame(parent,s,z,op=.95,open='',cuts=[]){
  const mat=new THREE.MeshBasicMaterial({color:new THREE.Color(lineCol()).convertSRGBToLinear(),depthTest:false,transparent:true,opacity:op});
  const line=([x0,y0],[x1,y1])=>{ const L=Math.hypot(x1-x0,y1-y0); if(L<1) return;
    const n=Math.max(1,Math.round((L+3)/7)), step=L/n, dash=step*4/7;
    for(let k=0;k<n;k++){ const t0=(k*step+(step-dash)/2)/L, t1=t0+dash/L;
      const a=new THREE.Vector3(wx(x0+(x1-x0)*t0),(y0+(y1-y0)*t0)*U,z*U), b=new THREE.Vector3(wx(x0+(x1-x0)*t1),(y0+(y1-y0)*t1)*U,z*U);
      const d=new THREE.Mesh(new THREE.CylinderGeometry(.0035,.0035,a.distanceTo(b),6),mat); d.position.copy(a).add(b).multiplyScalar(.5);
      d.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize()); d.renderOrder=25; parent.add(d); } };
  const top=profile(s.x0+.6,s.x1-.6,x=>topAt(x)-.6), pts=[[s.x0+.6,.6],[s.x1-.6,.6],...top.reverse()], n=pts.length;

  pts.forEach((p,i)=>{ if((i===1&&open==='R')||(i===n-1&&open==='L')) return; line(p,pts[(i+1)%n]); });
  cuts.forEach(x=>line([x,.6],[x,topAt(x)-.6]));
}
function buildGhost(s,Dc){
  const pts=[[s.x0,PL],[s.x1,PL],...profile(s.x0+.05,s.x1-.05).reverse()];
  const m=prism(pts,0,Dc,new THREE.MeshBasicMaterial({color:new THREE.Color(BRAND.scene.ghost),transparent:true,opacity:.1,depthWrite:false}));
  m.position.x=wx(0); m.castShadow=false; m.receiveShadow=false; m.userData.ghost=true; cabG.add(m);
  dashFrame(cabG,s,S.D+.8);

}
const dimHX=(xs,xe)=> !hasWallR() ? xe+20 : !hasWallL() ? xs-20 : !slopeR() ? xe-1.5 : (!slopeL() ? xs+1.5 : (S.slopeWL+(S.W-S.slopeWR))/2);

let hiG=null, hiF=null, hiAz=0; const hiFills=[], hiLabels=[];
const HI_AZ={D:.42,kneeL:-.3,slopeWL:-.3,kneeR:.3,slopeWR:.3};
function setHi(f,moveCam){
  f=f||null;
  if(moveCam!==undefined){ const az=moveCam&&f?(HI_AZ[f]||0):0; if(az!==hiAz){ hiAz=az; if(has3D) fitCamera(false); } }
  if(f===hiF) return; hiF=f; buildHi();
}
function buildHi(){
  if(!hiG) return;
  clearGroup(hiG); hiFills.length=0;
  hiLabels.forEach(l=>{ l.el.remove(); const i=labels.indexOf(l); if(i>=0) labels.splice(i,1); }); hiLabels.length=0;
  root.querySelectorAll('.dim').forEach(d=>d.classList.toggle('hi',!!hiF&&!!d.querySelector(`[data-f="${hiF}"]`)));
  const lb=$('#labels'); lb.classList.toggle('focus',!!hiF);
  lb.querySelectorAll('.lbl').forEach(e=>e.classList.toggle('hi',!!hiF&&e.classList.contains('k-'+hiF)));
  if(!hiF) { lb.classList.remove('focus'); return; }
  const acc=new THREE.MeshBasicMaterial({color:new THREE.Color('#0A7359'),depthTest:false,transparent:true});
  const V=(x,y,z)=>new THREE.Vector3(wx(x),y*U,z*U);
  const bar=(a,b)=>{ const A=V(...a), B=V(...b), L=A.distanceTo(B); if(L<1e-4) return;
    const m=new THREE.Mesh(new THREE.CylinderGeometry(.0045,.0045,L,12),acc); m.position.copy(A).add(B).multiplyScalar(.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),B.clone().sub(A).normalize()); m.renderOrder=20; hiG.add(m);
    [A,B].forEach(p=>{ const d=new THREE.Mesh(new THREE.SphereGeometry(.011,16,12),acc); d.position.copy(p); d.renderOrder=21; hiG.add(d); }); };
  const fill=(pts,op)=>{ const m=new THREE.MeshBasicMaterial({color:new THREE.Color('#93E6BE'),transparent:true,opacity:op,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
    m.userData.base=op; hiFills.push(m);
    const q=quad(hiG,...pts.map(p=>V(...p).toArray()),m,false); q.renderOrder=15; };
  const lab=(t,x,y,z)=>{ addLabel(t,x,y,z,'hi k-'+hiF); hiLabels.push(labels[labels.length-1]); };
  const W=S.W, H=S.H, D=S.D, zf=D+14, wall=S.type!=='vrij', top=x=>wall?ceilAt(x):H;
  switch(hiF){
    case 'W':
      bar([0,1,D+30],[W,1,D+30]); fill([[0,.3,D],[W,.3,D],[W,.3,D+40],[0,.3,D+40]],.46); break;
    case 'H': { const hx=dimHX(0,W); bar([hx,0,zf],[hx,H,zf]);
      break; }
    case 'D': { const x=hasWallL()&&!hasWallR()?W:0, sx=x===0?.3:W-.3;
      bar([x,top(x)+4,0],[x,top(x)+4,D]);
      if(hasWallL()&&x===0 || hasWallR()&&x===W) fill([[sx,0,0],[sx,0,D],[sx,top(x),D],[sx,top(x),0]],.42);
      else fill([[x,.3,0],[x+(x===0?-30:30),.3,0],[x+(x===0?-30:30),.3,D],[x,.3,D]],.46);
      if(!S.dims) lab(`${TX.depth} ${D} cm`,x,top(x)+12,D/2); break; }
    case 'flat': bar([slopeL()?S.slopeWL:0,H,zf],[slopeR()?W-S.slopeWR:W,H,zf]); break;
    case 'kneeL': bar([1.5,0,zf],[1.5,S.kneeL,zf]); fill([[.3,0,0],[.3,0,D+60],[.3,S.kneeL,D+60],[.3,S.kneeL,0]],.42); break;
    case 'kneeR': bar([W-1.5,0,zf],[W-1.5,S.kneeR,zf]); fill([[W-.3,0,0],[W-.3,0,D+60],[W-.3,S.kneeR,D+60],[W-.3,S.kneeR,0]],.42); break;
    case 'slopeWL': case 'slopeWR': {

      const L=hiF==='slopeWL', w=L?S.slopeWL:S.slopeWR, k=L?S.kneeL:S.kneeR, x0=L?0:W, x1=L?w:W-w, zc=D+.6, yd=k-12;
      bar([x0,ceilAt(x0)-gap(),zc],[x1,ceilAt(x1)-gap(),zc]);
      bar([x0,yd,zc],[x1,yd,zc]);
      bar([x1,yd,zc],[x1,ceilAt(x1)-gap(),zc]);
      fill([[x0,ceilAt(x0)-.3,D],[x1,ceilAt(x1)-.3,D],[x1,ceilAt(x1)-.3,D+70],[x0,ceilAt(x0)-.3,D+70]],.42);
      lab(TX.slanted(w),(x0+x1)/2,yd-9,zc); break; }
  }
}

const KNEE_X=(xs,xe)=>[xs+1.5,xe-1.5];
function buildDims(xs,xe){
  const col=new THREE.Color(BRAND.scene.dims), ln=new THREE.MeshBasicMaterial({color:col}), dot=new THREE.MeshBasicMaterial({color:col});
  const z=S.D+14, V=(x,y,zz)=>new THREE.Vector3(wx(x),y*U,zz*U);
  const seg=(A,B,r)=>{ const L=A.distanceTo(B); if(L<1e-4) return; const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,8),ln);
    m.position.copy(A).add(B).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),B.clone().sub(A).normalize()); cabG.add(m); };
  const dim=(a,b,tick)=>{ const A=V(...a), B=V(...b); seg(A,B,.0024);
    [A,B].forEach(P=>{ seg(P.clone().add(tick),P.clone().sub(tick),.0024); const d=new THREE.Mesh(new THREE.SphereGeometry(.0075,16,12),dot); d.position.copy(P); cabG.add(d); }); };
  const tV=new THREE.Vector3(0,.045,0), tH=new THREE.Vector3(.045,0,0);
  Object.values(DC).forEach(d=>d.live=false);
  dim([xs,1,S.D+30],[xe,1,S.D+30],tV);
  dimCtl('W',TX.width,(xs+xe)/2,1,S.D+30);

  { const tD=new THREE.Vector3(0,.045,0);
    if(!hasWallL()||!hasWallR()){ const x=!hasWallL()?xs-10:xe+10; dim([x,1,0],[x,1,S.D],tD); dimCtl('D',TX.depth,x,1,S.D*.6,$('#viewer').clientWidth<=860?'v':(x<xs?'h left':'h right')); }
    else { const hi=slopeL()&&!slopeR(), x=hi?xe-6:xs+6, y=topAt(x)+6; dim([x,y,0],[x,y,S.D],tD); dimCtl('D',TX.depth,hi?x-20:x+20,y,S.D*.5,$('#viewer').clientWidth<=860?'v':'h'); } }
  const hx=dimHX(xs,xe), top=S.type==='vrij'?S.H:S.H;
  dim([hx,0,z],[hx,top,z],tH);
  dimCtl('H',S.type==='vrij'?TX.height:TX.ceiling,hx,top*.52,z,'v');
  const [kl,kr]=KNEE_X(xs,xe);
  if(slopeL()||slopeR()){
    const xa=slopeL()?S.slopeWL:xs, xb=slopeR()?S.W-S.slopeWR:xe, yt=S.H-gap();
    dim([xa,yt,z],[xb,yt,z],tV); dimCtl('flat',TX.flatPart,(xa+xb)/2,yt,z,'h');
    const slant=(x0,y0,x1,y1,key)=>{ const dx=x1-x0, dy=y1-y0, L=Math.hypot(dx,dy); let nx=-dy/L, ny=dx/L; if(ny<0){ nx=-nx; ny=-ny; }
      const o=0, a=[x0+nx*o,y0+ny*o,z], b=[x1+nx*o,y1+ny*o,z];
      dim(a,b,new THREE.Vector3(nx*.045,ny*.045,0)); dimCtl(key.slice(2),TX.slantedPart,(a[0]+b[0])/2+nx*14,(a[1]+b[1])/2+ny*14,z,'h'); };
    const g=gap(); if(slopeL()) slant(0,S.kneeL-g,S.slopeWL,S.H-g,'k-slopeWL');
    if(slopeR()) slant(S.W-S.slopeWR,S.H-g,S.W,S.kneeR-g,'k-slopeWR');
  }
  if(slopeL()){ dim([kl,0,z],[kl,S.kneeL,z],tH); dimCtl('kneeL',TX.knee,kl,S.kneeL*.5,z,'v'); }
  if(slopeR()){ dim([kr,0,z],[kr,S.kneeR,z],tH); dimCtl('kneeR',TX.knee,kr,S.kneeR*.5,z,'v'); }
}
function clearLabels(){ labels.forEach(l=>l.el.remove()); labels.length=0; }
function addLabel(text,x,y,z,cls=''){ const el=document.createElement('div'); el.className='lbl '+cls; el.textContent=text; $('#labels').appendChild(el); labels.push({el,v:new THREE.Vector3(wx(x),y*U,z*U)}); }
const TI={
  edit:'<svg viewBox="0 0 18 18" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 15l1-4 8.5-8.5a2.1 2.1 0 0 1 3 3L7 14z"/><path d="M11 4l3 3"/></svg>',

  flip:'<svg viewBox="0 0 18 18" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 15.5h13"/><path d="M9 15.5L4.6 8"/><path d="M9 15.5l4.4-7.5" stroke-dasharray="1.4 1.9"/><path d="M5.2 5.2Q9 2 12.6 5"/><path d="M12.9 2.8l-.2 2.4-2.3-.4"/></svg>',
  del:'<svg viewBox="0 0 18 18" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 5h12M7 5V3h4v2M5 5l1 10h6l1-10"/></svg>'};

function doorForced(s){ const l=s.x0+.15, r=s.x1-.15, ta=topAt(l+.3), tb=topAt(r-.3); return tb>ta+1?'R':ta>tb+1?'L':null; }
function doorSide(c,s){ return doorForced(s) || c.hinge || ((s.x0+s.x1)/2<S.W/2?'L':'R'); }
function updateLabels(){
  const c=renderer.domElement, w=c.clientWidth, h=c.clientHeight;
  labels.forEach(l=>{ const p=l.v.clone().project(camera); if(p.z>1||Math.abs(p.x)>1.1||Math.abs(p.y)>1.1){ l.el.style.display='none'; return; }
    l.el.style.display=''; l.el.style.left=((p.x+1)/2*w)+'px'; l.el.style.top=((1-p.y)/2*h)+'px'; });
  updateUI();
}
const ease = t => t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
function applyDoors(){ doors.forEach(d=>d.pivot.rotation.y=d.sign*1.25*ease(ui.t[d.pivot.userData.col]||0)); gapMats.forEach(m=>{ m.opacity=.9*Math.max(0,1-(ui.t[m.userData.col]||0)*5); m.visible=m.opacity>.01; }); }

function applyCamLimits(){
  if(!controls||!camGoal.target) return;
  const t=camGoal.target, m=.2;
  const zR=Math.max(6,(camGoal.pos?camGoal.pos.z:5)+1.4);
  controls.maxDistance=Math.max(controls.minDistance+.1,Math.min(controls.maxDistance,zR-.35-t.z));
  const R=controls.maxDistance;

  const open=S.type==='half'?.85:.6, sideAz=(has,half)=>has?Math.min(.6,half<R?Math.asin(clamp(half/R,0,1)):.6):open;
  const azL=sideAz(hasWallL(),t.x-wx(0)-m), azR=sideAz(hasWallR(),wx(S.W)-m-t.x), az=Math.max(azL,azR);
  controls.minAzimuthAngle=-azL; controls.maxAzimuthAngle=azR;
  const reach=R*Math.sin(az), xs=[]; for(let k=0;k<=12;k++) xs.push(clamp((t.x-reach+2*reach*k/12)/U+S.W/2,0,S.W));
  const ceilMin=(S.type==='vrij'?Math.max(S.R,S.H):Math.min(...xs.map(ceilAt)))*U-.07;
  const up=clamp((ceilMin-t.y)/R,-1,1), down=clamp((.1-t.y)/R,-1,1);
  controls.minPolarAngle=Math.max(.68,Math.acos(up)); controls.maxPolarAngle=Math.min(1.92,Math.acos(down));
  if(controls.minPolarAngle>controls.maxPolarAngle) controls.minPolarAngle=controls.maxPolarAngle=Math.PI/2;
}
function clampCam(){
  const p=camera.position, m=.18;
  if(hasWallL()) p.x=Math.max(p.x,wx(0)+m);
  if(hasWallR()) p.x=Math.min(p.x,wx(S.W)-m);
  const xc=clamp(p.x/U+S.W/2,0,S.W), top=(S.type==='vrij'?Math.max(S.R,S.H):ceilAt(xc))*U-.15;
  p.y=clamp(p.y,.3,Math.max(.31,top));
  p.z=clamp(p.z,S.D*U+.45,roomZ-.3);
}

const photoTexCache={};
function photoTex(k){
  if(photoTexCache[k]) return photoTexCache[k];
  const t=new THREE.TextureLoader().load(BRAND.scene.backdrop.photos[k].src,()=>{ roomKey=''; buildRoom(); });
  t.generateMipmaps=false; t.minFilter=THREE.LinearFilter; t.magFilter=THREE.LinearFilter;
  return photoTexCache[k]=t;
}

const avgCache={};
function photoAvg(tex,ur,vr){ const im=tex.image, k=im.src+ur+vr; if(avgCache[k]) return avgCache[k];
  const c=document.createElement('canvas'); c.width=c.height=8; const g=c.getContext('2d'), W=im.width, H=im.height;
  g.drawImage(im,ur[0]*W,(1-vr[1])*H,(ur[1]-ur[0])*W,(vr[1]-vr[0])*H,0,0,8,8);
  const d=g.getImageData(0,0,8,8).data; let r=0,gg=0,b=0; for(let i=0;i<d.length;i+=4){ r+=d[i]; gg+=d[i+1]; b+=d[i+2]; }
  const n=d.length/4; return avgCache[k]=new THREE.Vector3(r/n/255,gg/n/255,b/n/255); }

let cleanWallCache=null;
function cleanWallMat(tex,pw,ph,Wr,Hc){
  if(!cleanWallCache){
    const im=tex.image, c=document.createElement('canvas'); c.width=6; c.height=6; const g=c.getContext('2d');
    g.drawImage(im,im.width*.14,im.height*.24,im.width*.6,im.height*.5,0,0,6,6);
    const big=document.createElement('canvas'); big.width=big.height=256; const gb=big.getContext('2d'); gb.imageSmoothingQuality='high'; gb.drawImage(c,0,0,256,256);
    cleanWallCache=new THREE.CanvasTexture(big); cleanWallCache.encoding=THREE.sRGBEncoding;
    cleanWallCache.wrapS=cleanWallCache.wrapT=THREE.ClampToEdgeWrapping;
  }
  const t=cleanWallCache.clone(); t.needsUpdate=true;
  const sx=Wr*1.1, sy=Hc*.8;
  t.repeat.set(pw/sx,ph/sy); t.offset.set(-(pw/2-sx/2)/sx,0);
  return new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide});
}
function initBackdrop(){
  const BD=BRAND.scene.backdrop, el=$('#viewer'); if(!BD) return;
  el.style.backgroundColor=BD.fill; el.style.backgroundImage='none';
  Object.keys(BD.photos).forEach(photoTex);
}
function photoMat(tex,pVP,ur,vr,mode,kind=0,side=null){
  return new THREE.ShaderMaterial({
    uniforms:{map:{value:tex},pVP:{value:pVP},ur:{value:new THREE.Vector2(...ur)},vr:{value:new THREE.Vector2(...vr)},mode:{value:mode},kind:{value:kind},spots:spotU,sOff:{value:side?side.off:0},sSgn:{value:side?side.sgn:0},flatC:{value:new THREE.Vector3()},useFlat:{value:0},grey:{value:BRAND.scene.wallGrey||0},lightC:{value:lightTint(.42).multiply(new THREE.Color(...BRAND.scene.wallTone))}},
    vertexShader:'uniform mat4 pVP; uniform float sOff; uniform float sSgn; varying vec4 vP; varying vec3 wP; void main(){ vec4 w=modelMatrix*vec4(position,1.0); wP=w.xyz; vec4 q=w; if(sSgn>1.5) q=vec4(w.x,w.y-w.z,0.0,1.0); else if(sSgn!=0.0) q=vec4(sOff+w.z*sSgn,w.y,0.0,1.0); vP=pVP*q; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader:'uniform sampler2D map; uniform float grey; uniform vec3 lightC; uniform vec3 flatC; uniform float useFlat; uniform vec2 ur; uniform vec2 vr; uniform float mode; uniform float kind; uniform vec3 spots[3]; varying vec4 vP; varying vec3 wP;'+
      'float mir(float x,vec2 r){ float t=(x-r.x)/(r.y-r.x); t=1.0-abs(mod(t,2.0)-1.0); return r.x+t*(r.y-r.x); }'+
      'vec3 blur(vec2 uv,float r){ vec3 a=vec3(0.0); for(int i=0;i<12;i++){ float an=float(i)*2.39996; float rr=r*sqrt((float(i)+0.5)/12.0); a+=texture2D(map,clamp(uv+vec2(cos(an),sin(an))*rr,0.001,0.999)).rgb; } return a/12.0; }'+
      'void main(){ vec2 uv=(vP.xy/max(vP.w,1e-4))*0.5+0.5;'+
      ' if(mode>1.5){ uv.x=mir(uv.x,ur); if(uv.y<vr.x){ float t=(vr.x-uv.y)/0.14; t=1.0-abs(mod(t,2.0)-1.0); uv.y=vr.x+t*0.14; } else uv.y=min(uv.y,vr.y); }'+
      ' else if(mode<0.5){ uv.x=mir(uv.x,ur); vec2 mb=vec2(mix(vr.x,vr.y,0.42),mix(vr.x,vr.y,0.8)); uv.y=uv.y>mb.y?mir(uv.y,mb):max(uv.y,vr.x); } else { uv.x=clamp(uv.x,ur.x,ur.y); uv.y=clamp(uv.y,vr.x,vr.y); }'+
      ' vec3 c=useFlat>0.5?flatC:blur(uv,0.004); c=mix(c,vec3(1.0,0.99,0.965)*dot(c,vec3(0.3,0.59,0.11)),grey); c=mix(c,vec3(1.0,0.99,0.97),0.22); if(kind>0.5&&kind<1.5) c=mix(c,vec3(1.0,0.99,0.97),0.38); if(kind>1.5&&kind<2.5) c*=0.95; if(kind>3.5) c*=0.975; if(kind>2.5&&kind<3.5) c=mix(c,vec3(1.0,0.99,0.97),0.18); float add=0.0;'+
      ' for(int k=0;k<1;k++){ vec3 L=spots[k];'+
      '  if(kind<0.5){ float dy=L.y-wP.y; float w=dy*0.9+1.6; float pool=smoothstep(w,0.0,abs(wP.x-L.x))*smoothstep(0.0,1.5,dy)*exp(-dy*0.3); add+=pool*0.26; float vx=abs(wP.x-L.x); c*=1.0-0.13*smoothstep(1.6,5.0,vx)-0.10*exp(-max(wP.y,0.0)*5.0); }'+
      '  else if(kind<1.5){ vec3 v=normalize(cameraPosition-wP); vec3 l=normalize(L-wP); vec3 h=normalize(v+l); add+=pow(max(h.y,0.0),60.0)*0.10; float d=length(wP.xz-L.xz); add+=exp(-d*d*0.5)*0.05; } }'+
      ' gl_FragColor=vec4((c*(1.0+add*0.6)+vec3(1.0,0.97,0.92)*add*0.35)*lightC,1.0); }',
    side:THREE.DoubleSide
  });
}

/* ---------- orbit with a damped spring ---------- */
const orb={az:0,pol:0,azG:0,polG:0,azR:0,polR:0,vAz:{v:0},vPol:{v:0},drag:false,active:false,sAz:0,sPol:0,lx:0,ly:0,lt:0,id:null};
function smoothDamp(cur,to,vel,st,dt){ st=Math.max(1e-4,st); const o=2/st, x=o*dt, e=1/(1+x+.48*x*x+.235*x*x*x), ch=cur-to, tmp=(vel.v+o*ch)*dt;
  vel.v=(vel.v-o*tmp)*e; let out=to+(ch+tmp)*e; if((to-cur>0)===(out>to)){ out=to; vel.v=0; } return out; }
const orbLim=()=>[controls.minAzimuthAngle,controls.maxAzimuthAngle,controls.minPolarAngle,controls.maxPolarAngle];

const rubber=(x,lo,hi,m=.14)=>{ if(x<lo){ const d=lo-x; return lo-m*(1-1/(d/m+1)); } if(x>hi){ const d=x-hi; return hi+m*(1-1/(d/m+1)); } return x; };
function orbSync(){ const sp=new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target)); orb.az=orb.azG=orb.azR=sp.theta; orb.pol=orb.polG=orb.polR=sp.phi; orb.vAz.v=orb.vPol.v=0; }
function bindOrbit(){
  const el=renderer.domElement, pts=new Map(); let d0=0, r0=0;
  const gapOf=()=>{ const [a,b]=[...pts.values()]; return Math.hypot(a.x-b.x,a.y-b.y); };
  el.addEventListener('pointerdown',e=>{ if(e.pointerType!=='touch') return; pts.set(e.pointerId,{x:e.clientX,y:e.clientY}); if(pts.size===2){ ui.pinch=true; d0=gapOf(); r0=camera.position.distanceTo(controls.target); orb.drag=false; orb.sAz=orb.sPol=0; fitting=false; } });
  el.addEventListener('pointermove',e=>{ if(!pts.has(e.pointerId)) return; pts.set(e.pointerId,{x:e.clientX,y:e.clientY}); if(pts.size===2&&d0>0) zoomGoal=clamp(r0*d0/Math.max(20,gapOf()),controls.minDistance,controls.maxDistance); });
  ['pointerup','pointercancel'].forEach(t=>el.addEventListener(t,e=>{ pts.delete(e.pointerId); if(!pts.size&&ui.pinch) setTimeout(()=>ui.pinch=false,60); }));
  el.addEventListener('pointerdown',e=>{ if(e.button!==0||orb.id!==null) return; orb.id=e.pointerId; el.setPointerCapture(e.pointerId);
    fitting=false; if(!orb.active) orbSync(); orb.drag=orb.active=true; orb.lx=e.clientX; orb.ly=e.clientY; orb.lt=performance.now(); orb.sAz=orb.sPol=0; el.classList.add('grabbing'); });
  el.addEventListener('pointermove',e=>{ if(!orb.drag||e.pointerId!==orb.id) return;
    const h=el.clientHeight||600, k=2*Math.PI/h*.55, dx=e.clientX-orb.lx, dy=e.clientY-orb.ly, now=performance.now(), dt=Math.max(1,now-orb.lt)/1000;
    orb.lx=e.clientX; orb.ly=e.clientY; orb.lt=now;
    const [a0,a1,p0,p1]=orbLim(); orb.azR-=dx*k; orb.polR-=dy*k;

    orb.azR=clamp(orb.azR,a0,a1); orb.polR=clamp(orb.polR,p0,p1); orb.azG=orb.azR; orb.polG=orb.polR;

    const f=1-Math.exp(-dt/.05); orb.sAz+=(-dx*k/dt-orb.sAz)*f; orb.sPol+=(-dy*k/dt-orb.sPol)*f; });
  const up=e=>{ if(e.pointerId!==orb.id) return; orb.id=null; if(!orb.drag) return; orb.drag=false; el.classList.remove('grabbing');
    const idle=performance.now()-orb.lt>90, [a0,a1,p0,p1]=orbLim(), throwT=.16;
    orb.azG=clamp(orb.azG+(idle?0:orb.sAz*throwT),a0,a1); orb.polG=clamp(orb.polG+(idle?0:orb.sPol*throwT),p0,p1); orb.azR=orb.azG; orb.polR=orb.polG; };
  el.addEventListener('pointerup',up); el.addEventListener('pointercancel',up);
}
function orbStep(dt){
  if(!orb.active) return false;
  const st=orb.drag?.04:.18;
  orb.az=smoothDamp(orb.az,orb.azG,orb.vAz,st,dt); orb.pol=smoothDamp(orb.pol,orb.polG,orb.vPol,st,dt);
  const r=camera.position.distanceTo(controls.target);
  camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(new THREE.Spherical(r,orb.pol,orb.az))); camera.lookAt(controls.target);
  if(!orb.drag && Math.abs(orb.az-orb.azG)<1e-4 && Math.abs(orb.pol-orb.polG)<1e-4 && Math.abs(orb.vAz.v)+Math.abs(orb.vPol.v)<1e-3) orb.active=false;
  return true;
}

function camCeil(){ if(S.type==='vrij') return Math.max(S.R,S.H)*U; const cx=clamp(camera.position.x/U+S.W/2,0,S.W); return ceilAt(cx)*U; }
function clampCamY(){
  const t=controls.target, off=camera.position.clone().sub(t), r=off.length(); if(r<1e-6) return;
  const yMax=camCeil()-.06, yMin=.08, y=camera.position.y; if(y<=yMax&&y>=yMin) return;
  const sp=new THREE.Spherical().setFromVector3(off), yy=clamp(y,yMin,yMax);
  sp.phi=Math.acos(clamp((yy-t.y)/r,-1,1)); camera.position.copy(t).add(new THREE.Vector3().setFromSpherical(sp)); camera.lookAt(t);
  if(orb.active){ orb.pol=sp.phi; orb.vPol.v=0; if(y>yMax){ orb.polG=Math.max(orb.polG,sp.phi); orb.polR=Math.max(orb.polR,sp.phi); } else { orb.polG=Math.min(orb.polG,sp.phi); orb.polR=Math.min(orb.polR,sp.phi); } }
}
let lastT=performance.now();
function loop(){
  if(gone.signal.aborted||!running) return;
  requestAnimationFrame(loop);
  const now=performance.now(), dt=Math.min(.05,(now-lastT)/1000); lastT=now;
  { let ch=false; S.cols.forEach((c,i)=>{ const g=S.sel===i||ui.flash===i?1:0; let t=ui.t[i]||0; if(Math.abs(t-g)>.001){ t+=(g-t)*(1-Math.exp(-dt*7.5)); if(Math.abs(t-g)<.002) t=g; ui.t[i]=t; ch=true; } }); if(ch) applyDoors(); }
  if(fitting&&camGoal.pos){ orb.active=false; zoomGoal=null; const kf=1-Math.exp(-dt*4.4); camera.position.lerp(camGoal.pos,kf); controls.target.lerp(camGoal.target,kf); if(camera.position.distanceTo(camGoal.pos)<.003) fitting=false; }
  if(zoomGoal!==null){ const off=camera.position.clone().sub(controls.target), d=off.length(), nd=d+(zoomGoal-d)*(1-Math.exp(-dt*7.8));
    camera.position.copy(controls.target).add(off.multiplyScalar(nd/d)); if(Math.abs(zoomGoal-nd)<.002) zoomGoal=null; }
  if(hiFills.length){ const k=.78+.22*Math.sin(performance.now()/420); hiFills.forEach(m=>m.opacity=m.userData.base*k); }
  if(!orbStep(dt)) controls.update(); clampCamY(); shiftView(dt); renderer.render(scene,camera); updateLabels();
}
function bindPick(){
  const el=renderer.domElement, ray=new THREE.Raycaster(), v=new THREE.Vector2(); let down=null;

  const plane=new THREE.Plane(new THREE.Vector3(0,0,1),0), pt=new THREE.Vector3();
  const pick=e=>{ const r=el.getBoundingClientRect(); v.set(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1); ray.setFromCamera(v,camera);
    plane.constant=-S.D*U; if(!ray.ray.intersectPlane(plane,pt)) return null;
    const x=pt.x/U+S.W/2, y=pt.y/U; if(y<-2) return null;
    const sp=colSpans(); for(let i=0;i<sp.length;i++){ const s=sp[i]; if(x>=s.x0&&x<=s.x1&&y<=innerTopMin(s.x0,s.x1)+T+2) return i; }
    if(S.step===1&&S.sel<0&&addSizes().length){ const gw=addPreviewW(ui.pop==='add'&&ui.size||addSizes()[0]); if(gw<=free()+.5){ const g=slotSpan(gw); if(x>=g.x0&&x<=g.x1&&y<=innerTopMin(g.x0,g.x1)+T) return 'ghost'; } }
    return null; };
  el.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY};});
  el.addEventListener('pointerup',e=>{
    if(!down||ui.pinch) return; const moved=Math.hypot(e.clientX-down.x,e.clientY-down.y)>6; down=null; if(moved) return;
    const hit=pick(e);
    if(hit===null){ closePop(); return; }
    if(hit==='ghost'){ if(ui.pop!=='add') openAdd(); return; }
    if(S.sel===hit) closePop(); else openEdit(hit);
  });
  let last=0;
  el.addEventListener('pointermove',e=>{ if(e.buttons) return; const now=performance.now(); if(now-last<60) return; last=now;
    const hit=pick(e); el.style.cursor=hit!==null?'pointer':'grab';
    const hc=typeof hit==='number'?hit:-1; if(hc!==hoverCol){ hoverCol=hc; clearGroup(hoverG); if(hc>=0&&hc!==S.sel){ const sp=colSpans()[hc]; if(sp){ glow(hoverG,sp,.22); frame(hoverG,sp,BRAND.scene.ghost,.9,false); } } } });
  el.addEventListener('pointerleave',()=>{ hoverCol=-1; clearGroup(hoverG); });
}

/* ---------- controls in the viewer ---------- */
const ui={pop:null, size:null, room:false, sheet:false, flash:-1, t:[]};
const PLUS='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg>';
const CROSS='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg>';
function lim(f){
  const L=CONFIG.limits;
  switch(f){
    case 'W': return L.W; case 'D': return L.D; case 'H': return S.type==='vrij'?L.Hfree:L.H;
    case 'flat': { const n=slopeL()&&slopeR()?2:1; return [Math.max(20,S.W-n*L.slopeW[1]),S.W-n*L.slopeW[0]]; }
    case 'kneeL': case 'kneeR': return [L.knee[0],Math.min(L.knee[1],S.H-20)];
    case 'slopeWL': return [L.slopeW[0],Math.min(L.slopeW[1],S.W-(slopeR()?S.slopeWR:0)-20)];
    case 'slopeWR': return [L.slopeW[0],Math.min(L.slopeW[1],S.W-(slopeL()?S.slopeWL:0)-20)];
  }
}

const DC={};
function dimCtl(f,name,x,y,z,cls=''){
  let d=DC[f];
  if(!d){
    const el=document.createElement('div'); el.id='n-'+f;
    el.innerHTML=`<button type="button" data-act="dec" data-f="${f}">${ICO.minus}</button><div class="mid"><label for="f-${f}"></label><div class="val"><input id="f-${f}" data-f="${f}" type="number" inputmode="numeric"><i>cm</i></div></div><button type="button" data-act="inc" data-f="${f}">${ICO.plus}</button><p class="help limitmsg" id="h-${f}" role="status" aria-live="polite" hidden></p>`;
    $('#ui').appendChild(el); d=DC[f]={el,v:new THREE.Vector3(),inp:el.querySelector('input'),lab:el.querySelector('label'),b:el.querySelectorAll('button')};
  }
  d.cls=cls; d.el.className='dim dc glass '+cls.split(' ')[0]+(hiF===f?' hi':''); d.v.set(wx(x),y*U,z*U); d.live=true;
  d.lab.textContent=name; d.b[0].setAttribute('aria-label',TX.smaller(name)); d.b[1].setAttribute('aria-label',TX.larger(name));
  const [a,b]=lim(f); d.inp.min=a; d.inp.max=b; if(root.activeElement!==d.inp) d.inp.value=S[f];
}
const place=(el,x,y)=>{ el.style.translate=`${x.toFixed(1)}px ${y.toFixed(1)}px`;   };
function shiftView(dt){
  const c=renderer.domElement, w=c.clientWidth, h=c.clientHeight, p=ui.pop?$('#selPop'):ui.room?$('#roomPop'):null;
  const goal=w<=860&&p&&!p.hidden?Math.max(0,h*.47-(66+h-p.offsetHeight)/2):0; if(Math.abs((ui.vo||0)-goal)<.3){ if(ui.vo===goal) return; ui.vo=goal; } else ui.vo=(ui.vo||0)+(goal-(ui.vo||0))*(1-Math.exp(-dt*9));
  if(ui.vo) camera.setViewOffset(w,h,0,ui.vo,w,h); else camera.clearViewOffset();
}
function updateUI(){
  const c=renderer.domElement, w=c.clientWidth, h=c.clientHeight, small=w<=860;
  const pr=v=>{ const p=v.clone().project(camera); return [(p.x+1)/2*w,(1-p.y)/2*h,p.z]; };
  Object.values(DC).forEach(d=>{ d.el.hidden=!d.live||ui.sheet||(small&&!!(ui.pop||ui.room)); if(d.el.hidden) return; const [x,y]=pr(d.v), ew=d.el.offsetWidth, eh=d.el.offsetHeight;
    let l=x-ew/2, t=y-eh/2; if(d.cls.includes('left')) l=x-ew-14; if(d.cls.includes('right')) l=x+14;
    d.x=clamp(l,8,w-ew-8); d.y=clamp(t,small?66:90,h-eh-(small?116:146)); d.w=ew; d.h=eh; });
  { const L=Object.entries(DC).filter(([,d])=>!d.el.hidden), D=DC.D; if(D&&!D.el.hidden) for(let k=0;k<4;k++){ const o=L.find(([f,q])=>f!=='D'&&D.x<q.x+q.w+6&&q.x<D.x+D.w+6&&D.y<q.y+q.h+6&&q.y<D.y+D.h+6); if(!o) break; D.y=o[1].y+o[1].h+8; }
    L.forEach(([,d])=>place(d.el,d.x,d.y)); }
  const add=$('#addBtn'), slot=ui.pop!=='add'&&!ui.sheet&&S.sel<0&&nextSlot(1);
  add.hidden=!slot; if(slot){ const [x,y]=pr(new THREE.Vector3(wx((slot.x0+slot.x1)/2),(PL+innerTopMin(slot.x0,slot.x1))/2*U,S.D*U)), r=add.offsetWidth/2+8; let ax=x;
    Object.values(DC).forEach(d=>{ if(d.el.hidden||y+r<d.y||y-r>d.y+d.h) return; if(ax+r>d.x&&ax-r<d.x+d.w) ax=d.x+d.w/2<w/2?d.x+d.w+r:d.x-r; }); place(add,ax,y); }
  const pop=$('#selPop'), s=ui.pop==='edit'?colSpans()[S.sel]:ui.pop==='add'?nextSlot(ui.size||1):null;
  if(s&&!pop.hidden&&!small){

    const ym=(PL+innerTopMin(s.x0,s.x1))/2*U, z=(S.D+2)*U, [xl,yc]=pr(new THREE.Vector3(wx(s.x0),ym,z)), [xr]=pr(new THREE.Vector3(wx(s.x1),ym,z)), pw=pop.offsetWidth, ph=pop.offsetHeight, g=20;
    const l=w-xr-g-12>=pw?xr+g:xl-g-12>=pw?xl-g-pw:(w-xr>xl?w-pw-12:12);
    pop.style.left=l+'px'; pop.style.top=clamp(yc-ph/2,90,Math.max(90,h-ph-(h-ph>240?150:16)))+'px';
  }
}
function nextSlot(sz){ const list=addSizes(); if(!list.length) return null; if(!list.includes(sz)) sz=list[0]; return slotSpan(addPreviewW(sz)); }

function renderSwatches(){
  const d=$('#dock');
  if(!d.children.length) d.innerHTML=CONFIG.palette.map(id=>`<button class="sw" type="button" role="radio" data-act="color" data-v="${id}"><i style="background-image:url(${swatchURL(COL[id])})">${TICK}</i><span>${COL[id].name}</span></button>`).join('');
  d.querySelectorAll('.sw').forEach(b=>b.setAttribute('aria-checked',(wanted||S.out)===b.dataset.v)); d.hidden=ui.sheet;
}

const seg=(act,opts,val,label)=>`<div class="seg" role="radiogroup" aria-label="${label}">${opts.map(([v,t,dis])=>`<button role="radio" data-act="${act}" data-v="${v}" aria-checked="${String(v)===String(val)}" ${dis?'disabled':''}>${t}</button>`).join('')}</div>`;
const popHead=(t,sub,back,extra='')=>`<div class="ph">${back?`<button class="ic" data-act="addback" aria-label="${TX.back}">${ICO.left}</button>`:''}<h2>${t}${sub?`<small>${sub}</small>`:''}</h2>${extra}<button class="ic" data-act="closepop" aria-label="${TX.close}">${CROSS}</button></div>`;
const ints=(list,sz,doors,act,cur)=>`<div class="spl">${list.map(it=>`<button class="spi" data-act="${act}" data-v="${it.id}" aria-pressed="${it.id===cur}">${thumb(it.id,sz,doors)}<span>${it.name}</span></button>`).join('')}</div>${list.length>9?`<button class="more" data-act="more"><span></span>${CHEV}</button>`:''}`;

function syncMore(){ const l=$('#selPop .spl'), m=$('#selPop .more'); if(!l||!m) return; const b=l.scrollTop+l.clientHeight, left=[...l.children].filter(c=>c.offsetTop-l.offsetTop+c.offsetHeight*.5>b).length;
  m.classList.toggle('up',!left); m.firstElementChild.textContent=left?TX.more(left):TX.toTop; }
$('#selPop').addEventListener('scroll',syncMore,true);
function renderPop(){
  const p=$('#selPop'), l0=$('#selPop .spl'), st=l0?l0.scrollTop:0, key=ui.pop+'|'+ui.size+'|'+(ui.pop==='edit'?S.sel:'');
  if(ui.pop==='edit'&&!S.cols[S.sel]) ui.pop=null;
  if(ui.pop==='add'&&!addSizes().length) ui.pop=null;
  if(!ui.pop){ p.hidden=true; p.dataset.key=''; return; }
  if(ui.pop==='add'&&!ui.size){
    const ok=addSizes(), u=unitFor(), why=addBlockedBySlope();
    p.innerHTML=popHead(TX.addModule)+`<div class="big">${[1,2].map(sz=>`<button data-act="addsize" data-v="${sz}" ${ok.includes(sz)||(sz===2&&why)?'':'disabled'}>${thumb('',sz,true)}<b>${sizeName(sz)}</b><span>${sz===2?TX.twoDoors:TX.oneDoor}, ${Math.round(sz*u)} cm</span></button>`).join('')}</div>
      ${!ok.includes(2)&&!why?`<p class="note">${TX.noRoomForDouble}</p>`:''}
      ${!S.cols.length?`<button class="txt" data-act="propose">${TX.propose}</button>`:''}`;
  } else if(ui.pop==='add'){
    const sz=ui.size, w=addPreviewW(sz), s=slotSpan(w), hit=sz===2&&dblHitsSlope(s.x0,s.x1); if(hit) S.addFront='open';
    p.innerHTML=popHead(sizeName(sz),TX.pickInterior(Math.round(w)),true)+seg('addfront',[['deuren',TX.withDoors,hit],['open',TX.open]],S.addFront,TX.front)
      +(hit?`<p class="note" style="margin:0 2px 12px">${SLOPE_DBL}</p>`:'')+ints(INTERIORS.filter(allowedInt).filter(it=>fits(it.id,w,s)),sz,S.addFront==='deuren','add',null);
  } else {
    const i=S.sel, c=S.cols[i], s=colSpans()[i], zs=editSizes(i), flip=c.front==='deuren'&&c.size!==2, forced=flip&&doorForced(s);
    const ic=(act,icon,label,dis,x='')=>`<button class="ic" data-act="${act}" ${x} ${dis?'disabled':''} aria-label="${label}" title="${label}">${icon}</button>`;
    p.innerHTML=popHead(`${TX.module} ${i+1}`,TX.wide(Math.round(c.w)),false,(flip?ic('flip',TI.flip,forced?TX.flipForced:TX.flip,forced):'')+ic('del',TI.del,TX.remove))
      +`<div class="two">${seg('setsize',[[1,TX.singleShort,!zs.includes(1)],[2,TX.doubleShort,!zs.includes(2)]],c.size,TX.module)}${seg('front',[['deuren',c.size===2?TX.doors:TX.door],['open',TX.open]],c.front,TX.front)}</div>`
      +ints(INTERIORS.filter(allowedInt).filter(it=>fits(it.id,c.w,s)),c.size,c.front==='deuren','setint',c.interior)
      +`<button class="btn pri done" data-act="closepop">${TX.done}</button>`;
  }
  const same=p.dataset.key===key; if(!same) { p.style.animation='none'; void p.offsetWidth; p.style.animation=''; }
  p.dataset.key=key; p.hidden=false;
  const l=$('#selPop .spl'); if(l){ const on=l.querySelector('[aria-pressed="true"]'); l.scrollTop=same?st:on&&on.offsetTop-l.offsetTop+on.offsetHeight>l.clientHeight?on.offsetTop-l.offsetTop:0; syncMore(); }
}
function renderRoom(){
  const types=Object.entries(TX.types), p=$('#roomPop'), sl=allowedSlopes(), slN=TX.slopes;
  $('#roomBtn').innerHTML=typeIcon(S.type)+`<span>${types.find(t=>t[0]===S.type)[1]}</span>`; $('#roomBtn').setAttribute('aria-expanded',ui.room);
  p.hidden=!ui.room; if(!ui.room) return;
  p.innerHTML=`<div class="ph"><h2>${TX.roomTitle}</h2><button class="ic" data-act="room" aria-label="${TX.close}">${CROSS}</button></div>
    <div class="rt" role="radiogroup" aria-label="${TX.placement}">${types.map(([v,t])=>`<button role="radio" data-act="type" data-v="${v}" aria-checked="${S.type===v}">${typeIcon(v)}<span>${t}</span></button>`).join('')}</div>
    ${S.type==='half'?`<h3>${TX.wallQuestion}</h3>${seg('wall',[['links',TX.left],['rechts',TX.right]],S.wall,TX.wallSide)}`:''}
    ${S.type!=='vrij'?`<h3>${TX.ceiling}</h3><div class="rt c2" role="radiogroup" aria-label="${TX.ceiling}">${sl.map(v=>`<button role="radio" data-act="slope" data-v="${v}" aria-checked="${S.slope===v}">${slopeIcon(v)}<span>${slN[v]}</span></button>`).join('')}</div>`:''}
    ${S.cols.length?`<button class="txt" data-act="clearall">${TX.empty}</button>`:''}`;
}
function renderFoot(){
  const b=$('#priceBar'), n=S.cols.length; b.hidden=ui.sheet; b.classList.toggle('empty',!n);
  b.innerHTML=`<div>${n?`<div class="amt">${eur(vatv(calc().total))}</div><div class="sub">${TX.inclVat}</div>`:`<div class="sub">${TX.priceEmptyText}</div>`}</div><button class="btn pri" data-act="sheet" ${n?'':'disabled'}>${TX.order} ${CHEV}</button>`;
}

const intro=(i,title,lead)=>`<header class="intro"><h1>${title}</h1><p>${lead}</p></header>`;
const fld=(id,label,attr,help='')=>`<div class="fb"><label for="${id}">${label}</label><input id="${id}" ${attr} aria-describedby="${id}-h" required><p id="${id}-h" data-help="${help}">${help}</p></div>`;
function step3(){
  const pr=calc(), det=d=>d;
  const row=(k,d,v,c='')=>`<div class="pr ${c}"><span class="k">${k}<small>${d}</small></span><span class="v">${v}</span></div>`;
  return intro(3,TX.sheetTitle,TX.sheetText)+`
  <section class="acc">
    <button type="button" class="acch" data-act="acc" aria-expanded="false" aria-controls="accBody"><i style="background-image:url(${swatchURL(COL[S.out])})" aria-hidden="true"></i>
      <span class="at"><b>${eur(vatv(pr.total))}</b><small>${TX.inclVat}</small></span><span class="al"><span>${TX.breakdown}</span><em>${CHEV}</em></span></button>
    <div class="accb" id="accBody" inert><div><div class="accl">
      ${pr.lines.map(l=>row(l[0],det(l[1]),l[2]?eur(vatv(l[2])):TX.included,l[2]?'':'free')).join('')}
      ${pr.disc?row(TX.discount,`${pr.pct} %`,'− '+eur(vatv(pr.disc)),'disc'):''}
      ${row(TX.delivery,TX.from(deliveryDate()),TX.free,'free')}
    </div></div></div>
  </section>
  <section class="grp" id="quote">
    ${S.sent?`<div class="ok"><h3>${TX.sentTitle}</h3><p>${TX.sentText}</p><a class="btn pri" href="${contactHref}">${TX.sentCta} ${CHEV}</a></div>`:
    `<form class="form" id="qform" novalidate>
      <div class="f2">${fld('q-first',TX.firstName,'autocomplete="given-name"')}${fld('q-name',TX.lastName,'autocomplete="family-name"')}</div>
      ${fld('q-mail',TX.email,'type="email" autocomplete="email" inputmode="email"',TX.emailHelp)}
      <div class="fb"><label for="f-note">${TX.note}</label><textarea id="f-note" rows="3" placeholder="${TX.notePlaceholder}">${S.note.replace(/</g,'&lt;')}</textarea></div>
      <button class="btn pri wide" type="submit">${TX.order} ${CHEV}</button></form>`}</section>`;
}

function renderPanel(){
  $('#sheet').hidden=!ui.sheet; if(!ui.sheet) return;
  $('#pbody').innerHTML=step3();
  const qf=$('#qform'); if(qf) qf.addEventListener('submit',onQuote);
  const nt=$('#f-note'); if(nt) nt.addEventListener('input',e=>{S.note=e.target.value;});
}
function syncTools(){ $('#viewer').classList.toggle('dark',darkWood()); const BD=BRAND.scene.backdrop; $('#viewer').style.backgroundColor=BD&&S.env==='foto'?BD.fill:BRAND.scene.studioBg; }
let toastTimer;
function toast(msg){ const t=$('#toast'); t.innerHTML=`<i aria-hidden="true"></i><span>${msg}</span>`; t.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove('show'),4800); }
function refresh(){
  relayout(); if(ui.pop!=='edit') S.sel=-1;
  renderPop(); renderRoom(); renderFoot(); renderSwatches(); { const l=$('#addBtn span'); if(l) l.hidden=S.cols.length>0; } renderPanel(); syncTools();
  if(has3D){ buildRoom(); clearGroup(hoverG); hoverCol=-1; buildCabinet(); }
}
function openAdd(){ if(!addSizes().length) return; S.sel=-1; ui.room=false; ui.pop='add'; ui.size=null; refresh(); }
function openEdit(i){ ui.room=false; ui.pop='edit'; S.sel=i; refresh(); }
function closePop(){ if(!ui.pop&&!ui.room) return; ui.pop=null; ui.room=false; S.sel=-1; refresh(); }

let flashT; function flash(i){ ui.flash=i; clearTimeout(flashT); flashT=setTimeout(()=>ui.flash=-1,2200); }
root.addEventListener('keydown',e=>{ if(e.key!=='Escape') return; if(ui.sheet){ ui.sheet=false; refresh(); } else closePop(); });

let hold=null, held=false;
root.addEventListener('pointerdown',e=>{ const b=e.target.closest&&e.target.closest('.dc button'); held=false; if(!b) return;
  let n=0; const tick=()=>{ held=true; n++; stepField(b.dataset.f,(b.dataset.act==='inc'?1:-1)*(n>24?5:n>8?2:1)); hold=setTimeout(tick,85); }; clearTimeout(hold); hold=setTimeout(tick,420); });
['pointerup','pointercancel','blur'].forEach(t=>window.addEventListener(t,()=>clearTimeout(hold),{signal:gone.signal}));
function stepField(f,d){ const [lo,hi]=lim(f); let nv=S[f]+d; if(nv>hi){ nv=hi; limitMsg(f,'max'); clearTimeout(hold); } else if(nv<lo){ nv=lo; limitMsg(f,'min'); clearTimeout(hold); } $('#f-'+f).value=nv; setField(f,nv,true); }

function sanitize(){
  ['kneeL','kneeR','slopeWL','slopeWR'].forEach(f=>{ const [a,b]=lim(f); const v=clamp(S[f],a,b); if(v!==S[f]){ S[f]=v; const el=$('#f-'+f); if(el&&root.activeElement!==el) el.value=v; } });
}
function afterRoom(silent){
  if(!allowedSlopes().includes(S.slope)) S.slope='geen';
  sanitize();
  if(!layoutValid()){ while(S.cols.length&&!layoutValid()) S.cols.pop(); S.sel=-1; if(!silent) toast(TX.shrunk); }
  relayout();
  { const m=fixLayout(); if(m.length&&!silent) toast(m[0]); }
  if(has3D) fitCamera(false);
}

const limitTimers={};
function limitMsg(f,kind){
  const [a,b]=lim(f), box=$('#n-'+f), h=$('#h-'+f); if(!h||!box) return;
  h.innerHTML=`${ICO.info}<span>${kind==='min'?TX.min(a):TX.max(b)}</span>`; h.hidden=false;
  box.classList.remove('limit'); void box.offsetWidth; box.classList.add('limit');
  clearTimeout(limitTimers[f]); limitTimers[f]=setTimeout(()=>{ h.hidden=true; box.classList.remove('limit'); },2600);
}
function setField(f,raw,final){
  const [a,b]=lim(f), el=$('#f-'+f); let v=Math.round(Number(raw));
  if(raw===''||!Number.isFinite(v)){ if(final&&el) el.value=S[f]; return; }
  if(v>b){ limitMsg(f,'max'); if(!final) return; v=b; }
  else if(v<a){ if(!final) return; limitMsg(f,'min'); v=a; }
  if(final&&el&&+el.value!==v) el.value=v;
  if(S[f]===v) return; S[f]=v;

  if(f==='H'&&S.type==='vrij') S.R=clamp(Math.max(270,v+20),...CONFIG.limits.R);
  afterRoom();
  renderFoot(); renderPop(); if(has3D){ buildRoom(); buildCabinet(); }
}
let numTimer;

const dimOf=el=>{ const d=el&&el.closest&&el.closest('.dim'); const i=d&&d.querySelector('input[data-f]'); return i?i.dataset.f:null; };
let hiBlur;
const actF=()=>root.activeElement&&root.activeElement.tagName==='INPUT'?dimOf(root.activeElement):null;
root.addEventListener('focusin',e=>{ const f=e.target.tagName==='INPUT'&&dimOf(e.target); if(f){ clearTimeout(hiBlur); setHi(f); } });
root.addEventListener('focusout',e=>{ if(!dimOf(e.target)) return; clearTimeout(hiBlur);
  hiBlur=setTimeout(()=>{ setHi(actF()); },140); });
root.addEventListener('pointerover',e=>{ if(e.pointerType==='touch') return; const f=dimOf(e.target); const cur=actF(); if(cur) return; if(f) setHi(f); else if(!cur && hiF && !e.target.closest('.dims')) setHi(null); });
root.addEventListener('pointerout',e=>{ if(e.pointerType==='touch') return; const f=dimOf(e.target); if(!f) return; const to=dimOf(e.relatedTarget); if(to) return; if(actF()) return; setHi(null); });
root.addEventListener('input',e=>{ const f=e.target.dataset&&e.target.dataset.f; if(!f||e.target.tagName!=='INPUT') return; clearTimeout(numTimer); const val=e.target.value; numTimer=setTimeout(()=>setField(f,val,false),260); });
root.addEventListener('change',e=>{ const f=e.target.dataset&&e.target.dataset.f; if(!f||e.target.tagName!=='INPUT') return; clearTimeout(numTimer); setField(f,e.target.value,true); });
root.addEventListener('keydown',e=>{ const f=e.target.dataset&&e.target.dataset.f; if(f&&e.key==='Enter'){ e.target.blur(); } });

root.addEventListener('click',e=>{
  const el=e.target.closest('[data-act]'); if(!el||el.disabled) return;
  const a=el.dataset.act, v=el.dataset.v;
  const custom=()=>{ S.custom=true; };
  switch(a){
    case 'openadd': openAdd(); break;
    case 'more': { const l=$('#selPop .spl'); l.scrollTo({top:el.classList.contains('up')?0:l.scrollTop+l.clientHeight+8,behavior:'smooth'}); break; }
    case 'addback': ui.size=null; refresh(); break;
    case 'closepop': closePop(); break;
    case 'room': ui.room=!ui.room; ui.pop=null; refresh(); break;
    case 'sheet': ui.sheet=!ui.sheet; ui.pop=null; ui.room=false; refresh(); break;
    case 'color': pickColor(v); break;
    case 'flip': { const c=S.cols[S.sel], s2=colSpans()[S.sel]; c.hinge=doorSide(c,s2)==='L'?'R':'L'; custom(); refresh(); break; }
    case 'kind': if(CONFIG.kinds.find(k=>k.id===v&&!k.soon)){ S.kind=v; S.cols=[]; S.sel=-1; S.addLow=false; if(v==='toestel'&&S.D<60) S.D=60; refresh(); } break;
    case 'tvar': if(CONFIG.toestelTypes.find(k=>k.id===v&&!k.soon)){ S.tvar=v; S.cols.forEach(c=>c.low=false); S.addLow=false; refresh(); } break;
    case 'type': S.type=v; afterRoom(true); refresh(); break;
    case 'wall': S.wall=v; afterRoom(true); refresh(); break;
    case 'slope': S.slope=v; afterRoom(true); refresh(); break;
    case 'inc': case 'dec': if(held){ held=false; break; } stepField(el.dataset.f,a==='inc'?1:-1); break;
    case 'propose': propose(); ui.pop=null; toast(TX.proposed); refresh(); break;
    case 'clear': S.cols=[]; S.sel=-1; S.custom=true; refresh(); break;
    case 'addsize': S.addSize=ui.size=+v; refresh(); break;
    case 'addlow': S.addLow=v==='1'; refresh(); break;
    case 'setlow': { const c=S.cols[S.sel]; c.low=v==='1'; custom(); const m=fixLayout(); if(m.length) toast(m[0]); refresh(); break; }
    case 'addfront': S.addFront=v; refresh(); break;
    case 'add': { const col={size:ui.size||S.addSize,w:0,interior:v,low:combi()&&S.addLow,front:S.addFront}; if(anchorRight()) S.cols.unshift(col); else S.cols.push(col); custom(); ui.pop=null; ui.size=null; flash(anchorRight()?0:S.cols.length-1); relayout(); { const m=fixLayout(); if(m.length) toast(m[0]); } refresh(); break; }
    case 'setint': S.cols[S.sel].interior=v; custom(); refresh(); break;
    case 'front': { S.cols[S.sel].front=v; custom(); const m=fixLayout(); if(m.length) toast(m[0]); } refresh(); break;
    case 'setsize': { S.cols[S.sel].size=+v; custom(); relayout(); const m=fixLayout(); if(m.length) toast(m[0]); refresh(); break; }
    case 'clearall': S.cols=[]; ui.room=false; S.sel=-1; custom(); relayout(); refresh(); toast(TX.emptied); break;
    case 'del': S.cols.splice(S.sel,1); S.sel=-1; ui.pop=null; custom(); relayout(); { const m=fixLayout(); if(m.length) toast(m[0]); } refresh(); break;
    case 'out': S.out=v; refresh(); break;
    case 'inn': S.inn=v; refresh(); break;
    case 'handle': S.handle=v; refresh(); break;
    case 'metal': S.metal=v; refresh(); break;
    case 'back': S.back=v==='1'; refresh(); break;
    case 'paslat': S.paslat=v; refresh(); break;
    case 'vat': S.vat=v==='1'; renderPanel(true); break;
    case 'acc': { const o=el.getAttribute('aria-expanded')!=='true'; el.setAttribute('aria-expanded',o); $('#accBody').inert=!o; break; }
    case 'toquote': { const q=$('#quote'); if(q) q.scrollIntoView({behavior:'smooth',block:'start'}); const n=$('#q-name'); if(n) setTimeout(()=>n.focus(),350); break; }
  }
});
/* ---------- order form (demo: nothing is sent) ---------- */
function onQuote(e){
  e.preventDefault();
  const val=id=>$('#'+id).value.trim(), bad=[];
  [['q-first',v=>v,TX.needFirstName],['q-name',v=>v,TX.needLastName],['q-mail',v=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v),TX.needEmail]].forEach(([id,ok,msg])=>{
    const i=$('#'+id), h=$('#'+id+'-h'), good=!!ok(val(id)); i.closest('.fb').classList.toggle('err',!good); i.setAttribute('aria-invalid',!good); h.textContent=good?h.dataset.help:msg; if(!good) bad.push(i); });
  if(bad.length){ bad[0].focus(); return; }
  S.sent=true; renderPanel(true);
}

if(!COL[S.out]) S.out=CONFIG.palette[0]; if(!COL[S.inn]) S.inn=S.out;
if(!allowedSlopes().includes(S.slope)) S.slope='geen';
if(!layoutValid()) S.cols=[];
if(S.cols.length){ relayout(); fixLayout(); }
try{ init3D(); }catch(err){ const d=document.createElement('div'); d.className='nogl'; d.textContent=TX.noWebgl; $('#viewer').appendChild(d); $('#loading').hidden=true; }
$('#addBtn').innerHTML=PLUS+`<span>${TX.addFirst}</span>`;
refresh();
if(has3D){ fitCamera(true); try{ renderer.compile(scene,camera); }catch(e){} }

/* Fetch the other wood photos right after the first and hand them to the graphics
   card while the browser is idle, so a change of colour is instant. */
const idle=window.requestIdleCallback||(cb=>setTimeout(cb,60));
if(has3D) (async()=>{
  await woodPhoto(S.out).done;
  for(const id of CONFIG.palette){
    const p=woodPhoto(id); await p.done; if(gone.signal.aborted) return;
    if(p.ok) await new Promise(res=>idle(()=>{ if(!gone.signal.aborted) renderer.initTexture(outMat(id).map); res(); },{timeout:800}));
  }
})();

return {
  run(on){ if(on===running) return; running=on; if(on&&has3D){ lastT=performance.now(); loop(); } },
  destroy(){ gone.abort(); clearTimeout(hold); if(renderer){ renderer.dispose(); renderer.forceContextLoss(); } root.innerHTML=''; }
};
}
