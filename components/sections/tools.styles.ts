// Araçlar sayfası stilleri — sınıflar `t-` önekiyle sayfaya özeldir.
export const TOOLS_CSS = `
.t-lab{--t-line:#2a2a2a;--t-ease:cubic-bezier(.2,.8,.2,1);--t-cut:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,12px 100%,0 calc(100% - 12px));--t-bebas:var(--font-bebas),'Bebas Neue',Arial,sans-serif}
.t-lab button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.t-lab :focus-visible{outline:2px solid #ef4444;outline-offset:3px}
.t-wrap{max-width:1280px;margin:0 auto;padding:0 2rem}
.t-tag{font-size:.8rem;font-weight:800;letter-spacing:.2em;color:#dc2626;text-transform:uppercase}
.t-ghost{background:#1f1f1f!important}
.t-ghost:hover{background:#2a2a2a!important}

.t-hero{position:relative;padding:160px 0 70px;overflow:hidden}
.t-hero-img{position:absolute;inset:0 0 0 45%;background-size:cover;background-position:center 38%;filter:grayscale(1) contrast(1.15);opacity:.42}
.t-hero::before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,#0a0a0a 42%,rgba(10,10,10,.55) 70%,rgba(10,10,10,.2)),linear-gradient(0deg,#0a0a0a,transparent 40%)}
.t-hero::after{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;z-index:2;background:linear-gradient(transparent,#dc2626 30%,#dc2626 70%,transparent)}
.t-hero .t-wrap{position:relative;z-index:2}
.t-lab h1,.t-lab h2,.t-lab h3{font-weight:900}
.t-hero h1{font-size:clamp(2.6rem,7vw,5.2rem);line-height:1;margin:1rem 0 1.5rem;text-transform:uppercase}
.t-hero h1 span{display:block;overflow:hidden}
.t-hero h1 i{display:block;font-style:normal;padding-top:.08em;animation:t-rise .9s var(--t-ease) both}
.t-hero h1 span:nth-child(1) i,.t-hero h1 span:nth-child(2) i{background:linear-gradient(90deg,#dc2626 0%,#ff6b35 60%,#ff4444 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.t-hero h1 span:nth-child(2) i{animation-delay:.12s;background:linear-gradient(90deg,#dc2626,#ff6b35 60%,#ff4444);-webkit-background-clip:text;background-clip:text;color:transparent}
.t-hero h1 span:nth-child(3) i{animation-delay:.24s}
.t-sub{max-width:520px;color:#d1d5db;line-height:1.65;font-size:1.05rem;animation:t-fade 1s .5s both}
@keyframes t-rise{from{transform:translateY(105%)}to{transform:none}}
@keyframes t-fade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}

.t-ruler{position:relative;height:46px;overflow:hidden;border-block:1px solid #1c1c1c;background:#111}
.t-ruler div{position:absolute;inset:0 -200px;background:
  repeating-linear-gradient(90deg,#3a3a3a 0 1px,transparent 1px 10px) bottom/100% 10px no-repeat,
  repeating-linear-gradient(90deg,#666 0 1px,transparent 1px 50px) bottom/100% 18px no-repeat,
  repeating-linear-gradient(90deg,#dc2626 0 2px,transparent 2px 200px) bottom/100% 28px no-repeat;
  animation:t-slide 14s linear infinite}
@keyframes t-slide{to{transform:translateX(-200px)}}

.t-profile{position:sticky;top:68px;z-index:40;background:rgba(14,14,14,.94);backdrop-filter:blur(10px);border-bottom:1px solid var(--t-line)}
.t-profile .t-wrap{display:grid;grid-template-columns:auto repeat(3,1fr);gap:1.6rem;align-items:center;padding-block:.9rem}
.t-seg{display:inline-flex;border:1px solid var(--t-line)}
.t-seg button{padding:.55rem 1rem;font-size:.75rem;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#9ca3af;transition:.2s}
.t-seg button.on{background:#dc2626;color:#fff}
.t-fld label{display:flex;justify-content:space-between;align-items:baseline;font-size:.7rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#9ca3af}
.t-fld output{font-family:var(--t-bebas);font-size:1.7rem;letter-spacing:1px;color:#fff;line-height:1}
.t-fld output small{font-family:var(--font-inter),Inter,sans-serif;font-size:.7rem;color:#6b7280;margin-left:.25rem;letter-spacing:0}
.t-lab input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:22px;background:none;cursor:pointer}
.t-lab input[type=range]::-webkit-slider-runnable-track{height:4px;background:linear-gradient(90deg,#dc2626 var(--p),#2a2a2a var(--p))}
.t-lab input[type=range]::-moz-range-track{height:4px;background:linear-gradient(90deg,#dc2626 var(--p),#2a2a2a var(--p))}
.t-lab input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;margin-top:-6px;background:#fff;border:3px solid #dc2626;transform:rotate(45deg);transition:transform .15s}
.t-lab input[type=range]::-moz-range-thumb{width:12px;height:12px;border-radius:0;background:#fff;border:3px solid #dc2626;transform:rotate(45deg)}
.t-lab input[type=range]:active::-webkit-slider-thumb{transform:rotate(45deg) scale(1.25)}

.t-body{padding:56px 0 80px}
.t-body .t-wrap{display:grid;grid-template-columns:300px 1fr;gap:2rem;align-items:start}
.t-rail{position:sticky;top:190px;display:flex;flex-direction:column;border:1px solid var(--t-line);background:#111}
.t-rail a{position:relative;display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:1.05rem 1.2rem;text-align:left;border-bottom:1px solid #1c1c1c;transition:background .2s}
.t-rail a:last-child{border:0}
.t-rail a::before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;background:#dc2626;transform:scaleY(0);transition:transform .3s var(--t-ease)}
.t-rail a:hover{background:#171717}
.t-rail a.on{background:#1a1a1a}
.t-rail a.on::before{transform:none}
.t-rail a{color:inherit;text-decoration:none}
.t-rail .n{font-family:var(--t-bebas);font-size:1.25rem;letter-spacing:2px;color:#9ca3af;transition:color .2s;text-transform:uppercase}
.t-rail a.on .n{color:#fff}
.t-rail .v{font-size:.8rem;font-weight:700;color:#ef4444;white-space:nowrap;font-variant-numeric:tabular-nums}
.t-stage{min-width:0}
.t-panel{border:1px solid var(--t-line);background:linear-gradient(160deg,#161616,#101010);padding:2.2rem;min-height:560px;animation:t-in .5s var(--t-ease)}
@keyframes t-in{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.t-panel h2{font-size:clamp(2rem,4vw,3rem);line-height:1;margin:.4rem 0 .6rem;text-transform:uppercase}
.t-lead{color:#9ca3af;line-height:1.6;max-width:640px;font-size:.95rem}
.t-cols{display:grid;grid-template-columns:1fr 1fr;gap:2.4rem;margin-top:2rem;align-items:start}
.t-cols>*{min-width:0}
.t-inputs{display:flex;flex-direction:column;gap:1.3rem}
.t-chips{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.5rem}
.t-chips button{padding:.55rem .9rem;border:1px solid var(--t-line);font-size:.78rem;font-weight:700;color:#9ca3af;transition:.2s}
.t-chips button:hover{border-color:#555;color:#fff}
.t-chips button.on{background:#dc2626;border-color:#dc2626;color:#fff}
.t-lbl{font-size:.7rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#9ca3af}
.t-big{font-family:var(--t-bebas);font-size:clamp(4rem,9vw,6.5rem);line-height:.9;letter-spacing:2px}
.t-big small{font-size:.28em;color:#9ca3af;margin-left:.4rem;letter-spacing:3px}
.t-kv{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--t-line);border:1px solid var(--t-line);margin-top:1.4rem}
.t-kv.two{grid-template-columns:1fr 1fr}
.t-kv div{background:#121212;padding:.9rem 1rem}
.t-kv b{display:block;font-family:var(--t-bebas);font-weight:400;font-size:1.7rem;letter-spacing:1px}
.t-kv span.k{font-size:.68rem;font-weight:700;letter-spacing:.12em;color:#6b7280;text-transform:uppercase}
.t-note{margin-top:1.4rem;padding:.9rem 1rem;border-left:3px solid #dc2626;background:#121212;color:#d1d5db;font-size:.85rem;line-height:1.55}
.t-link{color:#ef4444!important;font-weight:700;border-bottom:1px solid transparent}
.t-link:hover{border-color:#ef4444}

.t-macro{display:flex;height:46px;margin-top:1.4rem;gap:3px}
.t-macro div{display:flex;align-items:center;padding:0 .7rem;font-family:var(--t-bebas);font-size:1.15rem;letter-spacing:1px;white-space:nowrap;overflow:hidden;transition:flex-grow .7s var(--t-ease);flex-basis:0;min-width:0}
.t-macro .p{background:#dc2626}.t-macro .c{background:#e5e5e5;color:#0a0a0a}.t-macro .f{background:#3f3f46}
.t-legend{display:flex;gap:1.2rem;flex-wrap:wrap;margin-top:.7rem;font-size:.78rem;color:#9ca3af}
.t-legend i{display:inline-block;width:10px;height:10px;margin-right:.4rem}

.t-scale{position:relative;margin-top:2.2rem;padding-top:34px}
.t-scale .track{display:flex;gap:3px;height:14px}
.t-scale .track i{background:#262626;transition:background .4s;clip-path:polygon(0 0,calc(100% - 5px) 0,100% 100%,5px 100%)}
.t-scale .track i.on{background:#dc2626}
.t-scale .labs{display:flex;gap:3px;margin-top:.5rem}
.t-scale .labs span{font-size:.66rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#6b7280;text-align:center;transition:color .4s;line-height:1.3;overflow-wrap:anywhere}
.t-scale .labs span.on{color:#fff}
.t-scale .mark{position:absolute;top:0;transform:translateX(-50%);transition:left .7s var(--t-ease);font-family:var(--t-bebas);font-size:1.2rem;letter-spacing:1px;text-align:center}
.t-scale .mark::after{content:"";display:block;width:2px;height:26px;background:#fff;margin:2px auto 0}

.t-gauge{position:relative;max-width:340px}
.t-gauge svg{display:block;width:100%}
.t-gauge .arc{fill:none;stroke-width:16}
.t-gauge .fg{stroke:#dc2626;transition:stroke-dashoffset .9s var(--t-ease)}
.t-gauge .mid{position:absolute;inset:auto 0 4px;text-align:center}

.t-barbell{position:relative;display:flex;align-items:center;justify-content:center;height:180px;margin-top:1.6rem;background:#0d0d0d;border:1px solid #1c1c1c;overflow:hidden}
.t-barbell::before{content:"";position:absolute;left:4%;right:4%;height:8px;background:linear-gradient(#bbb,#555)}
.t-barbell .grip{width:34%;height:8px;position:relative;z-index:1;background:repeating-linear-gradient(90deg,#999 0 2px,#666 2px 4px)}
.t-barbell .side{display:flex;align-items:center;gap:2px;position:relative;z-index:1}
.t-barbell .side.l{flex-direction:row-reverse}
.t-barbell .collar{width:10px;height:26px;background:#aaa}
.t-plate{border-radius:2px;animation:t-plate .5s var(--t-ease) both;animation-delay:calc(var(--i)*70ms)}
.t-barbell .side.l .t-plate{--from:-70px}.t-barbell .side.r .t-plate{--from:70px}
@keyframes t-plate{from{opacity:0;transform:translateX(var(--from))}to{opacity:1;transform:none}}
.t-rm{margin-top:1.2rem;display:grid;gap:2px}
.t-rm button{display:grid;grid-template-columns:54px 1fr auto;align-items:center;gap:.8rem;padding:.5rem .7rem;background:#121212;font-size:.82rem;text-align:left;transition:background .2s}
.t-rm button:hover{background:#1c1c1c}
.t-rm button.on{background:#dc2626}
.t-rm b{font-family:var(--t-bebas);font-weight:400;font-size:1.1rem;letter-spacing:1px}
.t-rm .bar{height:4px;background:rgba(255,255,255,.12)}
.t-rm .bar i{display:block;height:100%;background:currentColor;opacity:.7}
.t-rm span{font-variant-numeric:tabular-nums;white-space:nowrap}

.t-water{display:flex;gap:2rem;align-items:flex-end}
.t-water svg{width:150px;flex:none}
.t-wfill{transition:transform 1s var(--t-ease)}
.t-wave{animation:t-wave 3.2s linear infinite}
@keyframes t-wave{to{transform:translateX(-120px)}}
.t-glasses{display:flex;flex-wrap:wrap;gap:5px;margin-top:1rem;max-width:300px}
.t-glasses i{width:14px;height:20px;background:#dc2626;clip-path:polygon(0 0,100% 0,82% 100%,18% 100%);animation:t-fade .4s both;animation-delay:calc(var(--i)*30ms)}

.t-drinks{display:grid;gap:2px}
.t-drinks>div{display:grid;grid-template-columns:1fr auto auto auto auto;align-items:center;gap:.6rem;background:#121212;padding:.55rem .8rem;font-size:.86rem}
.t-drinks small{color:#6b7280;font-variant-numeric:tabular-nums}
.t-drinks button{width:30px;height:30px;border:1px solid var(--t-line);font-weight:800;transition:.15s}
.t-drinks button:hover{background:#dc2626;border-color:#dc2626}
.t-drinks b{min-width:1.4rem;text-align:center;font-family:var(--t-bebas);font-weight:400;font-size:1.2rem}
.t-meter{height:22px;background:#1c1c1c;margin-top:1.2rem;position:relative;overflow:hidden;clip-path:var(--t-cut)}
.t-meter i{position:absolute;inset:0;transform-origin:left;background:#e5e5e5;transition:transform .6s var(--t-ease),background .3s}
.t-meter.warn i{background:#f59e0b}.t-meter.over i{background:#dc2626}
.t-meter.over{animation:t-shake .4s}
@keyframes t-shake{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}

.t-cta{margin-top:2rem;padding:1.6rem 2rem;border:1px solid #dc2626;background:linear-gradient(120deg,rgba(220,38,38,.16),transparent 60%);display:flex;justify-content:space-between;align-items:center;gap:1.5rem;flex-wrap:wrap}
.t-cta h3{font-size:1.7rem;line-height:1.05;text-transform:uppercase}
.t-cta p{color:#9ca3af;font-size:.88rem;margin-top:.35rem;max-width:520px;line-height:1.5}
.t-cta .row{display:flex;gap:.7rem;flex-wrap:wrap}
.t-article{margin-top:2rem;padding:2rem 2.2rem;border:1px solid var(--t-line);background:#0f0f0f;color:#d1d5db;line-height:1.7;font-size:.95rem}
.t-article h2{font-size:1.6rem;line-height:1.1;margin:1.6rem 0 .5rem;color:#fff;text-transform:uppercase}
.t-article section:first-of-type h2{margin-top:.6rem}
.t-article p{max-width:760px}
.t-article dl{display:grid;gap:2px;margin:.6rem 0 1.4rem}
.t-article dl>div{background:#141414;padding:1rem 1.1rem;border-left:3px solid #dc2626}
.t-article dt{color:#fff;font-weight:700;margin-bottom:.3rem}
.t-article dd{margin:0;color:#9ca3af}
.t-disc{border-top:1px solid #1c1c1c;padding:1.4rem 0;color:#6b7280;font-size:.75rem;line-height:1.6}

@media(max-width:1023px){
  .t-hero{padding:130px 0 44px}.t-hero-img{inset:0;opacity:.25}
  .t-profile{position:static}
  .t-profile .t-wrap{grid-template-columns:1fr 1fr;gap:.9rem 1.2rem}
  .t-profile .t-seg{grid-column:1/-1;justify-self:start}
  .t-body{padding:28px 0 48px}
  .t-body .t-wrap{grid-template-columns:1fr;gap:1rem}
  .t-wrap{padding:0 1.25rem}
  .t-rail{position:static;flex-direction:row;overflow-x:auto;scrollbar-width:none}
  .t-rail a{flex:none;flex-direction:column;align-items:flex-start;gap:.15rem;border-bottom:0;border-right:1px solid #1c1c1c;padding:.8rem 1rem}
  .t-rail a::before{top:auto;right:0;width:auto;height:3px;transform:scaleX(0)}
  .t-cols{grid-template-columns:1fr;gap:1.8rem}
  .t-panel{padding:1.4rem;min-height:0}
  .t-article{padding:1.4rem}
  .t-barbell{height:140px}
  .t-barbell .side{transform:scale(.7)}.t-barbell .side.l{transform-origin:right}.t-barbell .side.r{transform-origin:left}
  .t-water{gap:1.2rem}.t-water svg{width:110px}
}
@media(prefers-reduced-motion:reduce){.t-lab *,.t-lab *::before,.t-lab *::after{animation:none!important;transition:none!important}}
`
