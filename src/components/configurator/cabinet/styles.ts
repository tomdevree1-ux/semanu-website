// Styles of the cabinet configurator. They live in its shadow root, so they
// never touch the rest of the site.
export const CABINET_CSS = `.root{
  --navy:#16233D; --navy-2:#0E1830; --mint:#93E6BE; --mint-deep:#0A7359;
  --ivory:#FBFAF7; --linen:#F5F2EC; --stone:#F1EEE7; --stone-2:#E8E3D9; --clay:#CBC4B7; --frame:#E8E2D7;
  --bg:var(--linen);
  --surface:var(--ivory);
  --surface-elevated:#FFFFFF;
  --surface-sunken:var(--stone);
  --surface-hover:#F5F2EC;
  --text-primary:var(--navy);
  --text-secondary:rgba(22,35,61,.72);
  --text-tertiary:rgba(22,35,61,.60);
  --border-subtle:rgba(22,35,61,.10);
  --border:rgba(22,35,61,.18);
  --border-strong:var(--navy);
  --accent:var(--mint);
  --accent-text:var(--mint-deep);
  --danger:#B4302A;
  --btn-bg:var(--navy); --btn-text:#FFFFFF; --btn-hover:var(--navy-2);
  --focus:var(--mint-deep);
  --notice:#2A5BD7;
  --scene:#FFFFFF;
  --glass:rgba(251,250,247,.78);
  --f-sans:var(--font-instrument), system-ui, -apple-system, "Segoe UI", sans-serif;
  --fs-display:38px; --fs-title:21px; --fs-body:15px; --fs-small:13.5px; --fs-micro:12.5px;
  --s-1:4px; --s-2:8px; --s-3:12px; --s-4:16px; --s-5:22px; --s-6:30px; --s-7:44px; --s-8:60px; --s-9:80px;
  --r-0:0; --r-1:2px; --r-2:4px; --r-3:10px;
  --sh-1:0 1px 2px rgba(40,32,20,.06);
  --sh-2:0 12px 32px -12px rgba(40,32,20,.22), 0 2px 6px rgba(40,32,20,.05);
  --sh-chip:0 1px 0 rgba(255,255,255,.6) inset, 0 10px 18px -12px rgba(40,30,15,.45), 0 1px 2px rgba(40,30,15,.12);
  --dur:.2s; --ease:cubic-bezier(.2,.7,.2,1);
  --panel-w:clamp(460px,38vw,600px);
}
*{box-sizing:border-box}
.root{margin:0;background:var(--bg);color:var(--text-primary);font:400 var(--fs-body)/1.6 var(--f-sans);-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums}
button,input,textarea{font:inherit;color:inherit;letter-spacing:inherit}
button{cursor:pointer;background:none;border:0;padding:0;text-align:inherit}
:focus-visible{outline:2px solid var(--focus);outline-offset:2px}
h1,h2,h3{margin:0;font-weight:500;text-wrap:balance}
p{margin:0;text-wrap:pretty}
svg{flex-shrink:0}
.app{--gap:12px;--round:40px;height:100%;box-sizing:border-box;padding:var(--gap);background:var(--frame);display:grid;grid-template-rows:minmax(0,1fr);grid-template-columns:minmax(0,1fr) var(--panel-w);gap:var(--gap)}
.viewer{position:relative;min-height:0;background:var(--scene);overflow:hidden;isolation:isolate;border-radius:var(--round) 0 0 var(--round)}
.viewer canvas.grabbing{cursor:grabbing!important}
.viewer canvas{display:block;width:100%;height:100%;touch-action:none;opacity:0;transition:opacity .6s var(--ease)}
.viewer.ready canvas{opacity:1}
.labels{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2}
.lbl{position:absolute;transform:translate(-50%,-50%);font:500 12.5px/1 var(--f-sans);background:rgba(251,250,247,.92);color:var(--navy);padding:6px 8px;border-radius:var(--r-1);white-space:nowrap;box-shadow:var(--sh-1);transition:opacity var(--dur) var(--ease)}
.lbl.col{font-size:12px;padding:4px 6px;background:rgba(251,250,247,.8);box-shadow:none;color:rgba(22,35,61,.7)}
.lbl.sel{background:var(--navy);color:#fff}
.lbl{transition:opacity var(--dur) var(--ease),background-color var(--dur) var(--ease),color var(--dur) var(--ease),box-shadow var(--dur) var(--ease)}
#labels.focus .lbl{opacity:.28}
#labels.focus .lbl.hi{opacity:1;background:var(--mint-deep);color:#fff;box-shadow:0 0 0 5px rgba(147,230,190,.38),0 6px 18px rgba(10,115,89,.22)}
.dim.hi label{color:var(--mint-deep)}
.mod{display:flex;align-items:center;gap:14px;text-align:left;padding:14px 16px;border:1px solid var(--line,#E3E5EA);border-radius:var(--r-2,10px);background:#fff;color:var(--navy);cursor:pointer;transition:border-color var(--dur) var(--ease),box-shadow var(--dur) var(--ease)}
.mod:hover:not(:disabled){border-color:rgba(22,35,61,.35)}
.mod[aria-checked="true"]{border-color:var(--mint-deep);box-shadow:0 0 0 1px var(--mint-deep) inset;background:rgba(147,230,190,.10)}
.mod:disabled{opacity:.4;cursor:not-allowed}
.mod .t{display:block;font-weight:500;font-size:15px}
.mod .d{display:block;font-size:12.5px;color:rgba(22,35,61,.62);margin-top:3px}
.mod svg{flex:none;color:var(--navy)}
.tile.soon{cursor:not-allowed}
.tile.soon .t{color:var(--text-tertiary)}
.switch{position:relative;width:52px;height:30px;border-radius:999px;background:#D5D8DE;transition:background var(--dur) var(--ease);flex:none}
.switch i{position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(22,35,61,.25);transition:transform var(--dur) var(--ease)}
.switch[aria-checked="true"]{background:var(--mint-deep)}
.switch[aria-checked="true"] i{transform:translateX(22px)}
.lbl.ghost{background:var(--navy);color:#fff;font-weight:500;padding:8px 10px}
.toast{position:absolute;left:50%;top:var(--s-6);transform:translate(-50%,-6px);opacity:0;pointer-events:none;transition:opacity var(--dur) var(--ease),transform var(--dur) var(--ease);background:rgba(251,250,247,.96);backdrop-filter:blur(10px);color:var(--navy);padding:var(--s-3) var(--s-4);border-radius:var(--r-2);box-shadow:var(--sh-2);max-width:min(480px,calc(100% - 2*var(--s-5)));display:flex;gap:var(--s-3);align-items:flex-start;font-size:var(--fs-small);z-index:6}
.toast.show{opacity:1;transform:translate(-50%,0)}
.toast i{width:6px;height:6px;border-radius:50%;background:var(--mint-deep);margin-top:8px;flex-shrink:0}
.nogl{position:absolute;inset:0;display:grid;place-items:center;padding:var(--s-7);text-align:center;color:rgba(22,35,61,.7);font-size:var(--fs-small)}
.loading{position:absolute;inset:0;display:flex;flex-direction:column;gap:14px;align-items:center;justify-content:center;color:rgba(22,35,61,.55);font-size:var(--fs-small);transition:opacity .4s}
.loading .spin{width:28px;height:28px;border-radius:50%;border:2px solid rgba(10,115,89,.18);border-top-color:var(--mint-deep,#0A7359);animation:spin .9s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.loading .spin{animation-duration:2.4s}}
.viewer.ready .loading{opacity:0;pointer-events:none}
.panel{display:flex;flex-direction:column;min-height:0;background:var(--surface);overflow:hidden;border-radius:0 var(--round) var(--round) 0}
.pbody{flex:1;overflow:auto;padding:var(--s-7) var(--s-7) var(--s-8);display:flex;flex-direction:column;gap:var(--s-7);scrollbar-width:thin}
.pbody>*{animation:rise .28s var(--ease) both}
@keyframes rise{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.intro{display:flex;flex-direction:column;gap:var(--s-3)}
.intro h1{font:500 var(--fs-display)/1.08 var(--f-sans);letter-spacing:-.035em}
.intro p{color:var(--text-secondary);max-width:40ch}
.grp{display:flex;flex-direction:column;gap:var(--s-4)}
.tick{position:absolute;top:var(--s-2);right:var(--s-2);width:20px;height:20px;border-radius:50%;background:var(--navy);color:#fff;display:grid;place-items:center;opacity:0;transform:scale(.7);transition:opacity var(--dur) var(--ease),transform var(--dur) var(--ease)}
[aria-checked="true"] .tick,[aria-pressed="true"] .tick{opacity:1;transform:none}
.tile{display:flex;flex-direction:column;gap:var(--s-3);text-align:left;min-width:0}
.tile .t{white-space:nowrap;font-size:var(--fs-body);line-height:1.3;color:var(--text-secondary);transition:color var(--dur) var(--ease)}
.tile .d{display:block;font-size:var(--fs-micro);color:var(--text-tertiary);margin-top:2px;line-height:1.4}
.tile[aria-checked="true"] .t{color:var(--text-primary);font-weight:500}
.radio{display:inline-flex;align-items:center;gap:var(--s-3);min-height:44px;font-size:var(--fs-body);color:var(--text-secondary);transition:color var(--dur) var(--ease)}
.radio:hover{color:var(--text-primary)}
.radio i{width:18px;height:18px;border-radius:50%;box-shadow:inset 0 0 0 1px var(--border);position:relative;transition:box-shadow var(--dur) var(--ease)}
.radio i::after{content:"";position:absolute;inset:5px;border-radius:50%;background:var(--text-primary);transform:scale(0);transition:transform var(--dur) var(--ease)}
.radio[aria-checked="true"]{color:var(--text-primary);font-weight:500}
.radio[aria-checked="true"] i{box-shadow:inset 0 0 0 1px var(--border-strong)}
.radio[aria-checked="true"] i::after{transform:scale(1)}
.dims{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--s-6) var(--s-5)}
.dim{display:flex;flex-direction:column;gap:var(--s-1);min-width:0}
.dim label{font-size:var(--fs-small);color:var(--text-secondary)}
.help{font-size:var(--fs-micro);color:var(--text-tertiary);line-height:1.4}
.help.err{color:var(--danger)}
.help.limitmsg{color:var(--notice);font-weight:500;display:flex;align-items:center;gap:6px;animation:fadein .2s var(--ease)}
@keyframes fadein{from{opacity:0;transform:translateY(-3px)}to{opacity:1;transform:none}}
.ints{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--s-5) var(--s-3)}
@container cabinet (max-width:560px){.ints{grid-template-columns:repeat(2,minmax(0,1fr))}}
.int{display:flex;flex-direction:column;gap:var(--s-3);text-align:left;min-width:0}
.int .t{font-size:var(--fs-body);font-weight:500;line-height:1.3}
.int .d{display:block;font-size:var(--fs-micro);color:var(--text-tertiary);line-height:1.4;margin-top:2px}
.int .p{display:block;font-size:var(--fs-micro);color:var(--text-secondary);margin-top:var(--s-1)}
.int .add{position:absolute;left:var(--s-2);bottom:var(--s-2);font-size:11.5px;font-weight:500;color:var(--navy);background:rgba(251,250,247,.9);padding:3px 7px;border-radius:var(--r-1);opacity:0;transform:translateY(3px);transition:opacity var(--dur) var(--ease),transform var(--dur) var(--ease)}
.int:hover .add,.int:focus-visible .add{opacity:1;transform:none}
.why summary{cursor:pointer;list-style:none;display:inline-flex;align-items:center;gap:var(--s-2);font-size:var(--fs-small);color:var(--text-secondary);min-height:36px}
.why summary::-webkit-details-marker{display:none}
.why summary svg{transition:transform var(--dur) var(--ease)}
.why[open] summary svg{transform:rotate(90deg)}
.why ul{margin:var(--s-2) 0 0;padding:0;list-style:none}
.why li{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:var(--s-3);padding:var(--s-2) 0;border-top:1px solid var(--border-subtle);font-size:var(--fs-small)}
.why li span{color:var(--text-tertiary)}
.clearall{flex:none;min-height:36px;padding:0 14px;border:1px solid var(--border);border-radius:8px;background:var(--surface);font-size:var(--fs-small);font-weight:500;color:var(--text-secondary);transition:border-color var(--dur) var(--ease),color var(--dur) var(--ease)}
.clearall:hover{border-color:var(--text-primary);color:var(--text-primary)}
.spec{display:flex;flex-direction:column}
.spec>div{display:flex;justify-content:space-between;align-items:baseline;gap:var(--s-4);padding:var(--s-3) 0;border-bottom:1px solid var(--border-subtle)}
.spec>div:first-child{border-top:1px solid var(--border-subtle)}
.spec .k{font-size:var(--fs-small);color:var(--text-tertiary)}
.spec .v{text-align:right}
.spec .v small{display:block;font-size:var(--fs-micro);color:var(--text-tertiary)}
.spec .disc .v{color:var(--accent-text)}
.form{display:grid;gap:var(--s-5)}
.fld{display:flex;flex-direction:column;gap:var(--s-1)}
.fld label{font-size:var(--fs-small);color:var(--text-secondary)}
.line{width:100%;border:0;border-bottom:1px solid var(--border);background:transparent;padding:var(--s-2) 0;min-height:44px;font-size:var(--fs-body);border-radius:0;transition:border-color var(--dur) var(--ease)}
.line:focus{outline:none;border-color:var(--border-strong)}
.line.err{border-color:var(--danger)}
textarea.line{resize:vertical;min-height:72px;line-height:1.5}
.ok{padding:var(--s-5) 0;border-top:1px solid var(--border-subtle);display:flex;flex-direction:column;gap:var(--s-2)}
.ok h3{font:500 22px/1.2 var(--f-sans);letter-spacing:-.02em}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:var(--s-3);height:52px;padding:0 var(--s-6);border-radius:var(--r-1);font-size:var(--fs-body);font-weight:500;transition:background var(--dur) var(--ease),color var(--dur) var(--ease),opacity var(--dur) var(--ease)}
.btn .chev{transition:transform .18s var(--ease)}
.btn:hover .chev{transform:translateX(3px)}
.btn.pri{background:var(--btn-bg);color:var(--btn-text)}
.btn.pri:hover{background:var(--btn-hover)}
.btn:disabled{opacity:.35;cursor:not-allowed}
.btn.wide{width:100%}
.back{display:inline-flex;align-items:center;gap:var(--s-2);min-height:44px;font-size:var(--fs-small);color:var(--text-secondary)}
.back:hover{color:var(--text-primary)}
.back .chev{transform:scaleX(-1)}
.total .amt{display:flex;align-items:baseline;gap:var(--s-3);font-size:30px;font-weight:500;letter-spacing:-.025em;line-height:1}
.total .was{font-size:var(--fs-small);font-weight:400;color:var(--text-tertiary);text-decoration:line-through;letter-spacing:0}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important}}
@container cabinet (max-width:1180px){ .root{--fs-display:38px} .pbody{padding-inline:var(--s-6)}  }
@container cabinet (max-width:900px){
  .app{display:block;height:auto;padding:0}
  .viewer{border-radius:0;position:sticky;top:0;height:54vh;z-index:5}
  .toast{top:var(--s-4)}
  .panel{border-radius:0;overflow:visible;min-height:46vh}
  .pbody{overflow:visible;padding:var(--s-6) var(--s-5) var(--s-7)}
}
@container cabinet (max-width:600px){
  .root{--fs-display:34px}
  .total .amt{font-size:25px}
  .btn{padding:0 var(--s-5);height:48px}
}
.app{display:block;height:100%}
.viewer{height:100%;border-radius:var(--round)}
.labels{z-index:2}
#ui{position:absolute;inset:0;pointer-events:none;z-index:3;overflow:hidden}
#ui>*{pointer-events:auto}
#ui{-webkit-user-select:none;user-select:none}
#ui input{-webkit-user-select:text;user-select:text}
.glass{background:rgba(255,255,255,.9);backdrop-filter:blur(18px) saturate(1.3);-webkit-backdrop-filter:blur(18px) saturate(1.3);box-shadow:0 0 0 1px rgba(22,35,61,.05),0 1px 2px rgba(48,36,20,.08),0 10px 30px -8px rgba(48,36,20,.28);color:var(--navy)}
.dc{position:absolute;left:0;top:0;display:flex;flex-direction:row;align-items:center;gap:2px;height:50px;padding:5px;border-radius:999px;transition:box-shadow .2s var(--ease)}
.dc[hidden]{display:none}
.dc button{width:40px;height:40px;flex:none;display:grid;place-items:center;border-radius:50%;color:var(--navy);background:rgba(22,35,61,.06);transition:background .18s var(--ease),color .18s var(--ease),transform .18s var(--ease);touch-action:none;-webkit-user-select:none;user-select:none}
.dc button svg{width:16px;height:16px}
.dc button:hover{background:var(--navy);color:#fff}
.dc button:active{transform:scale(.92)}
.dc .mid{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:74px;padding:0 6px;line-height:1}
.dc .mid label{font-size:11px;line-height:1;color:rgba(22,35,61,.62);margin-bottom:4px;white-space:nowrap}
.dc .val{display:flex;align-items:baseline;gap:3px;border-radius:6px}
.dc input{width:3.1ch;border:0;background:none;padding:0;margin:0;font:600 18px/1 var(--f-sans);letter-spacing:-.02em;color:var(--navy);text-align:right;-moz-appearance:textfield;outline:none;font-variant-numeric:tabular-nums}
.dc input::-webkit-outer-spin-button,.dc input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}
.dc .val i{font-style:normal;font-size:12px;color:rgba(22,35,61,.62)}
.dc:focus-within,.dc.hi{box-shadow:0 0 0 2px var(--mint-deep),0 10px 30px -8px rgba(48,36,20,.3)}
.dc.v{flex-direction:column-reverse;height:auto;border-radius:26px}
.dc.v .mid{min-width:0;padding:9px 0}
.dc.v .val{flex-direction:column;align-items:center;gap:2px}
.dc.v input{text-align:center;width:40px}
.dc .limitmsg{position:absolute;left:50%;top:calc(100% + 8px);transform:translateX(-50%);white-space:nowrap;padding:8px 12px;border-radius:999px;background:#fff;box-shadow:0 8px 24px -8px rgba(48,36,20,.35);font-size:12.5px;z-index:3}
.dc .limitmsg[hidden]{display:none}
.dc.v .limitmsg{left:auto;right:calc(100% + 8px);top:50%;transform:translateY(-50%)}
#ui .dc.limit{animation:dcshake .3s}
@keyframes dcshake{25%{margin-left:-4px}75%{margin-left:4px}}
.addbtn{position:absolute;left:0;top:0;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;display:grid;place-items:center;background:var(--mint-deep);color:#fff;box-shadow:0 0 0 7px rgba(10,115,89,.16),0 14px 30px -8px rgba(10,60,46,.55);transition:scale .22s var(--ease),box-shadow .22s var(--ease)}
.addbtn[hidden]{display:none}
.addbtn:hover{scale:1.08;box-shadow:0 0 0 11px rgba(10,115,89,.18),0 16px 34px -8px rgba(10,60,46,.6)}
.addbtn svg{width:24px;height:24px}
.addbtn::before{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid var(--mint-deep);animation:addring 2.6s var(--ease) infinite;pointer-events:none}
@keyframes addring{0%{transform:scale(1);opacity:.55}70%,100%{transform:scale(1.75);opacity:0}}
@media (prefers-reduced-motion:reduce){.addbtn::before{animation:none;opacity:0}#ui .dc.limit{animation:none}}
.addbtn span{position:absolute;left:50%;top:calc(100% + 18px);transform:translateX(-50%);white-space:nowrap;font-size:13.5px;font-weight:500;color:var(--navy);background:rgba(255,255,255,.92);padding:9px 14px;border-radius:999px}
.dock{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);display:flex;gap:6px;padding:12px 12px 10px;border-radius:30px}
.dock[hidden]{display:none}
.sw{display:flex;flex-direction:column;align-items:center;gap:9px;width:88px;padding:0;border-radius:20px;outline:none}
.sw i{position:relative;display:block;width:72px;height:72px;border-radius:20px;background-size:cover;background-position:center;box-shadow:inset 0 0 0 1px rgba(40,26,10,.14),inset 0 1px 0 rgba(255,255,255,.35),0 6px 14px -6px rgba(48,30,10,.5);transition:transform .28s var(--ease),box-shadow .28s var(--ease)}
.sw span:last-child{font-size:12.5px;line-height:1;color:rgba(22,35,61,.7);white-space:nowrap;transition:color .2s var(--ease)}
.sw:hover i{transform:translateY(-4px);box-shadow:inset 0 0 0 1px rgba(40,26,10,.14),inset 0 1px 0 rgba(255,255,255,.35),0 14px 22px -8px rgba(48,30,10,.5)}
.sw[aria-checked="true"] i{box-shadow:inset 0 0 0 1px rgba(40,26,10,.14),0 0 0 3px #fff,0 0 0 5px var(--mint-deep)}
.sw:focus-visible i{box-shadow:0 0 0 3px #fff,0 0 0 6px var(--navy)}
.sw[aria-checked="true"] span:last-child{color:var(--navy);font-weight:600}
.sw .tick{top:auto;right:6px;bottom:6px;width:22px;height:22px;background:#fff;color:var(--mint-deep);opacity:0;transform:scale(.6);transition:opacity .2s var(--ease),transform .2s var(--ease)}
.sw[aria-checked="true"] .tick{opacity:1;transform:none}
.roombtn{position:absolute;right:calc(50% + 256px);bottom:22px;display:flex;flex-direction:column;align-items:center;gap:9px;width:116px;height:115px;padding:12px 8px 10px;border-radius:30px;font-size:12.5px;line-height:1;font-weight:500;white-space:nowrap;transition:box-shadow .2s var(--ease)}
.roombtn svg{width:72px;height:72px;padding:6px 0;border-radius:20px;background:var(--stone);transition:background .2s var(--ease)}
.roombtn:hover svg{background:var(--stone-2)}
.roombtn[aria-expanded="true"]{box-shadow:0 0 0 2px var(--mint-deep),0 10px 30px -8px rgba(48,36,20,.28)}
.pricebar{position:absolute;left:calc(50% + 256px);bottom:22px;display:flex;flex-direction:column;justify-content:space-between;min-width:176px;height:115px;padding:15px 10px 10px;border-radius:30px}
.pricebar>div{padding:0 10px}
.pricebar .amt{font-size:22px;font-weight:600;letter-spacing:-.025em;line-height:1;font-variant-numeric:tabular-nums}
.pricebar .sub{font-size:11.5px;line-height:1;margin-top:6px;color:rgba(22,35,61,.66);white-space:nowrap}
.pricebar .btn{width:100%;height:48px;border-radius:22px;padding:0 18px;font-size:14.5px}
.pricebar:not(.empty)>div{display:flex;align-items:baseline;gap:7px;padding-top:4px}
.pricebar:not(.empty) .amt{font-size:24px}
.pricebar:not(.empty) .sub{font-size:12.5px;margin:0}
.pricebar.empty .amt{font-size:15px;line-height:1.2;letter-spacing:-.01em}
.pricebar.empty .btn{opacity:1;background:var(--stone-2);color:rgba(22,35,61,.66)}
#ui .pop{position:absolute;width:372px;max-height:calc(100% - 130px);overflow:auto;padding:18px;border-radius:24px;background:#fff;color:var(--navy);box-shadow:0 0 0 1px rgba(22,35,61,.05),0 30px 70px -18px rgba(48,36,20,.45);z-index:6;scrollbar-width:thin;animation:popin .24s var(--ease)}
#ui .pop[hidden]{display:none}
@keyframes popin{from{opacity:0;scale:.97}}
.pop .ph{display:flex;align-items:center;gap:8px;margin-bottom:16px}
.pop .ph h2{flex:1;font-size:18px;font-weight:600;letter-spacing:-.02em;line-height:1.2}
.pop .ph h2 small{display:block;font-size:12.5px;font-weight:400;letter-spacing:0;color:rgba(22,35,61,.64);margin-top:4px}
.ic{width:36px;height:36px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--stone);color:var(--navy);transition:background .18s var(--ease),color .18s var(--ease)}
.ic:hover:not(:disabled){background:var(--navy);color:#fff}
.ic:disabled{opacity:.35;cursor:not-allowed}
.ic svg{width:15px;height:15px}
.pop .big{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.pop .big button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:20px 10px 16px;border-radius:16px;background:var(--stone);text-align:center;transition:background .18s var(--ease),box-shadow .18s var(--ease)}
.pop .big button svg{height:104px;width:auto;margin-bottom:12px}
.pop .big b{font-size:15px;font-weight:600}
.pop .big span{font-size:12.5px;color:rgba(22,35,61,.64)}
.pop .big button:hover:not(:disabled){box-shadow:inset 0 0 0 2px var(--mint-deep);background:#fff}
.pop .big button:disabled{opacity:.42;cursor:not-allowed}
.seg{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;padding:4px;border-radius:999px;background:var(--stone);margin-bottom:12px}
.seg button{height:38px;display:grid;place-items:center;text-align:center;border-radius:999px;font-size:13.5px;font-weight:500;color:rgba(22,35,61,.68)}
.seg button[aria-checked="true"]{background:#fff;color:var(--navy);box-shadow:0 1px 4px rgba(48,36,20,.16)}
.seg button:disabled{opacity:.4;cursor:not-allowed}
#ui #selPop:not([hidden]){display:flex;flex-direction:column}
#selPop>*{flex:none}
#selPop>.spl{flex:0 1 auto}
.pop .two{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.pop .ph .ic{width:34px;height:34px}
.pop .spl{--row:126px;display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:var(--row);gap:8px;flex:0 1 auto;min-height:0;max-height:calc(var(--row)*3 + 16px);overflow-y:auto;overscroll-behavior:contain;scroll-snap-type:y mandatory;scrollbar-width:none;border-radius:14px}
.pop .spl::-webkit-scrollbar{display:none}
.pop .spl .spi{scroll-snap-align:start;justify-content:flex-start}
.pop .more{display:flex;align-items:center;justify-content:center;gap:8px;height:40px;margin:8px 0 -8px;border-radius:999px;font-size:13px;font-weight:500;color:var(--mint-deep)}
.pop .done{width:100%;flex:none;height:44px;margin-top:12px;border-radius:999px}
/* Room for the button, so the panel stays above the colours. */
#ui .pop:has(.done) .spl{--row:110px}
#ui .pop:has(.done) .spi{gap:5px;padding-top:9px}
#ui .pop:has(.done) .spi svg{height:62px}
.pop .more:hover{background:rgba(147,230,190,.2)}
.pop .more svg{width:7px;height:12px;transform:rotate(90deg);transition:transform .2s var(--ease)}
.pop .more.up svg{transform:rotate(-90deg)}
.pop .spi{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px 6px 10px;border-radius:14px;background:var(--stone);font-size:12px;line-height:1.25;text-align:center;color:var(--navy)}
.pop .spi svg{height:66px;width:auto}
.pop .spi:hover{background:#fff;box-shadow:inset 0 0 0 1.5px rgba(10,115,89,.5)}
.pop .spi[aria-pressed="true"]{background:rgba(147,230,190,.2);box-shadow:inset 0 0 0 2px var(--mint-deep)}
.pop .note{font-size:12.5px;line-height:1.45;color:rgba(22,35,61,.68);margin:12px 2px 0}
.pop .txt{display:block;text-align:center;width:100%;margin-top:12px;height:44px;border-radius:999px;font-size:13.5px;font-weight:500;color:var(--mint-deep)}
.pop .txt:hover{background:rgba(147,230,190,.2)}
.pop h3{font-size:13px;font-weight:500;color:rgba(22,35,61,.68);margin:16px 2px 8px}
.pop .rt{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.pop .rt.c2{grid-template-columns:repeat(2,1fr)}
.pop .rt button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 4px 12px;border-radius:14px;background:var(--stone);font-size:12.5px;line-height:1.2;text-align:center}
.pop .rt svg{height:46px;width:auto}
.pop .rt button[aria-checked="true"]{background:rgba(147,230,190,.2);box-shadow:inset 0 0 0 2px var(--mint-deep)}
#ui #roomPop{left:calc(50% - 372px);bottom:148px;max-height:calc(100% - 172px)}
.sheet{position:absolute;inset:0;z-index:20;display:grid;place-items:center;padding:24px;background:rgba(226,216,200,.62);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.sheet[hidden]{display:none}
.sheet .box{position:relative;width:min(640px,100%);max-height:100%;overflow:auto;border-radius:28px;background:var(--surface);box-shadow:0 40px 90px -24px rgba(48,36,20,.5);scrollbar-width:thin}
.sheet .x{position:sticky;top:16px;margin:16px 16px -52px auto;z-index:2}
.sheet .pbody{overflow:visible;padding:44px}
.sheet .intro h1{padding-right:44px}
.acc{border-radius:24px;background:#fff;box-shadow:0 0 0 1px rgba(22,35,61,.07),0 14px 34px -20px rgba(48,36,20,.4);overflow:hidden}
.acch{display:flex;align-items:center;gap:16px;width:100%;padding:14px 20px 14px 14px;text-align:left}
.acch:focus-visible{outline:2px solid var(--mint-deep);outline-offset:-3px;border-radius:24px}
.acch>i{width:56px;height:56px;flex:none;border-radius:16px;background-size:cover;box-shadow:inset 0 0 0 1px rgba(40,26,10,.14)}
.acch .at{flex:1;display:flex;align-items:baseline;gap:8px;white-space:nowrap}
.acch b{font-size:28px;font-weight:600;letter-spacing:-.035em;line-height:1;font-variant-numeric:tabular-nums}
.acch small{font-size:13px;color:rgba(22,35,61,.66)}
.acch .al{display:flex;align-items:center;gap:12px;font-size:14px;font-weight:500;color:rgba(22,35,61,.78)}
.acch em{width:34px;height:34px;display:grid;place-items:center;border-radius:50%;background:var(--stone);transition:background .2s var(--ease),color .2s var(--ease)}
.acch em svg{transform:rotate(90deg);transition:transform .38s var(--ease)}
.acch:hover em{background:var(--navy);color:#fff}
.acch[aria-expanded="true"] em svg{transform:rotate(-90deg)}
.accb{display:grid;grid-template-rows:0fr;transition:grid-template-rows .42s var(--ease)}
.accb>div{overflow:hidden;min-height:0}
.acch[aria-expanded="true"]+.accb{grid-template-rows:1fr}
.accl{padding:6px 20px 14px;opacity:0;transform:translateY(-6px);transition:opacity .3s var(--ease),transform .38s var(--ease)}
.acch[aria-expanded="true"]+.accb .accl{opacity:1;transform:none}
.pr{display:flex;align-items:baseline;justify-content:space-between;gap:16px;padding:11px 0;border-top:1px solid rgba(22,35,61,.08);font-size:14.5px;line-height:1.3}
.pr .k small{font-size:12.5px;color:rgba(22,35,61,.62);margin-left:10px}
.pr .v{white-space:nowrap;font-weight:500;font-variant-numeric:tabular-nums}
.pr.free .v{font-weight:400;color:rgba(22,35,61,.66)}
.pr.disc .v{color:var(--mint-deep)}
.sheet .pbody{gap:26px}
.sheet .form{gap:20px}
.sheet .form{gap:18px}
.sheet .f2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.fb{display:flex;flex-direction:column;min-width:0}
.fb label{font-size:14px;font-weight:500;line-height:1;margin:0 0 9px 2px;color:var(--navy)}
.fb input,.fb textarea{width:100%;box-sizing:border-box;height:56px;padding:0 18px;border:1.5px solid rgba(22,35,61,.2);border-radius:16px;background:#fff;color:#16233D;font:500 16px/1.4 var(--f-sans);outline:none;transition:border-color .18s var(--ease),box-shadow .18s var(--ease)}
.fb textarea{height:auto;min-height:92px;padding:15px 18px;resize:none}
.fb ::placeholder{color:rgba(22,35,61,.62);font-weight:400}
.fb input:hover,.fb textarea:hover{border-color:rgba(22,35,61,.42)}
.fb input:focus,.fb textarea:focus{border-color:var(--mint-deep);box-shadow:0 0 0 4px rgba(10,115,89,.14)}
.fb p{font-size:12.5px;line-height:1.35;margin:8px 0 0 2px;color:rgba(22,35,61,.68)}
.fb p:empty{display:none}
.fb.err input{border-color:var(--danger);box-shadow:0 0 0 4px rgba(180,48,42,.1)}
.fb.err p{color:var(--danger)}
.sheet .btn.wide{height:60px;border-radius:16px;margin-top:6px;font-size:16px}
.sheet .intro p{max-width:none}
@media (prefers-reduced-motion:reduce){.accb,.accl,.acch em svg{transition:none}}
@container cabinet (max-width:480px){.acch .at{flex-direction:column;gap:5px}.acch{gap:12px;padding:12px 14px 12px 12px}.acch>i{width:48px;height:48px;border-radius:14px}.acch b{font-size:22px}.acch .al{font-size:13px;gap:8px}.pr .k small{display:block;margin:3px 0 0}.accl{padding:4px 14px 10px}}
.toast{z-index:30;top:96px;border-radius:999px}
.toast{align-items:center}.toast i{margin-top:0}
@container cabinet (max-width:900px){
  .app{--gap:8px;--round:26px;display:block;height:100%;padding:8px}
  .viewer{position:relative;height:100%;border-radius:var(--round)}
  .roombtn{right:auto;bottom:auto;left:12px;top:12px;width:auto;height:46px;flex-direction:row;gap:10px;padding:0 14px 0 8px;font-size:13px}.roombtn svg{width:36px;height:auto;padding:0;background:none}
  .roombtn:hover svg{background:none}
  .pricebar{left:auto;bottom:auto;right:12px;top:12px;min-width:0;height:46px;flex-direction:row;align-items:center;gap:10px;padding:5px 5px 5px 14px}.pricebar.empty{display:none}.pricebar:not(.empty)>div{padding:0}.pricebar:not(.empty) .amt{font-size:15px}.pricebar:not(.empty) .sub{display:none}.pricebar .btn{width:auto;height:36px;border-radius:999px;padding:0 16px;font-size:13px}.pricebar .btn svg{display:none}
  .dc{height:42px;padding:3px}.dc button{width:36px;height:36px}.dc .mid{min-width:62px}.dc input{font-size:16px}
  .dc.v{height:auto}.dc.v .mid{padding:7px 0}.dc.v .mid label{font-size:10px}
  .dock{bottom:12px;gap:2px;padding:9px 8px 9px;border-radius:24px;max-width:calc(100% - 16px)}.sw{width:66px;gap:7px}.sw i{width:52px;height:52px;border-radius:15px}.sw span:last-child{font-size:11px}.sw .tick{right:4px;bottom:4px;width:18px;height:18px}
  .addbtn{width:52px;height:52px;margin:-26px 0 0 -26px}
  .addbtn span{display:none}
  #ui .pop,#ui #roomPop{left:0!important;right:0;top:auto!important;bottom:0;width:auto;max-height:58%;border-radius:24px 24px 0 0}
  .sheet{padding:0}.sheet .box{height:100%;border-radius:0}.sheet .pbody{padding:28px 20px}
  .toast{top:70px}
}
/* embedded in the page: the frame around it belongs to the site */
.root{height:100%;container:cabinet/inline-size;background:var(--scene)}
.root .app{padding:0;background:none}
.root .viewer{border-radius:0}
.root .ok .btn{align-self:flex-start;margin-top:14px;text-decoration:none;border-radius:16px;height:auto;min-height:52px;padding-block:12px}
.root .pop .spl{--row:142px}
.root .viewer.dark .addbtn{box-shadow:0 0 0 3px #fff,0 0 0 9px rgba(147,230,190,.45),0 14px 30px -8px rgba(0,0,0,.6)}
.root .viewer.dark .addbtn::before{border-color:var(--mint)}
/* Size buttons 25% smaller on a phone; the touch area stays 43px. The number keeps 16px (scaled) or iOS zooms in on focus */
@container cabinet (max-width:600px){
  .dc{height:32px;padding:2.5px}.dc button{position:relative;width:27px;height:27px}.dc button::after{content:"";position:absolute;inset:-8px}.dc button svg{width:12px;height:12px}
  .dc .mid{position:relative;z-index:1;min-width:47px;padding:0 3px}.dc .mid label,.dc.v .mid label{font-size:9px;margin-bottom:1px}.dc .val{gap:2px}.dc .val i{font-size:9px}
  .dc input{height:14px;font-size:16px;transform:scale(.78);transform-origin:100% 60%;margin-left:-6px}
  .dc.v{height:auto}.dc.v .mid{min-width:0;padding:4px 0}.dc.v .val{gap:0}.dc.v input{width:30px;margin:0;transform-origin:50% 50%}
}
@container cabinet (min-width:900.1px){.root .roombtn{width:128px}}
@container cabinet (max-width:400px){.root .sw span:last-child{font-size:10px;letter-spacing:-.02em}}`;
