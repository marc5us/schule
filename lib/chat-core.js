<!DOCTYPE html>
<html lang="de" data-theme="light">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<meta name="theme-color" content="#070a16">
<title>marc5us Schule</title>
<meta name="build" content="3.9.80">
<link rel="manifest" href="/manifest.json">
<link rel="icon" href="/icons/favicon.ico" sizes="any"><link rel="apple-touch-icon" sizes="192x192" href="/icons/icon-192.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Schule">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="ausfall-core.css">
<style>
:root{color-scheme:dark;--bg:#050914;--tx:#eef4ff;--mu:#9fb3d1;--pr:#5aa9ff;--pr2:#2f7bff;--c:#5aa9ff;
--gr:linear-gradient(135deg,#3b82f6,#38bdf8,#6366f1);
--glass:rgba(255,255,255,.035);--glass-2:rgba(255,255,255,.07);--gbd:rgba(255,255,255,.14);--gin:rgba(255,255,255,.22);
--shadow:0 18px 50px rgba(0,0,0,.35);--glow:0 0 0 1px rgba(90,169,255,.35),0 14px 40px rgba(59,130,246,.35);
--bd:var(--gbd);--cd:var(--glass);--e:cubic-bezier(.16,1,.3,1);--fb:rgba(10,18,40,.6)}
html[data-theme=light]{color-scheme:light;--bg:#e9f2ff;--tx:#0b1f3a;--mu:#3f5a7e;--pr:#1565e0;--pr2:#0f5bd0;--c:#1565e0;
--gr:linear-gradient(135deg,#1565e0,#27a8f0,#6366f1);
--glass:rgba(255,255,255,.42);--glass-2:rgba(255,255,255,.6);--gbd:rgba(255,255,255,.9);--gin:rgba(255,255,255,1);
--shadow:0 16px 44px rgba(21,101,224,.16);--glow:0 0 0 1px rgba(21,101,224,.3),0 14px 40px rgba(21,101,224,.25);--fb:rgba(255,255,255,.7)}
*{box-sizing:border-box;margin:0;font-family:'Plus Jakarta Sans',system-ui,-apple-system,'Segoe UI',sans-serif;-webkit-tap-highlight-color:transparent}
html,body{height:100%;overflow:hidden;background:var(--bg);color:var(--tx)}
body{background-image:radial-gradient(circle at 10% 0%,rgba(59,130,246,.28),transparent 42%),radial-gradient(circle at 95% 100%,rgba(56,189,248,.22),transparent 45%);background-attachment:fixed}
html[data-theme=light] body{background-image:radial-gradient(circle at 10% 0%,rgba(56,189,248,.45),transparent 45%),radial-gradient(circle at 95% 100%,rgba(99,102,241,.3),transparent 45%)}
button,input,select{font:inherit;color:inherit}
h2{font-size:1.5rem;font-weight:800;letter-spacing:-.02em;line-height:1.2;overflow-wrap:anywhere;color:var(--tx)}
h3{color:var(--tx)}
.sub{color:var(--mu);font-size:.88rem;margin-top:3px;overflow-wrap:anywhere}
@keyframes up{from{opacity:0;transform:translateY(14px) scale(.98)}to{opacity:1;transform:none}}
@keyframes pulse{50%{opacity:.45}}
@keyframes xspin{to{transform:rotate(360deg)}}
@keyframes xpulse{50%{opacity:.45}}
@keyframes shine{0%{background-position:-200% 0}100%{background-position:200% 0}}

/* Liquid-Glass-Basis */
.glass,.c,.sc,.step,details,.warn,.tabs,nav,.sh,#toast,.chip,.xev,.upd-p,.li,.les{
  background:var(--glass);border:1px solid var(--gbd);
  -webkit-backdrop-filter:blur(26px) saturate(180%);backdrop-filter:blur(26px) saturate(180%);
  box-shadow:inset 0 1px 0 var(--gin),var(--shadow)}
button,.sc,.chip,.c,.step,.li,.les,.xev{transition:transform .35s var(--e),box-shadow .35s,background .35s,border-color .35s,color .35s}
button:active,.sc:active,.chip:active,.c:active{transform:scale(.97)}
@media(hover:hover){
  .sc:hover,.c:hover,.step:hover,.xev:hover{transform:translateY(-3px);box-shadow:inset 0 1px 0 var(--gin),var(--glow)}
  .btn:hover{box-shadow:0 12px 34px rgba(59,130,246,.55),0 0 0 1px rgba(255,255,255,.25) inset}
  .li:hover{background:var(--glass-2)}
}
.c,.sc,.step,.warn,.hero{text-align:center}
.c{padding:18px;border-radius:24px;overflow-wrap:anywhere;word-break:break-word;min-width:0}
.c h3{font-size:1rem;margin-bottom:10px;color:var(--pr)}
.sc{cursor:pointer;border-top:4px solid var(--c);border-radius:24px}
.sc .ic{width:46px;height:46px;border-radius:15px;display:grid;place-items:center;margin:0 auto 10px;font-weight:800;color:var(--c);background:var(--glass-2)}
.hero{background:linear-gradient(135deg,color-mix(in srgb,var(--c) 30%,transparent),var(--glass) 80%);border-color:var(--c);grid-column:1/-1}
.hero .big{font-size:clamp(2rem,7vmin,3.6rem);font-weight:800;letter-spacing:-.03em;line-height:1.05}
.hero small{display:block;font-size:.8rem;font-weight:600;color:var(--mu);margin-bottom:6px}
.step{display:flex;gap:12px;align-items:flex-start;padding:14px;border-radius:18px;margin-bottom:10px;text-align:left;overflow-wrap:anywhere}
.step i{font-style:normal;flex:none;width:32px;height:32px;border-radius:11px;background:var(--gr);display:grid;place-items:center;font-weight:800;color:#fff}
.step p{color:var(--mu);font-size:.86rem;line-height:1.55;margin-top:3px}.step b{font-size:.95rem}

/* Buttons */
.btn{background:var(--gr);background-size:200% 200%;color:#fff;border:0;border-radius:16px;padding:13px 18px;font-weight:700;cursor:pointer;box-shadow:0 8px 24px rgba(59,130,246,.4),inset 0 1px 0 rgba(255,255,255,.35);white-space:normal;text-align:center;overflow-wrap:anywhere;line-height:1.3}
.btn:active{transform:scale(.96)}
.btn.d{background:rgba(239,68,68,.16);border:1px solid rgba(239,68,68,.45);color:#ef4444;box-shadow:none}
html[data-theme=light] .btn.d{color:#c52828}
.w{width:100%}
.p{display:inline-block;padding:3px 10px;border-radius:10px;font-weight:800;font-size:.85rem}
.x{background:none;border:0;color:var(--mu);cursor:pointer;font-size:1.15rem;padding:4px 8px;border-radius:10px}
.x:hover{background:var(--glass-2);color:var(--tx)}

/* Formulare */
input,select{width:100%;min-width:0;max-width:100%;background:var(--glass-2);border:1px solid var(--gbd);border-radius:14px;padding:12px 14px;outline:0;margin-bottom:8px;color:var(--tx);transition:border-color .25s,box-shadow .25s,background .25s}
input::placeholder{color:var(--mu);opacity:.85}
input:focus,select:focus{border-color:var(--pr);box-shadow:0 0 0 3px rgba(59,130,246,.3),0 0 22px rgba(59,130,246,.25)}
select option{background:var(--bg);color:var(--tx)}
input[type=checkbox]{width:20px;height:20px;margin:0;accent-color:var(--pr)}
.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:center}
.row>*{flex:1 1 auto;min-width:0}
.row>.btn,.row>button{flex:0 1 auto}
form{display:none;flex-direction:column}form.on{display:flex;animation:up .45s var(--e)}
.gbtn{display:flex;align-items:center;justify-content:center;gap:12px;background:#fff;color:#1f2937;border:0;border-radius:16px;padding:13px 22px;font-weight:700;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.25)}
.or{color:var(--mu);font-size:.8rem}
.tabs{display:flex;gap:6px;padding:5px;border-radius:16px}
.tabs button{flex:1;background:none;border:0;padding:10px;border-radius:12px;color:var(--mu);font-weight:700;cursor:pointer}
.tabs button.on{background:var(--gr);color:#fff;box-shadow:0 6px 18px rgba(59,130,246,.35)}
.chips{display:grid;grid-template-columns:repeat(auto-fill,minmax(145px,1fr));gap:8px;margin:14px 0}
.chip{display:flex;align-items:center;justify-content:center;gap:8px;padding:12px;border-radius:16px;cursor:pointer;font-weight:600;font-size:.86rem;text-align:center;overflow-wrap:anywhere}
.chip i{width:10px;height:10px;border-radius:50%;background:var(--c);flex:none}
.chip.on{border-color:var(--c);background:color-mix(in srgb,var(--c) 26%,transparent);transform:scale(1.03)}
@keyframes chipPop{0%{transform:scale(.92)}60%{transform:scale(1.05)}100%{transform:scale(1)}}
.subchips .chip{border:2px solid var(--c);background:transparent;color:var(--tx);opacity:.6;justify-content:flex-start;padding:12px 14px;font-weight:700}
.subchips .chip i{box-shadow:inset 0 0 0 1px var(--ring)}
.subchips .chip.on{opacity:1;background:var(--c);color:var(--on,#0b1f3a);box-shadow:0 0 0 3px color-mix(in srgb,var(--c) 35%,transparent),0 10px 26px color-mix(in srgb,var(--c) 40%,transparent);transform:none;animation:chipPop .38s var(--e)}
.subchips .chip.on i{display:none}
.subchips .chip.on::before{content:"✓";font-weight:800;font-size:1rem;flex:none;width:18px;text-align:center}
.subchips .chip:not(.on)::before{content:"";flex:none;width:18px}
.subchips .chip:hover{opacity:1}

/* Layout */
#login{position:fixed;inset:0;overflow:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:24px;text-align:center;z-index:90;background:var(--bg)}
#login>*{animation:up .7s var(--e) both;width:100%;max-width:380px}
#login>*:nth-child(2){animation-delay:.08s}#login>*:nth-child(3){animation-delay:.16s}#login>*:nth-child(4){animation-delay:.24s}
#login h1{font-size:clamp(2.4rem,9vmin,4.4rem);font-weight:800;letter-spacing:-.04em;background:var(--gr);background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;max-width:none;animation:shine 6s linear infinite}
#login p{color:var(--mu);line-height:1.5}
html,body{min-height:100%;background-color:var(--bg)}
/* iOS Home-Bildschirm-App: Fläche bis ganz unten füllen (inkl. Bereich unter dem Home-Indikator) */
html{height:100vh;height:-webkit-fill-available;height:100dvh}
body{min-height:100vh;min-height:-webkit-fill-available;min-height:100dvh}
#app{height:100vh;height:-webkit-fill-available;height:100dvh}
#app{position:fixed;inset:0;display:none;grid-template-rows:1fr auto;height:100%;padding:env(safe-area-inset-top) env(safe-area-inset-right) 0 env(safe-area-inset-left)}
main{overflow:auto;padding:18px;min-height:0;-webkit-overflow-scrolling:touch}
.an .hd,.an .c,.an .tt,.an .me{animation:up .6s var(--e) both}
.hd{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;flex-wrap:wrap;text-align:center}
.hd>div{min-width:0;flex:1 1 200px}
.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:14px;min-width:0}
details{border-radius:20px;margin-bottom:10px;overflow:hidden}
summary{padding:14px 16px;font-weight:700;cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:10px;overflow-wrap:anywhere}
summary::-webkit-details-marker{display:none}
summary::after{content:"+";font-size:1.3rem;line-height:1;transition:transform .35s var(--e);flex:none}
details[open] summary::after{transform:rotate(45deg)}
details[open]>div{animation:up .45s var(--e);padding:0 14px 14px}
.li{display:flex;align-items:center;gap:10px;padding:10px 12px;margin-bottom:6px;border-radius:14px;font-size:.9rem;text-align:left;overflow-wrap:anywhere}
.li span{flex:1;min-width:0;overflow-wrap:anywhere}
.les{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;margin-bottom:6px;border-left:4px solid var(--c);text-align:left;overflow-wrap:anywhere}
.les i{font-style:normal;font-weight:800;color:var(--c);width:20px;flex:none}
.les b{flex:1;min-width:0}.les span{color:var(--mu);font-size:.8rem}
.sc .ic{flex:none}
.bar{display:flex;height:12px;border-radius:8px;overflow:hidden;gap:2px;margin:10px 0}
.tt{display:grid;grid-template-columns:58px repeat(5,minmax(0,1fr));gap:5px}
.tt div{border-radius:12px;padding:8px 2px;text-align:center;font-size:.78rem;min-height:44px;display:flex;flex-direction:column;justify-content:center;background:var(--glass);color:var(--mu);font-weight:700;overflow-wrap:anywhere;word-break:break-word;min-width:0}
.tt .cell{cursor:pointer;color:var(--tx);background:color-mix(in srgb,var(--c) 22%,transparent);border:1px solid color-mix(in srgb,var(--c) 50%,transparent)}
.tt small{font-weight:500;opacity:.85;font-size:.65rem}
.ppause{display:flex;align-items:center;justify-content:center;gap:8px;padding:6px 10px;border-radius:12px;border:1px dashed var(--gbd);color:var(--mu);font-size:.75rem;font-weight:600;opacity:.85}
.ttw{overflow-x:auto;-webkit-overflow-scrolling:touch;margin:0 -4px;padding:4px}
.ttw .tt{min-width:520px}
.ov{position:fixed;inset:0;display:flex;align-items:flex-end;justify-content:center;background:rgba(3,7,18,.55);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);z-index:60;opacity:0;visibility:hidden;transition:opacity .3s,visibility 0s .3s}
.ov.on{opacity:1;visibility:visible;transition:opacity .3s}
.sh{width:100%;max-width:580px;max-height:92%;overflow:auto;background:var(--fb);border-radius:28px 28px 0 0;padding:20px calc(20px + env(safe-area-inset-right)) calc(20px + env(safe-area-inset-bottom)) 20px;transform:translateY(70px) scale(.96);opacity:0;transition:transform .5s var(--e),opacity .3s;text-align:center;overflow-wrap:anywhere}
.sh input,.sh select,.sh button{max-width:100%}
.ov.on .sh{transform:none;opacity:1}
@media (orientation:landscape),(min-width:700px){.ov{align-items:center}.sh{border-radius:28px;max-height:94%}}
#toast{z-index:600!important;position:fixed;left:50%;bottom:calc(90px + env(safe-area-inset-bottom));transform:translate(-50%,20px) scale(.95);padding:12px 18px;border-radius:16px;z-index:99;font-weight:600;font-size:.9rem;max-width:90vw;text-align:center;opacity:0;pointer-events:none;transition:all .45s var(--e);color:var(--tx)}
#toast.on{opacity:1;transform:translate(-50%,0)}
.av{width:84px;height:84px;border-radius:50%;border:3px solid var(--pr);object-fit:cover}
.warn{border-radius:18px;padding:14px;font-size:.84rem;line-height:1.55;color:var(--tx);margin:12px 0;overflow-wrap:anywhere}
.tip{display:flex;gap:10px;font-size:.88rem;line-height:1.6;color:var(--tx);margin-bottom:10px;text-align:left;overflow-wrap:anywhere}
.tip::before{content:"✓";color:#22c55e;font-weight:800;flex:none}
.tot{display:flex;align-items:center;justify-content:center;gap:5px;color:var(--mu);cursor:pointer}
html[data-theme=light] [style*="color:#fff"],html[data-theme=light] [style*="color: #fff"]{color:var(--tx)!important}
html[data-theme=light] [style*="color:#cbd5e1"],html[data-theme=light] [style*="color:var(--tx)"]{color:var(--tx)!important}

/* Splash, Ladeanimation */
.xld{margin-top:20px;display:flex;flex-direction:column;align-items:center;gap:12px;font-size:1rem;font-weight:600;letter-spacing:0}
.xld i{width:46px;height:46px;border-radius:50%;border:4px solid var(--glass-2);border-top-color:var(--pr);animation:xspin .9s linear infinite;box-shadow:0 0 22px rgba(59,130,246,.45)}
.xld p{color:var(--mu);font-size:.9rem;animation:xpulse 1.6s ease-in-out infinite;padding:0 16px}

/* Update-Popup */
#upd{position:fixed;inset:0;z-index:300;display:none;align-items:center;justify-content:center;padding:20px;background:rgba(3,7,18,.55);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
#upd.on{display:flex}
.upd-p{width:100%;max-width:420px;max-height:86vh;overflow:auto;padding:26px 22px;border-radius:28px;text-align:center;color:var(--tx);animation:up .5s var(--e) both}
.upd-p h3{font-size:1.4rem;margin:0 0 4px;background:var(--gr);-webkit-background-clip:text;background-clip:text;color:transparent}
.upd-p ul{list-style:none;padding:0;margin:14px 0 20px}
.upd-p li{padding:9px 6px;border-bottom:1px solid var(--gbd);overflow-wrap:anywhere;font-size:.92rem}
.upd-p li:last-child{border-bottom:0}

/* Kalender */
.xcal{display:flex;flex-direction:column;gap:10px;margin-top:12px;width:100%}
.xev{padding:14px;border-radius:20px;text-align:center;overflow-wrap:anywhere;min-width:0}

/* Eingabe-Augen */
.pw-wrap{position:relative;width:100%}
.pw-wrap input{width:100%;padding-right:50px}
.pw-eye{position:absolute;right:8px;top:50%;transform:translateY(-50%);background:none;border:0;cursor:pointer;padding:6px;font-size:1.1rem;opacity:.75;transition:transform .25s var(--e),opacity .2s}
.pw-eye:hover{opacity:1;transform:translateY(-50%) scale(1.15)}

/* Responsive */
html,body{-webkit-text-size-adjust:100%;text-size-adjust:100%}
#app,#login{height:100vh;height:100dvh}
@media (orientation:landscape),(min-width:900px){#app{grid-template-rows:1fr;grid-template-columns:96px 1fr}nav{order:-1;flex-direction:column;justify-content:flex-start;gap:8px;padding:14px 8px;border-top:0;border-right:1px solid var(--gbd);border-radius:0}nav button{flex:none}main{padding:24px 30px}}
@media (max-width:600px){
  main{padding:14px 12px 10px}
  h2{font-size:1.25rem}
  .g{grid-template-columns:1fr;gap:12px}
  .c{padding:14px;border-radius:22px}
  .chips{grid-template-columns:repeat(2,minmax(0,1fr))}
  .sh{border-radius:26px 26px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom))}
}
@media (min-width:601px) and (max-width:899px) and (orientation:portrait){
  .g{grid-template-columns:repeat(2,minmax(0,1fr))}
  .chips{grid-template-columns:repeat(3,minmax(0,1fr))}
  main{padding:20px 22px}
}
@media (orientation:landscape) and (max-height:500px){
  #app{grid-template-columns:76px 1fr}
  main{padding:10px 14px}
  h2{font-size:1.15rem}
  .hd{margin-bottom:10px}
  .hero .big{font-size:clamp(1.5rem,8vh,2.2rem)}
  .g{grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}
  .c{padding:12px}
  .les{padding:7px 8px}
  .sh{max-height:96%;padding:14px 16px calc(14px + env(safe-area-inset-bottom))}
  #login{padding:14px}#login h1{font-size:2rem}
  #login>*{animation-delay:0s!important}
}
@media (orientation:landscape) and (min-height:501px) and (max-width:1100px){
  .g{grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}
  main{padding:18px 20px}
}
@media (min-width:1400px){
  main{max-width:1280px;margin:0 auto;width:100%}
  .g{grid-template-columns:repeat(auto-fit,minmax(300px,1fr))}
}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition-duration:.01s!important}}

        /* ===== Weihnachtsmodus: Layout und Effekte ===== */
        .xmas-only{display:none}
        .xmas-admin-row{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 16px;margin:0 0 18px;border-radius:16px;background:rgba(255,255,255,.55);border:1px solid rgba(255,255,255,.9);box-shadow:0 8px 24px rgba(31,43,37,.07)}
        .xmas-switch{position:relative;width:54px;height:30px;border-radius:999px;border:1px solid #B9CCC4;background:#E4EBE7;cursor:pointer;flex:none;padding:0;transition:background-color .3s ease,border-color .3s ease}
        .xmas-switch span{position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#FFFFFF;box-shadow:0 2px 6px rgba(0,0,0,.2);transition:transform .35s cubic-bezier(.2,.8,.2,1)}
        .xmas-switch.on{background:#1E7A44;border-color:#145C2A}
        .xmas-switch.on span{transform:translateX(24px)}
        html.xmas .xmas-only{display:block}

        /* Schnee */
        #xmas-snow{position:fixed;inset:0;pointer-events:none;z-index:50;overflow:hidden}
        #xmas-snow .flake{position:absolute;top:-12px;border-radius:50%;background:radial-gradient(circle,#FFFFFF 0%,rgba(255,255,255,.85) 55%,rgba(255,255,255,0) 100%);box-shadow:0 0 6px rgba(255,255,255,.8);animation:snowFall linear infinite,snowSway ease-in-out infinite alternate}
        @keyframes snowFall{to{transform:translateY(112vh)}}
        @keyframes snowSway{from{margin-left:-14px}to{margin-left:14px}}

        /* Lichterkette oben */
        .xmas-garland{position:fixed;top:0;left:0;width:100%;height:24px;pointer-events:none;z-index:60;overflow:visible}
        .xmas-garland .xbulb{animation:xblink 1.8s ease-in-out infinite;filter:drop-shadow(0 0 4px currentColor)}
        @keyframes xblink{0%,100%{opacity:1}50%{opacity:.35}}

        /* Tannen unten an den Seiten */
        .xmas-tree{position:fixed;bottom:-6px;pointer-events:none;z-index:3;transform-origin:bottom center}
        .xmas-tree svg{width:100%;height:auto;display:block;filter:drop-shadow(0 6px 10px rgba(20,65,43,.25))}
        .xmas-tree-l{left:-8px;width:96px;animation:treeIn 1.2s cubic-bezier(.2,.8,.2,1) both}
        .xmas-tree-r{right:-6px;width:74px;animation:treeIn 1.2s .3s cubic-bezier(.2,.8,.2,1) both}
        @keyframes treeIn{from{transform:translateY(40px) scale(.9);opacity:0}to{transform:none;opacity:1}}

        /* Weihnachtsmann mit Schlitten fliegt regelmäßig über den oberen Bereich */
        .xmas-santa{position:fixed;top:64px;left:0;width:260px;pointer-events:none;z-index:4;animation:santaFly 46s linear infinite}
        .xmas-santa-bob{animation:santaBob 1.6s ease-in-out infinite}
        .xmas-santa svg{width:100%;height:auto;display:block;filter:drop-shadow(0 8px 10px rgba(20,65,43,.25))}
        @keyframes santaFly{0%{transform:translateX(-300px)}14%{transform:translateX(calc(100vw + 300px))}100%{transform:translateX(calc(100vw + 300px))}}
        @keyframes santaBob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-8px) rotate(2deg)}}

        /* Weihnachtslogo im Header etwas größer */

        /* Schalter-Animation */
        /* ===== Passwortauge: bleibt an seinem Platz ===== */
        .password-wrapper{position:relative}
        .password-wrapper .toggle-password{position:absolute!important;top:50%!important;right:10px;left:auto;margin:0!important;transform:translateY(-50%)!important;width:34px;height:34px;padding:0;display:flex;align-items:center;justify-content:center;background:transparent;border:none;box-shadow:none;transition:transform .2s ease,color .2s ease}
        .password-wrapper .toggle-password:not(:disabled):hover{transform:translateY(-50%) scale(1.12)!important;box-shadow:none;background:transparent}
        .password-wrapper .toggle-password:not(:disabled):active{transform:translateY(-50%) scale(.9)!important}
        .password-wrapper input{padding-right:48px}

        /* ===== Weihnachtsmodus, Feinschliff ===== */
        /* Schneehäubchen auf Karten, Fenstern, Statuszeile, Buttons und Kopfzeile */

        /* Schnee: Flocken in drei Tiefen, Schneeflocken-Symbole, Funkeln */
        #xmas-snow .flake.soft{filter:blur(1.6px)}
        #xmas-snow svg.flake{position:absolute;top:-24px;fill:none;overflow:visible;filter:drop-shadow(0 0 3px #FFFFFF);animation:snowFall linear infinite,snowSway ease-in-out infinite alternate,flakeSpin 9s linear infinite}
        @keyframes flakeSpin{to{transform:rotate(360deg)}}
        .xsparkle{position:absolute;width:14px;height:14px;pointer-events:none;animation:xtwinkle 2.8s ease-in-out infinite}
        .xsparkle::before{content:"";position:absolute;inset:3px;border-radius:50%;background:radial-gradient(circle,#FFFFFF 0%,#FFF3C2 35%,rgba(255,243,194,0) 72%)}
        .xsparkle::after{content:"";position:absolute;left:50%;top:0;bottom:0;width:1.6px;transform:translateX(-50%);background:linear-gradient(transparent,#FFFFFF 40%,#FFFFFF 60%,transparent)}
        @keyframes xtwinkle{0%,100%{transform:scale(.15) rotate(0);opacity:0}50%{transform:scale(1) rotate(45deg);opacity:1}}

        /* Lichterkette: Glühen und Leuchten */
        .xmas-garland .xbulb{animation:xblink 2.2s ease-in-out infinite}
        .xmas-garland{filter:drop-shadow(0 0 3px rgba(255,220,120,.6))}

        /* Kugeln, die am oberen Rand schwingen */
        .xbaubles{position:fixed;top:0;left:0;right:0;height:0;pointer-events:none;z-index:61}
        .xbauble{position:absolute;top:24px;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:radial-gradient(circle at 34% 30%,#FFFFFF 0 9%,var(--c) 34%,#0B3A20 100%);box-shadow:0 3px 6px rgba(0,0,0,.25);transform-origin:50% -22px;animation:xswing 4.8s ease-in-out infinite}
        .xbauble::before{content:"";position:absolute;left:50%;top:-14px;width:1px;height:14px;background:#B8860B}
        .xbauble::after{content:"";position:absolute;left:50%;top:-18px;width:6px;height:5px;margin-left:-3px;border-radius:2px;background:#C9A24A}
        @keyframes xswing{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}

        /* Bäume: Lichter blinken, Stern pulsiert */
        .xmas-tree svg{overflow:visible}
        .xtl{animation:xtlBlink 1.6s ease-in-out infinite}
        @keyframes xtlBlink{0%,100%{opacity:1;filter:drop-shadow(0 0 2px currentColor)}50%{opacity:.35;filter:none}}
        .xstar{animation:xstar 2.4s ease-in-out infinite;transform-origin:50px 6px;transform-box:view-box;filter:drop-shadow(0 0 4px #FFC93C)}
        @keyframes xstar{0%,100%{transform:scale(1)}50%{transform:scale(1.14)}}
        .xmas-tree-l{bottom:-4px}
        .xmas-tree-r{bottom:-2px}

        /* Schlitten: Nasen leuchten, Schlitten schwebt */
        .xnose{animation:xnoseGlow 1.4s ease-in-out infinite}
        @keyframes xnoseGlow{0%,100%{opacity:1}50%{opacity:.4}}

        /* Schneedecke am unteren Rand */
        .xmas-drift{position:fixed;left:0;bottom:-2px;width:100%;height:34px;pointer-events:none;z-index:4;filter:drop-shadow(0 -2px 4px rgba(20,65,43,.08))}

        /* Dezenter Schalter im Adminbereich */
        .xmas-admin-row{background:none!important;border:none!important;box-shadow:none!important;padding:4px 2px!important;margin:0 0 8px!important;justify-content:flex-end!important;gap:10px!important;opacity:.75}
        .xmas-admin-row strong{font-weight:500;font-size:12px;letter-spacing:.04em;color:#5B6A62}
        .xmas-admin-row .subtitle{display:none!important}
        .xmas-switch{width:38px!important;height:22px!important;border-width:1px!important;background:#E4EBE7!important}
        .xmas-switch span{top:2px!important;left:2px!important;width:16px!important;height:16px!important;box-shadow:0 1px 3px rgba(0,0,0,.2)!important}
        .xmas-switch.on span{transform:translateX(16px)!important}

        /* ===== Weihnachten, Feinschliff 2: nichts Wichtiges verdecken ===== */
        /* Deko liegt hinter den Inhalten (Tannen, Schneedecke), nur Schnee und Lichter liegen darüber */
        .xmas-tree{z-index:-1!important}
        .xmas-tree-l{width:70px!important;left:-10px!important}
        .xmas-tree-r{width:56px!important;right:-8px!important}
        .xmas-drift{z-index:-1!important;height:24px!important;bottom:0!important}
        .site-foot{position:absolute!important;z-index:20!important;color:#7D8781!important}
        #xmas-snow{z-index:40}
        .xmas-garland{height:22px!important}
        .xbaubles{z-index:30!important}
        .xbauble{top:22px}

        /* Glitzer, der regelmäßig über Karten läuft */
        @keyframes xsheen{0%,55%{transform:translateX(-120%)}100%{transform:translateX(120%)}}

        /* Hauptbutton: sanftes Weihnachtsleuchten */
        @keyframes xglow{0%,100%{box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 10px 24px rgba(20,92,42,.28)}50%{box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 12px 30px rgba(230,40,40,.32),0 0 0 3px rgba(255,201,60,.18)}}

        /* Kleine Glanzpunkte an der Kopfzeile */

        /* Lichterkette: Wellenbewegung der Lichter */
        .xmas-garland .xbulb{animation:xblink 2.2s ease-in-out infinite,xbob 3.6s ease-in-out infinite}
        @keyframes xbob{0%,100%{transform:translateY(0)}50%{transform:translateY(1.5px)}}

        /* ===== Weihnachten 3: Schnee liegt, Bäume stehen, Kopie unten bleibt oben ===== */
        .xmas-drift{z-index:-1!important;height:86px!important;bottom:-4px!important;filter:none!important}
        .xmas-tree{z-index:3!important;bottom:-2px}
        .xmas-tree-l{width:96px!important;left:-14px!important}
        .xmas-tree-r{width:72px!important;right:-10px!important}
        .xmas-gifts{position:fixed;left:70px;bottom:-2px;width:86px;z-index:3;pointer-events:none;animation:treeIn 1.4s .4s cubic-bezier(.2,.8,.2,1) both}
        .xmas-gifts svg{width:100%;height:auto;display:block;filter:drop-shadow(0 4px 6px rgba(20,65,43,.25))}
        .site-foot{z-index:30!important;background:none}
        #xmas-snow{z-index:40}
        @keyframes snowFall{0%{transform:translateY(-4vh)}88%{transform:translateY(94vh);opacity:1}100%{transform:translateY(97vh);opacity:0}}

        /* Schneekanten nur auf Karten, Fenstern, Kopfzeile: echte Wellenform statt Punkte */

        /* Fallende Flocken: auch unten im Schnee sichtbar */
        #xmas-snow .flake{filter:none}
        #xmas-snow .flake.soft{filter:blur(1.4px)}
        /* ===== Logo in der Kopfzeile: nur im Weihnachtsmodus größer ===== */
        @media (max-width:430px){
        }

/* ===== 3.7.0: ruhiges Liquid Glass ===== */
:root{--g1:#4ade80;--g2:#a3e635;--g3:#facc15;--g4:#fb923c;--g5:#f87171;--g6:#ef4444;--sp:rgba(255,255,255,.38);--gl:linear-gradient(145deg,rgba(255,255,255,.08),rgba(255,255,255,.012))}
html[data-theme=light]{--g1:#16a34a;--g2:#65a30d;--g3:#ca8a04;--g4:#ea580c;--g5:#dc2626;--g6:#991b1b;--sp:#fff;--bg:#edf1f8;--gl:linear-gradient(145deg,rgba(255,255,255,.7),rgba(255,255,255,.34))}
body{background-image:radial-gradient(60% 45% at 8% 0%,rgba(80,140,255,.30),transparent 70%),radial-gradient(50% 40% at 100% 35%,rgba(120,110,255,.18),transparent 70%),radial-gradient(60% 45% at 70% 100%,rgba(60,190,230,.2),transparent 70%)}
html[data-theme=light] body{background-image:radial-gradient(60% 45% at 8% 0%,rgba(90,150,255,.35),transparent 70%),radial-gradient(50% 40% at 100% 35%,rgba(150,140,255,.22),transparent 70%),radial-gradient(60% 45% at 70% 100%,rgba(90,200,235,.28),transparent 70%)}
.glass,.c,.sc,.step,details,.warn,.tabs,.sh,#toast,.chip,.xev,.upd-p{background:var(--gl);-webkit-backdrop-filter:blur(30px) saturate(200%);backdrop-filter:blur(30px) saturate(200%);border:1px solid var(--gbd);box-shadow:inset 0 1px 0 var(--sp),inset 0 -1px 0 rgba(255,255,255,.04),0 12px 32px rgba(0,0,0,.2)}
html[data-theme=light] .c,html[data-theme=light] .sc,html[data-theme=light] details,html[data-theme=light] .sh{box-shadow:inset 0 1px 0 #fff,0 10px 30px rgba(30,60,120,.1)}
.c .li,.c .les,.c .xev,.sh .li,.sh .les,.sh .xev{background:var(--glass);box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}
@media (orientation:landscape),(min-width:900px){nav{margin:12px 0 12px 12px}}
h2{font-weight:700;letter-spacing:-.015em}
.c,.sc,.step,.warn,.hero,.hd,.sh,.upd-p,.xev{text-align:left}
.hd>div{flex:1 1 auto}
.c h3{color:var(--tx);font-size:.95rem;font-weight:700}
.sc{border-top:1px solid var(--gbd)}
.step i{background:var(--glass-2);color:var(--pr)}
.hero{background:linear-gradient(135deg,color-mix(in srgb,var(--c) 24%,transparent),transparent 75%),var(--gl);border-color:color-mix(in srgb,var(--c) 45%,var(--gbd))}
.hero .hl{display:block;font-size:.8rem;font-weight:600;color:var(--mu);margin-bottom:6px}
.hero .big{font-size:clamp(1.8rem,6vmin,3rem);font-weight:700}
.btn{background:linear-gradient(180deg,color-mix(in srgb,var(--pr) 80%,#fff),var(--pr2));border-radius:14px;font-weight:600;box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 6px 18px color-mix(in srgb,var(--pr2) 30%,transparent)}
.btn.sec,.btn[style*="var(--glass-2)"]{background:var(--glass-2);color:var(--tx);box-shadow:inset 0 1px 0 var(--sp)!important}
#login h1,.upd-p h3{background:none;color:var(--tx);-webkit-text-fill-color:currentColor;animation:none;font-weight:700}
@media(hover:hover){.sc:hover,.c:hover,.step:hover,.xev:hover{transform:none}.sc:hover,.xev:hover,[data-a=det]:hover{border-color:var(--pr)}}
[data-a=det]{cursor:pointer}
:focus-visible{outline:2px solid var(--pr);outline-offset:2px}
/* Textumbruch: overflow-wrap:anywhere machte Spalten schmal */
.c,.step,.sh,.warn,.tip,.li,.li span,.les,.les b,.les span,.chip,summary,h2,.sub,.xev,.btn,.tt div,.step p{overflow-wrap:break-word;word-break:normal;hyphens:auto}
.les{flex-wrap:wrap}.les b{flex:1 1 8rem}.les span{flex:0 1 auto;margin-left:auto;text-align:right}.li span{flex:1 1 8rem}
/* Kalender, Details, Diagramme, Wochentage */
.cnav{display:flex;align-items:center;justify-content:space-between;margin:6px 0 10px}.cnav b{text-transform:capitalize}
.mg{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}.mg.wk{margin-bottom:4px}.mg small{text-align:center;color:var(--mu);font-weight:600}
.cd{min-height:48px;border-radius:12px;border:1px solid transparent;background:var(--glass);cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 0;font-weight:600;font-size:.85rem}
.cd.t{border-color:var(--pr)}.cd.s{background:var(--pr);color:#fff}
.dots{display:flex;gap:3px;min-height:6px}.dots i{width:6px;height:6px;border-radius:50%;background:var(--c);box-shadow:0 0 0 1px rgba(255,255,255,.5)}
.xev{border-left:3px solid var(--c,var(--pr))}
.kv{display:flex;justify-content:space-between;gap:14px;padding:11px 0;border-bottom:1px solid var(--gbd);text-align:left}.kv span{color:var(--mu)}.kv b{text-align:right}
.ch svg{width:100%;height:auto;display:block}.ch .ax{stroke:var(--gbd)}.ch text{fill:var(--mu);font-size:9px}
.ch .ln{fill:none;stroke:var(--pr);stroke-width:2;stroke-linejoin:round}.ch .ln.dim{stroke:var(--mu);stroke-width:1;stroke-dasharray:3 3;opacity:.6}
.ch circle{stroke:var(--bg);stroke-width:1.5;cursor:pointer}
.hb{display:grid;grid-template-columns:minmax(70px,30%) 1fr auto;gap:10px;align-items:center;padding:7px 0;cursor:pointer;font-size:.85rem;text-align:left}
.hb .tr{height:8px;border-radius:6px;background:var(--glass-2);overflow:hidden}.hb .tr i{display:block;height:100%;border-radius:6px}
.cols{display:flex;gap:8px;align-items:flex-end;height:130px}.cols>div{flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:4px}
.cols i{width:100%;border-radius:8px 8px 3px 3px;min-height:3px}.cols small{color:var(--mu)}
.wdrow{display:flex;gap:6px;margin:6px 0}.wd{flex:1}.wd input{display:none}
.wd span{display:block;text-align:center;padding:10px 0;border-radius:12px;background:var(--glass-2);border:1px solid var(--gbd);font-weight:700;font-size:.8rem;cursor:pointer}
.wd input:checked+span{background:var(--pr);color:#fff;border-color:transparent}

/* ===== Überarbeitung: Liquid Glass, Navigation, Passwort, Responsive ===== */
.brandLogo{width:min(300px,70vw);margin:0 auto 14px;color:#0b0f1a;transition:color .4s}
.brandLogo svg{display:block;width:100%;height:auto}
html[data-theme=dark] .brandLogo{color:#ffffff;filter:drop-shadow(0 0 22px rgba(90,169,255,.55))}
main{padding-bottom:116px!important}
#app{grid-template-rows:1fr}
.c,.sc,details,.step,.chip,.xev,.li,.les{background:linear-gradient(135deg,rgba(255,255,255,.14),rgba(255,255,255,.035)),var(--glass);-webkit-backdrop-filter:blur(30px) saturate(200%);backdrop-filter:blur(30px) saturate(200%);box-shadow:inset 0 1px 0 rgba(255,255,255,.35),inset 0 -1px 0 rgba(255,255,255,.05),0 20px 50px rgba(0,0,0,.3)}
html[data-theme=light] .c,html[data-theme=light] .sc,html[data-theme=light] details,html[data-theme=light] .step,html[data-theme=light] .chip,html[data-theme=light] .xev,html[data-theme=light] .li,html[data-theme=light] .les{background:linear-gradient(135deg,rgba(255,255,255,.92),rgba(255,255,255,.55));color:#0b1f3a;box-shadow:inset 0 1px 0 #fff,0 14px 36px rgba(21,101,224,.14)}
html[data-theme=light] .c h3{color:#0f5bd0}
html[data-theme=light] .sub{color:#3f5a7e}
html[data-theme=dark] .sub{color:#a9bdd9}
html[data-theme=light] input,html[data-theme=light] select{background:rgba(255,255,255,.92);color:#0b1f3a;border-color:rgba(21,101,224,.25)}
html[data-theme=dark] input,html[data-theme=dark] select{background:rgba(255,255,255,.08);color:#eef4ff;border-color:rgba(255,255,255,.16)}
.pwW{position:relative;width:100%;min-width:0}
.pwW input{padding-right:50px}
.eye{position:absolute;right:8px;top:0;bottom:0;margin:auto 0;height:36px;width:36px;border:0;border-radius:12px;background:var(--glass-2);cursor:pointer;display:grid;place-items:center;font-size:1rem;z-index:2}
.cell.empty{display:grid;place-items:center;font-size:1.4rem;min-height:56px;line-height:1;opacity:.45;cursor:pointer}
.les i{white-space:nowrap;width:auto;min-width:26px;text-align:center}
@media(min-width:700px){main{padding:26px 28px 120px}.g{grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}#login>*{max-width:460px}.chips{grid-template-columns:repeat(auto-fill,minmax(170px,1fr))}}
@media(min-width:1100px){main{max-width:none;margin:0;width:100%}}
@media(orientation:landscape) and (max-height:520px){main{padding-bottom:92px!important}nav{bottom:8px}nav button{flex-direction:row;gap:6px;font-size:.8rem}nav button i{font-size:1.1rem}}

/* ===== Layout-Korrektur ===== */
#app{grid-template-columns:minmax(0,1fr)}
main{width:100%;min-width:0}

/* ===== Vollbild-Layout für alle Geräte (Handy, Tablet, PC, TV; Hoch- und Querformat) ===== */
#app,#login{width:100vw;width:100dvw;height:100vh;height:100dvh}
#app{grid-template-columns:minmax(0,1fr)!important;grid-template-rows:minmax(0,1fr)!important}
main{max-width:none!important;width:100%!important;margin:0!important;min-width:0;box-sizing:border-box;padding:clamp(12px,2vw,40px) clamp(12px,3vw,56px) 130px!important}
.g{grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))!important;gap:clamp(10px,1.4vw,22px)!important}
.ana{grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))!important;gap:clamp(10px,1.4vw,22px)!important}
.ana .wide{grid-column:1/-1}
.c,.ana .c{min-width:0}.tipsg{grid-template-columns:1fr!important;gap:12px!important}.tipsg .c{width:100%}
.ana .trend{flex-wrap:wrap}
.ana .trend>span:first-child{white-space:normal;overflow-wrap:normal;word-break:normal;min-width:0;flex:1 1 auto}
.ana .trend>span:last-child{white-space:normal;text-align:right}
h2{font-size:clamp(1.4rem,2.6vw,2.4rem)}
@media(min-width:900px) and (orientation:portrait){.g{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
@media(min-width:1200px){.g{grid-template-columns:repeat(auto-fit,minmax(300px,1fr))!important}}
@media(min-width:1600px){html{font-size:19px}main{padding-left:40px;padding-right:40px}}
@media(min-width:2200px){html{font-size:24px}}
@media(orientation:landscape) and (max-height:600px){main{padding-bottom:96px!important}}

/* ===== Aktuelles Fach: volle Farbfläche ===== */
.hero{background:linear-gradient(135deg,var(--c),color-mix(in srgb,var(--c) 45%,#0b1220))!important;border:0!important;color:#fff!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 24px 60px color-mix(in srgb,var(--c) 40%,transparent)!important}
.hero small,.hero .sub,.hero p{color:rgba(255,255,255,.85)!important}
.hero .big{color:#fff}

/* ===== Diagramme in Maß ===== */
.ana svg{max-height:260px;width:100%;height:auto}
.ana .wide svg{max-width:860px;margin:0 auto}
.ana .c svg[aria-label="Fach-Profil"]{max-height:280px;width:auto;max-width:100%;margin:0 auto}
.g{align-items:stretch}

/* ===== Liquid Glass: stärker, sauberer ===== */
.c,.sc,details,.step,.chip,.xev,.li,.les{position:relative;overflow:hidden;border:1px solid rgba(255,255,255,.22);-webkit-backdrop-filter:blur(40px) saturate(220%) brightness(1.06);backdrop-filter:blur(40px) saturate(220%) brightness(1.06)}
.c::before,.sc::before,details::before{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(165deg,rgba(255,255,255,.32),rgba(255,255,255,0) 42%);pointer-events:none;opacity:.8}
.c,.sc{padding:clamp(14px,1.6vw,22px)}
html[data-theme=light] .c::before,html[data-theme=light] .sc::before{background:linear-gradient(165deg,rgba(255,255,255,.9),rgba(255,255,255,0) 45%)}

/* ===== Ordnung und Ruhe ===== */
.c h3{font-size:.95rem;font-weight:700;letter-spacing:-.01em;margin-bottom:12px}
.li,.les{padding:12px 14px}
.c .sub{line-height:1.45}

/* Karten immer volle Breite, links bis rechts */
.g,.ana{grid-template-columns:1fr!important}
.hsec{margin:10px 4px 0;color:var(--mu);font-size:.8rem;letter-spacing:.08em;text-transform:uppercase;font-weight:700}
@media (min-width:600px) and (max-width:1100px){main{padding:20px 24px}.c{padding:18px}}
@media (min-width:1900px){html{font-size:22px}}
.c,.ana .c,.g>.c{width:100%;max-width:none!important;box-sizing:border-box}
@media (min-width:1100px){.g,.ana{gap:16px!important}}

/* Fächer bleiben einzelne Kästchen; Animationen */
.g:has(>.sc){grid-template-columns:repeat(auto-fill,minmax(160px,1fr))!important}
.g:has(>.sc) .c{width:auto}
.c,.li,.les,.sc,.chip,button,nav button{transition:transform .35s var(--e),background .3s,box-shadow .3s,border-color .3s,color .3s}
@media(hover:hover){.c:hover,.sc:hover,.les:hover,.li:hover{transform:translateY(-2px);box-shadow:var(--shadow)}}
.c:active,.sc:active,.les:active,.li:active,button:active{transform:scale(.98)}

/* Light-Mode Lesbarkeit, Fachkürzel, Geometrie */
html[data-theme=light] .hero{background:linear-gradient(135deg,color-mix(in srgb,var(--c) 92%,#000),color-mix(in srgb,var(--c) 78%,#0b1f3a))!important;border-color:transparent}
html[data-theme=light] .hero, html[data-theme=light] .hero *{color:#fff!important;text-shadow:0 1px 2px rgba(0,0,0,.35)}
html[data-theme=light] .hero .sub{opacity:.95}
.sc .ic{width:auto!important;min-width:46px;padding:0 10px;white-space:nowrap}
.pfoto summary::-webkit-details-marker{display:none}
.pfoto summary{padding:6px;color:var(--mu);font-size:.85rem}
.les{align-items:center}
.c>h3{margin-top:0}

/* Fixes: Pausenname, Notenverteilung, Foto-Menü */
.gr .gl{flex:1 1 160px!important;min-width:140px!important;width:auto!important;color:var(--tx)!important;background:var(--glass-2)!important;font-size:1rem}
.gr{flex-wrap:wrap}
.bar>div{background-image:none!important;border-radius:6px}
.pfoto .row{flex-wrap:wrap}

/* Passwort-Auge mittig, ohne Hintergrund */
.eye{top:50%!important;bottom:auto!important;transform:translateY(-50%);margin:0!important;background:transparent!important;box-shadow:none!important}

/* ---------- Schulausfall-Prognose (ausfall-core.js) ---------- */

/* KI als schwebender Kreis (stört nicht) */
#aiFab{position:fixed;right:16px;bottom:calc(env(safe-area-inset-bottom,0px) + 92px);width:56px;height:56px;border-radius:50%;border:1px solid var(--gbd);background:var(--gl);-webkit-backdrop-filter:blur(24px) saturate(180%);backdrop-filter:blur(24px) saturate(180%);box-shadow:inset 0 1px 0 var(--sp),0 10px 28px rgba(0,0,0,.28);display:grid;place-items:center;cursor:pointer;z-index:40;padding:0;animation:aiFloat 3.6s ease-in-out infinite;transition:opacity .25s}
#aiFab svg{width:28px;height:28px;overflow:visible;animation:aiGlow 2.4s ease-in-out infinite}
#aiFab path{animation:aiColor 2.4s ease-in-out infinite}
@keyframes aiFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
body:has(#ov.on) #aiFab,body:has(#chatP[style*="flex"]) #aiFab{opacity:0;pointer-events:none}

/* KI: Denk-Animation (Punkte einzeln), Anhänge, Datenschutz-Fuß */
.think .dots{display:inline-flex;gap:4px;margin-left:6px;vertical-align:middle}
.think .dots i{width:6px;height:6px;border-radius:50%;background:currentColor;display:inline-block;animation:dotUp 1.2s infinite ease-in-out}
.think .dots i:nth-child(2){animation-delay:.15s}.think .dots i:nth-child(3){animation-delay:.3s}
@keyframes dotUp{0%,60%,100%{transform:translateY(0);opacity:.35}30%{transform:translateY(-6px);opacity:1}}
.think .tx{transition:opacity .4s;opacity:1}
.chatBtn{flex:none;width:44px;border-radius:14px;border:1px solid rgba(127,127,127,.35);background:rgba(127,127,127,.12);font-size:1.1rem;cursor:pointer;color:inherit}
.chatBtn.rec{background:#ef4444;color:#fff;border-color:#ef4444;animation:xpulse 1s infinite}
.chatAtt{display:flex;gap:8px;flex-wrap:wrap;padding:0 12px 8px}
.attChip{display:inline-flex;align-items:center;gap:6px;padding:4px 6px;border-radius:12px;background:var(--glass-2);border:1px solid var(--gbd);font-size:.8rem}
.attChip img{width:48px;height:48px;object-fit:cover;border-radius:8px}
.attChip button{background:none;border:0;color:var(--mu);cursor:pointer;font-size:.9rem;padding:2px 4px}
.cm img{max-width:180px;border-radius:12px;display:block;margin-top:6px}
.chatI{flex-wrap:wrap}
.chatI textarea{min-width:0}
.legalF{margin:26px 0 12px;text-align:center;font-size:.8rem;color:var(--mu)}
.legalF button{background:none;border:0;color:var(--pr);font-weight:700;cursor:pointer;text-decoration:underline;font-size:.8rem}
/* Schulausfall-Prognose: Tageskästen immer sichtbar */

/* Schulausfall-Karten: eigene, in beiden Designs sichtbare Fläche */
.legalL{text-align:center;color:var(--mu);font-size:.8rem;line-height:1.5;margin:4px 0 2px}.lk{background:none;border:0;padding:0;color:var(--pr);text-decoration:underline;font:inherit;cursor:pointer}.legalTxt{text-align:left;line-height:1.6;color:var(--tx)}
.ico{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;vertical-align:middle}
#supBar{position:fixed;top:0;left:0;right:0;z-index:300;background:#16a34a;color:#fff;font-weight:700;font-size:.85rem;padding:9px 14px;padding-top:calc(9px + env(safe-area-inset-top,0px));text-align:center;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.2)}#supBar[hidden]{display:none}
.cd.fer:not(.s){background:color-mix(in srgb,var(--hc) 28%,transparent)}
.cd.feier:not(.s){background:color-mix(in srgb,#f43f5e 28%,transparent)}
.cd.fer.feier:not(.s){background:linear-gradient(135deg,color-mix(in srgb,var(--hc) 30%,transparent),color-mix(in srgb,#f43f5e 30%,transparent))}
.holHero{position:relative;overflow:hidden;text-align:center;background:linear-gradient(135deg,var(--c),color-mix(in srgb,var(--c) 45%,#0b1220))!important;border:0!important;color:#fff!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 24px 60px color-mix(in srgb,var(--c) 40%,transparent)!important}
.holHero>*{position:relative;z-index:1}
.holHero::after{content:"";position:absolute;inset:-40%;background:radial-gradient(circle,rgba(255,255,255,.22) 0,transparent 55%);animation:holGlow 7s ease-in-out infinite;pointer-events:none;z-index:0}
.holTxt{background:linear-gradient(100deg,#fff 0%,#fff 38%,#fde68a 50%,#fff 62%,#fff 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent!important;animation:holShine 3.6s linear infinite;font-size:clamp(2rem,7vmin,3.4rem);font-weight:800;letter-spacing:-.03em;line-height:1.1;padding-bottom:4px}
.holEmo{font-size:2.4rem;display:flex;gap:12px;justify-content:center;margin-bottom:8px}
.holEmo span{display:inline-block;animation:holBob 2.6s ease-in-out infinite}
.holEmo span:nth-child(2){animation-delay:.45s}
.holEmo span:nth-child(3){animation-delay:.9s}
.holHero small{color:#fffd!important}
@keyframes holShine{to{background-position:-250% 0}}
@keyframes holBob{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-8px) rotate(-6deg)}}
@keyframes holGlow{0%,100%{transform:translate(-10%,-6%)}50%{transform:translate(10%,6%)}}
@media (prefers-reduced-motion:reduce){.holHero::after,.holEmo span,.holTxt{animation:none!important}}


#wowOv{position:fixed;inset:0;z-index:420;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(3,7,18,.6);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);animation:wowFade .35s ease both}
#wowOv .wowBox{position:relative;max-width:380px;width:100%;text-align:center;padding:30px 24px 24px;border-radius:26px;background:var(--card,#fff);color:var(--tx,#0f172a);box-shadow:0 30px 80px rgba(0,0,0,.35);animation:wowPop .55s cubic-bezier(.2,1.3,.4,1) both;overflow:hidden}
#wowOv .wowHeart{font-size:64px;line-height:1;display:inline-block;animation:wowBeat 1.1s ease-in-out .6s infinite}
#wowOv h2{margin:14px 0 8px;font-size:1.5rem}
#wowOv p{margin:6px 0;line-height:1.5;color:var(--mu,#64748b)}
#wowOv .wowDays{font-size:2.4rem;font-weight:800;color:#2563eb;margin:10px 0 2px;animation:wowCount .8s ease .3s both}
#wowOv button{margin-top:18px;padding:12px 26px;border:0;border-radius:14px;background:#2563eb;color:#fff;font:inherit;font-weight:700;cursor:pointer}
#wowOv .wowFloat{position:absolute;bottom:-30px;font-size:22px;pointer-events:none;animation:wowUp 2.4s ease-out forwards}
@keyframes wowFade{from{opacity:0}to{opacity:1}}
@keyframes wowPop{from{opacity:0;transform:scale(.6) translateY(30px)}to{opacity:1;transform:none}}
@keyframes wowBeat{0%,100%{transform:scale(1)}15%{transform:scale(1.25)}30%{transform:scale(1)}45%{transform:scale(1.18)}60%{transform:scale(1)}}
@keyframes wowCount{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes wowUp{0%{opacity:0;transform:translateY(0)}20%{opacity:1}100%{opacity:0;transform:translateY(-260px) rotate(20deg)}}
@media (prefers-reduced-motion:reduce){#wowOv,#wowOv *{animation:none!important}}
#splash{position:fixed;inset:0;z-index:95;display:grid;place-items:center;background:var(--bg);font-size:clamp(2rem,8vmin,3.5rem);font-weight:800;letter-spacing:-.04em;text-align:center}
#splash .spBg{position:absolute;inset:0;pointer-events:none;color:var(--pr);opacity:.5}
#splash .spi{position:absolute;left:var(--x);top:var(--y);width:46px;height:46px;opacity:.16;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;animation:spFloat 8s ease-in-out var(--d) infinite}
#splash .spCard{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center}
@keyframes spFloat{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-16px) rotate(10deg)}}
@media (prefers-reduced-motion:reduce){#splash .spi{animation:none}}
/* Ladering: schlanker Verlauf statt dicker Rahmen, weicher Lauf */
#splash .xld i{position:relative;width:54px;height:54px;border:0;border-radius:50%;box-shadow:none;background:conic-gradient(from 0deg,transparent 0deg,color-mix(in srgb,var(--pr) 35%,transparent) 90deg,var(--pr) 260deg,transparent 360deg);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 4.5px),#000 calc(100% - 4px));mask:radial-gradient(farthest-side,transparent calc(100% - 4.5px),#000 calc(100% - 4px));filter:drop-shadow(0 0 10px color-mix(in srgb,var(--pr) 40%,transparent));animation:ringSpin 1.15s cubic-bezier(.55,.15,.45,.85) infinite}
@keyframes ringSpin{to{transform:rotate(360deg)}}
#splash .xld p{letter-spacing:.01em}
@media (prefers-reduced-motion:reduce){#splash .xld i{animation-duration:2.4s}}
/* Sheets liegen über dem Login und decken den ganzen Bildschirm, in Light und Dark */
body>#ov.ov{z-index:100}
/* Logo: passt sich dem aktuellen Design an */
.brandLogo{color:var(--tx)}
html[data-theme=light] .brandLogo{color:#0b1f3a}
html[data-theme=dark] .brandLogo{color:#eef4ff}
/* Klickbare Elemente: Text nicht markierbar, damit es sich wie Bedienelemente anfühlt */
button,a,summary,label,[data-a],.mrow,.chip,nav button,.tabs button,.li[data-a],.les[data-a],.row2[data-a],.hbar[data-a],.prog{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
/* Nächster-Schultag-Karte: alle Texte in der Schriftfarbe der Karte, damit sie auf der Fachfarbe lesbar sind */
.hero .sub,.hero small,.hero .sub *{color:inherit!important;opacity:.9}
/* Uhrzeitfelder bleiben in der Karte */
input[type=time]{width:100%;max-width:100%;min-width:0;box-sizing:border-box;font-size:1.05rem;padding:10px 12px;display:block}
.sh input[type=time]{max-width:100%}
/* Copyright-Hinweis unten, sehr hell */
#copyR{position:static;text-align:center;font-size:.6rem;letter-spacing:.02em;color:rgba(148,163,184,.55);padding:28px 0 6px;pointer-events:none}

/* ===== Registrierung: Schritte, Fächer-Auswahl, Zeitraster ===== */
.ob-pg{width:100%}
.ob-pg.in-r{animation:obInR .55s var(--e) both}.ob-pg.in-l{animation:obInL .55s var(--e) both}
@keyframes obInR{from{opacity:0;transform:translateX(38px)}to{opacity:1;transform:none}}
@keyframes obInL{from{opacity:0;transform:translateX(-38px)}to{opacity:1;transform:none}}
@keyframes pgUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.ob-steps{display:flex;gap:6px;justify-content:center;align-items:center;margin-bottom:8px}
.ob-steps i{display:block;width:30px;height:6px;border-radius:6px;background:var(--glass-2);transition:width .5s var(--e),background .5s}
.ob-steps i.done{background:var(--pr);opacity:.55}
.ob-steps i.on{width:58px;background:var(--gr);box-shadow:0 0 14px rgba(59,130,246,.5)}
.ob-kicker{font-size:.7rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--pr)}
.ob-t{margin:6px 0 4px}
.ob-bar{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:14px 0 6px;font-size:.86rem;color:var(--mu)}
.ob-bar b{color:var(--tx)}
.picks{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px;margin:6px 0 4px}
.pick{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:16px;border:2px solid var(--gbd);background:var(--glass-2);color:var(--tx);cursor:pointer;text-align:left;min-width:0;opacity:.5;filter:saturate(.3);transition:opacity .35s,filter .35s,border-color .35s,background .35s,box-shadow .35s,transform .35s var(--e);animation:pgUp .5s var(--e) both;animation-delay:calc(var(--i,0)*22ms)}
.pick .pk-ab{flex:none;min-width:40px;height:28px;padding:0 6px;border-radius:9px;display:grid;place-items:center;font-size:.76rem;font-weight:800;background:var(--c);color:var(--on,#0b1f3a)!important;-webkit-text-fill-color:var(--on,#0b1f3a)!important}
.pick .pk-nm{flex:1;min-width:0;font-size:.82rem;font-weight:700;line-height:1.2}
.pick .pk-ck{flex:none;width:22px;height:22px;border-radius:50%;border:2px solid var(--gbd);display:grid;place-items:center;font-size:.75rem;font-weight:800;color:transparent;transition:all .35s var(--e)}
.pick.on{opacity:1;filter:none;border-color:var(--c);background:color-mix(in srgb,var(--c) 20%,var(--glass-2));box-shadow:0 8px 22px color-mix(in srgb,var(--c) 40%,transparent)}
.pick.on .pk-ck{background:var(--c);border-color:var(--c);color:var(--on);transform:scale(1.08)}
.pick.pop{animation:pickPop .38s var(--e)}
@keyframes pickPop{0%{transform:scale(.92)}60%{transform:scale(1.05)}100%{transform:scale(1)}}
.modes{display:grid;gap:8px;margin:10px 0}
.mode{display:flex;flex-direction:column;align-items:flex-start;text-align:left;gap:3px;padding:14px;border-radius:18px;border:2px solid var(--gbd);background:var(--glass-2);color:var(--tx);cursor:pointer;transition:all .35s var(--e)}
.mode b{font-size:.95rem}.mode small{color:var(--mu);font-size:.8rem;line-height:1.4}
.mode.on{border-color:var(--pr);background:color-mix(in srgb,var(--pr) 14%,var(--glass-2));box-shadow:0 0 0 4px color-mix(in srgb,var(--pr) 18%,transparent)}
.gpreview{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px;max-height:220px;overflow:auto}
.gpreview[hidden]{display:none}
.gp{display:flex;justify-content:space-between;gap:6px;padding:7px 10px;border-radius:12px;background:var(--glass-2);font-size:.8rem;font-weight:700;animation:pgUp .45s var(--e) both;animation-delay:calc(var(--i,0)*40ms)}
.gp span:last-child{color:var(--mu);font-weight:600}
.gp.pz{background:transparent;border:1px dashed var(--gbd);color:var(--mu);font-weight:600}
.ob-nav{display:flex;gap:8px;margin-top:14px}.ob-nav>*{flex:1}
.bsec{background:var(--glass-2)!important;color:var(--tx);box-shadow:none}
.ob-done{width:72px;height:72px;border-radius:50%;margin:8px auto 4px;display:grid;place-items:center;font-size:2rem;font-weight:800;color:#fff;background:var(--gr);box-shadow:0 12px 30px rgba(59,130,246,.45);animation:popIn .6s var(--e) both}
@keyframes popIn{0%{transform:scale(.3);opacity:0}70%{transform:scale(1.08)}100%{transform:scale(1);opacity:1}}
.sumwrap{margin:10px 0 4px;display:flex;flex-wrap:wrap;justify-content:center;gap:4px}
.pill-s{display:inline-block;padding:5px 11px;border-radius:99px;background:var(--c);color:var(--on);font-weight:700;font-size:.8rem;animation:pgUp .45s var(--e) both;animation-delay:calc(var(--i,0)*35ms)}
/* Login-Formulare: Felder gestaffelt einblenden */
form.on>*{animation:pgUp .55s var(--e) both}
form.on>*:nth-child(2){animation-delay:.05s}form.on>*:nth-child(3){animation-delay:.1s}form.on>*:nth-child(4){animation-delay:.15s}form.on>*:nth-child(5){animation-delay:.2s}

/* ===== App-Tour ===== */
.tour{position:fixed;inset:0;z-index:750;display:flex;align-items:center;justify-content:center;padding:12px;padding-bottom:max(12px,env(safe-area-inset-bottom));pointer-events:none;opacity:0;transition:opacity .35s}
.tour.on{opacity:1}
.tour.tour-bot{align-items:flex-end;padding-top:12px}
.tour.tour-mid{align-items:center}
.tour.tour-top{align-items:flex-start;padding-top:max(12px,env(safe-area-inset-top))}
.tour-dim{position:fixed;inset:0;background:rgba(3,7,18,.42);pointer-events:none;z-index:750}
.tour-spot{position:fixed;border-radius:16px;border:2.5px solid #5aa9ff;box-shadow:0 0 0 3px rgba(90,169,255,.35),0 8px 28px rgba(59,130,246,.35);background:transparent;pointer-events:none;opacity:0;z-index:751;transition:opacity .3s,top .4s cubic-bezier(.16,1,.3,1),left .4s cubic-bezier(.16,1,.3,1),width .4s cubic-bezier(.16,1,.3,1),height .4s cubic-bezier(.16,1,.3,1)}
.tour-spot.on{opacity:1}
.tour-card{pointer-events:auto;position:relative;z-index:752;width:100%;max-width:560px;max-height:min(46dvh,440px);overflow:auto;padding:12px 14px 14px;border-radius:22px;background:var(--fb);border:1px solid var(--gbd);box-shadow:0 12px 40px rgba(0,0,0,.28);color:var(--tx);text-align:center;transform:translateY(16px) scale(.98);transition:transform .45s cubic-bezier(.16,1,.3,1),max-height .35s;-webkit-overflow-scrolling:touch}
.tour.on .tour-card{transform:none}
.tour.tour-bot .tour-card{border-radius:22px 22px 0 0;border-bottom:0;max-height:min(40dvh,380px);box-shadow:0 -8px 40px rgba(0,0,0,.28)}
.tour.tour-mid .tour-card{border-radius:22px;max-height:min(56dvh,520px)}
.tour-top{display:flex;align-items:center;gap:10px;margin-bottom:6px}
.tour-prog{flex:1;height:4px;border-radius:4px;background:var(--glass-2);overflow:hidden}
.tour-prog i{display:block;height:100%;width:0;background:var(--gr);border-radius:4px;transition:width .5s cubic-bezier(.16,1,.3,1)}
.tour-x{flex:none;width:36px;height:36px;border-radius:50%;border:0;background:var(--glass-2);color:var(--tx);font-size:1.05rem;font-weight:700;cursor:pointer;line-height:1}
.tour-stage{position:relative;min-height:0}
.tour-s{display:flex;flex-direction:column;align-items:center;gap:4px}
.tour-s h3{font-size:1.05rem;font-weight:800;letter-spacing:-.02em;margin-top:4px;color:var(--tx)}
.tour-s p{color:var(--mu);font-size:.82rem;line-height:1.45;max-width:460px;margin:0}
.tour-logo{width:min(180px,55%);margin:2px auto 4px;color:var(--tx)}
.tour-logo svg{width:100%;height:auto;display:block}
.tour-mock{width:100%;max-width:400px;margin:2px auto 0;text-align:left}
.tour-mock.appish{display:flex;flex-direction:column;gap:6px}
.tour-mock.grid2{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.tour-mock.days{gap:5px}
.tm-pill{display:inline-block;padding:5px 10px;border-radius:999px;background:var(--glass-2);border:1px solid var(--gbd);font-size:.72rem;font-weight:700;color:var(--mu)}
.tm-card{padding:8px 10px;border-radius:14px;background:var(--glass-2);border:1px solid var(--gbd)}
.tm-card small{display:block;color:var(--mu);font-size:.68rem;font-weight:700}
.tm-card b{display:block;margin-top:1px;font-size:.9rem;color:var(--tx)}
.tm-card span{display:block;margin-top:1px;color:var(--mu);font-size:.75rem}
.tm-card.ok{border-left:4px solid #4ade80}
.tm-sub{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:14px;border:1px solid var(--gbd);background:var(--glass-2);color:var(--tx);cursor:pointer;text-align:left;font:inherit}
.tm-sub i{width:30px;height:30px;border-radius:10px;display:grid;place-items:center;font-weight:800;font-size:.8rem;background:var(--c);color:#0b1f3a}
.tm-sub b{font-size:.8rem}
.tm-sub.pop,.tm-tip.pop,.tc.pop{transform:scale(.96);transition:transform .2s}
.tm-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:4px}
.tm-grid .th{text-align:center;font-size:.65rem;font-weight:700;color:var(--mu);padding:2px 0}
.tc{border:0;border-radius:9px;padding:8px 2px;font-weight:800;font-size:.72rem;background:color-mix(in srgb,var(--c) 85%,#fff);color:#0b1f3a;cursor:pointer}
.tm-tip{display:block;width:100%;text-align:left;padding:10px 12px;border-radius:14px;border:1px solid var(--gbd);background:var(--glass-2);color:var(--tx);cursor:pointer;font:inherit}
.tm-tip b{display:block;font-size:.86rem}
.tm-tip span{display:block;margin-top:2px;color:var(--mu);font-size:.75rem}
.tm-row{padding:9px 12px;border-radius:12px;background:var(--glass-2);border:1px solid var(--gbd);font-weight:700;font-size:.84rem;color:var(--tx)}
.tm-day{display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:12px;background:var(--glass-2);border:1px solid var(--gbd);border-left:4px solid var(--c);font-weight:700;font-size:.78rem;color:var(--tx)}
.tm-day i{width:8px;height:8px;border-radius:50%;background:var(--c);flex:none}
.okbig{display:grid;place-items:center;font-size:2.4rem;font-weight:900;color:#22c55e;padding:8px}
.tour-dots{display:flex;justify-content:center;gap:5px;margin:8px 0}
.tour-dots b{width:7px;height:7px;border-radius:7px;background:var(--gbd);cursor:pointer;transition:all .35s}
.tour-dots b.on{width:18px;background:var(--pr)}
.tour-nav{display:flex;gap:8px}.tour-nav>*{flex:1;padding:10px 12px!important;font-size:.9rem}
.tour-nav [data-tour="prev"]{visibility:hidden}
/* Handy: Karte max ~38% Höhe, damit Highlight oben sichtbar bleibt */
@media (max-width:600px){
  .tour{padding:10px}
  .tour-card{max-height:min(58dvh,480px);padding:12px 14px 14px;border-radius:20px}
  .tour.tour-bot .tour-card{max-height:min(42dvh,360px);border-radius:20px 20px 0 0}
  .tour.tour-mid .tour-card{max-height:min(56dvh,460px)}
  .tour-s h3{font-size:1.05rem}
  .tour-s p{font-size:.84rem;line-height:1.4}
  .tour-logo{width:min(160px,52%)}
  .tm-card b{font-size:.88rem}
  .tour-nav .btn{padding:12px 14px!important}
}
/* Querformat Handy: noch kompakter */
@media (orientation:landscape) and (max-height:500px){
  .tour{align-items:center;padding:8px}
  .tour-card{max-height:min(92dvh,100%);border-radius:18px;border-bottom:1px solid var(--gbd);width:min(520px,96vw)}
  .tour-s p{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .tour-logo{width:min(120px,40%);margin:0 auto}
  .tm-card span,.tm-tip span{display:none}
  .tour-mock.days .tm-day:nth-child(n+3){display:none}
}
/* Tablet / Desktop */
@media (min-width:700px){
  .tour{align-items:center;padding:20px}
  .tour-card{border-radius:24px;border-bottom:1px solid var(--gbd);max-height:min(70dvh,560px);padding:16px 18px 18px}
  .tour-s h3{font-size:1.2rem}
  .tour-s p{font-size:.9rem}
}
/* Datenschutz-Checkbox Registrierung */
.legalChk{display:flex;align-items:flex-start;gap:10px;text-align:left;font-size:.82rem;line-height:1.45;color:var(--mu);margin:4px 0 12px;cursor:pointer}
.legalChk input{width:18px;height:18px;margin-top:2px;flex:none;accent-color:var(--pr)}
.legalChk .lk{font-size:inherit}

</style>
<style>
html,body{background:var(--bg)!important;min-height:100%}
#app{padding-bottom:0!important}
</style>
<style>
@media (max-width:899px) and (orientation:portrait){
}
html,body{background:var(--bg)!important;margin:0;min-height:100%}
#app{padding-bottom:0!important}
main{padding-bottom:calc(120px + env(safe-area-inset-bottom,0px))!important}
</style>
<script>document.addEventListener("gesturestart",e=>e.preventDefault());document.addEventListener("touchmove",e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});</script>
<style>
:root{--card-dark:#131c33;--card-light:#ffffff}
.c::before,.sc::before,.c::after,.sc::after{display:none!important;content:none!important}
.c,.les,.li,.sc,.chip,.xev{background-image:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
html[data-theme=dark] .c,html[data-theme=dark] .les,html[data-theme=dark] .li,html[data-theme=dark] .sc{background:var(--card-dark)!important;color:#eef4ff!important;box-shadow:0 1px 0 rgba(255,255,255,.06) inset,0 10px 26px rgba(0,0,0,.25)!important}
html[data-theme=light] .c,html[data-theme=light] .les,html[data-theme=light] .li,html[data-theme=light] .sc{background:var(--card-light)!important;color:#0b1f3a!important;box-shadow:0 1px 0 #fff inset,0 10px 26px rgba(30,60,120,.10)!important}
html[data-theme=light] .sub,html[data-theme=light] .c .sub{color:#3f5a7e!important}
html[data-theme=light] .c h3{color:#0f5bd0!important}
</style>
<style>
.nbadge{position:absolute;top:2px;left:calc(50% + 8px);min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#ef4444;color:#fff;font-size:11px;font-weight:800;line-height:18px;text-align:center;z-index:2;box-shadow:0 0 0 2px var(--bg)}
</style>
<style>
html,body{height:100%;background:var(--bg)!important}
#app{top:0!important;right:0!important;bottom:0!important;left:0!important;height:auto!important;width:auto!important}
html[data-theme=light] .hero{background:linear-gradient(135deg,color-mix(in srgb,var(--c) 28%,#ffffff),#ffffff 85%)!important;color:#0b1f3a!important;border-color:var(--c)!important;box-shadow:0 14px 36px rgba(30,60,120,.12)!important}
html[data-theme=light] .hero small,html[data-theme=light] .hero .sub{color:#3f5a7e!important}
html[data-theme=dark] .hero{background:var(--c)!important;border-color:transparent!important;color:var(--on,#fff)!important}
</style>
<style>
.les i{min-width:20px;width:auto;padding-right:8px;white-space:nowrap;color:var(--c)!important;font-size:.95rem}
</style>

<style>
/* Fach-Kürzel, Stundennummern und Stundenplan-Felder: volle Fachfarbe als Plakette.
   Die Schriftfarbe wählt das Skript (--on) passend zur Helligkeit der Fachfarbe,
   der feine Ring (--ring) hebt weiße oder sehr helle Fächer vom Hintergrund ab. */
:root{--ring:rgba(255,255,255,.32)}
html[data-theme=light]{--ring:rgba(0,0,0,.22)}
html[data-theme=dark]{--ring:rgba(255,255,255,.32)}
.les i.bd,.sc .ic,.tt .cell,.pk-ab{background:var(--c)!important;color:var(--on,#0b1f3a)!important;-webkit-text-stroke:0;text-shadow:none!important;box-shadow:inset 0 0 0 1px var(--ring)!important}
.les i.bd{display:inline-grid;place-items:center;min-width:30px;height:30px;padding:0 6px;border-radius:10px;font-size:.9rem;font-weight:800;box-sizing:border-box;line-height:1}
.tt .cell{border-color:transparent!important}
.tt .cell small{color:inherit}
.les i.bd{justify-content:center;text-align:center;width:auto;margin:0;flex:none}
.les i.bd span{color:inherit!important;margin:0!important;font-size:inherit!important;font-weight:800;flex:none;text-align:center;line-height:1}
.les i.bd{display:flex;align-items:center;justify-content:center;height:30px;line-height:1;padding:0 6px;width:auto;min-width:30px}
/* Zahl in Kästchen: schwarz auf hellen, weiß auf dunklen Farben (rein per CSS aus --c) */
.les i.bd,.cell,.cell small{color:oklch(from var(--c) calc(1 - clamp(0, (l - 0.7) * 1000, 1)) 0 0)!important;-webkit-text-fill-color:currentColor!important;text-shadow:none!important}
</style>
<style>
:root{--grid:rgba(255,255,255,.16)}
html[data-theme=light]{--grid:rgba(15,30,60,.14)}
.ana .ax{stroke:var(--grid)}
.ana svg text{fill:var(--mu);font-size:11px}
.ana .row2 i,.hbar i{box-shadow:0 0 0 1px var(--ring)}
html[data-theme=light] .hero{background:var(--c)!important;color:var(--on,#fff)!important;border-color:transparent!important;box-shadow:inset 0 0 0 1px var(--ring)!important}
.hero *{color:var(--on,#fff)!important}
.hero small{opacity:.85}
html[data-theme=light] .hero *{color:inherit!important;text-shadow:none!important}
html[data-theme=light] .hero small,html[data-theme=light] .hero .sub{opacity:.9}
</style>
<style>
/* Navigation: ruhige Glas-Kapsel im iOS-Stil */
@media all{
  nav{height:66px;border-radius:33px!important;padding:5px!important;width:min(560px,calc(100% - 32px))!important;
    background:rgba(255,255,255,.5)!important;border:.5px solid rgba(255,255,255,.7)!important;
    -webkit-backdrop-filter:blur(28px) saturate(180%)!important;backdrop-filter:blur(28px) saturate(180%)!important;
    box-shadow:0 10px 32px rgba(15,30,60,.14),inset 0 .5px 0 rgba(255,255,255,.9)!important}
  html[data-theme=dark] nav{background:rgba(30,38,60,.55)!important;border-color:rgba(255,255,255,.14)!important;
    box-shadow:0 12px 36px rgba(0,0,0,.45),inset 0 .5px 0 rgba(255,255,255,.12)!important}
  nav .navThumb{top:5px!important;bottom:5px!important;border-radius:28px!important;
    background:rgba(255,255,255,.95)!important;box-shadow:0 2px 10px rgba(15,30,60,.12)!important}
}
</style>
<style>
/* Stärkerer Rand für helle Fächer in Balken */
:root{--ring-s:rgba(255,255,255,.5)}
html[data-theme=light]{--ring-s:rgba(0,0,0,.42)}
i[style*="border-radius:6px"][style*="width:"]{box-shadow:inset 0 0 0 1px var(--ring-s)}
.ana .row2 i,.hbar i{box-shadow:0 0 0 1px var(--ring-s)}
/* Profil: ruhige Liste statt blauer Balken */
.me .btn.w{background:var(--glass-2);color:var(--tx);box-shadow:none;border:0;border-radius:14px;justify-content:flex-start;text-align:left;padding:14px 16px;font-weight:600;font-size:.95rem;letter-spacing:0}
.me .btn.w + .btn.w{margin-top:2px}
.me .btn.w:active{background:var(--gbd)}
.me .btn.d.w{color:#e5484d;background:transparent}
.me .c{border-radius:18px;box-shadow:none}
.me .c b{font-size:.95rem}
</style>
<style>
/* Profil: aufgeräumte Gruppen */
.me{display:flex;flex-direction:column;gap:20px;padding:8px 2px 40px;text-align:left}
.mhead{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;padding:8px 0 6px}
.mavw img,.mav{width:96px;height:96px;border-radius:50%;object-fit:cover}
.mav{display:grid;place-items:center;font-size:2.4rem;background:var(--glass-2)}
.mfoto{font-size:.85rem;padding:7px 14px;margin-top:4px}
.mfotobox{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:6px}
.mgrp{display:flex;flex-direction:column;gap:6px}
.mgt{font-size:.74rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--mu);padding:0 14px}
.mbox{background:var(--glass-2);border-radius:16px;overflow:hidden}
.mrow{display:flex;align-items:center;gap:12px;width:100%;padding:12px 14px;border:0;background:none;color:var(--tx);font:inherit;font-size:.95rem;text-align:left;cursor:pointer;border-bottom:.5px solid var(--gbd);box-shadow:none;transform:none}
.mrow:last-child{border-bottom:0}
.mrow:active{background:var(--gbd)}
.mic{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:var(--glass);font-size:1rem;flex:none}
.mlab{flex:1;min-width:0}
.mchev{color:var(--mu);font-size:1.2rem;line-height:1}
.mb{position:static;margin-left:auto;transform:none;box-shadow:none}
.mrow.danger{color:#e5484d;justify-content:center;font-weight:600}
.mrow.danger .mlab{flex:none}
.mic{width:34px;height:34px;border-radius:11px;color:var(--pr);background:color-mix(in srgb,var(--pr) 16%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--pr) 30%,transparent);font-size:1rem}
html[data-theme=light] .mic{background:color-mix(in srgb,var(--pr) 11%,#fff);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--pr) 35%,transparent)}
.mic svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.mrow.danger .mic{display:none}
.mset{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;border-bottom:.5px solid var(--gbd)}
.mset select{width:auto;max-width:56%;margin:0}
.mbtns{display:flex;gap:8px;padding:10px}
.mbtns .btn{flex:1;font-size:.85rem;padding:10px 8px}
</style>
<style>
/* Dark Mode: Bereich oberhalb der App in gleichem Schwarz wie der Rest */
html{background:var(--bg)}
html::before{content:"";position:fixed;top:0;left:0;right:0;height:env(safe-area-inset-top,0px);background:var(--bg);z-index:2000;pointer-events:none}
/* Navigation: überall gleich wie am Handy, noch transparenter */
@media (orientation:landscape),(min-width:900px){
  #app{grid-template-columns:1fr!important}
}
</style>
<style>
/* Recap 2026: Reiter im Profil mit animiertem Verlauf */
.recapTab{display:block;width:100%;margin:0 0 16px;padding:18px 20px;border:0;border-radius:22px;color:#fff;font-weight:800;font-size:1.1rem;text-align:left;cursor:pointer;background:linear-gradient(120deg,#ff4d8d,#ff9f1c,#7c3aed,#22d3ee,#ff4d8d);background-size:300% 300%;animation:rcFlow 6s ease infinite;box-shadow:0 14px 40px rgba(124,58,237,.45),inset 0 1px 0 rgba(255,255,255,.4);position:relative;overflow:hidden}
.recapTab small{display:block;font-weight:600;opacity:.92;font-size:.82rem;margin-top:3px}
.recapTab::after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.35) 50%,transparent 65%);transform:translateX(-100%);animation:rcShine 3.2s ease-in-out infinite}
@keyframes rcFlow{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes rcShine{0%{transform:translateX(-100%)}60%,100%{transform:translateX(100%)}}
/* Story-Ansicht */
.rc{position:fixed;inset:0;z-index:400;display:none;flex-direction:column;color:#fff;background:linear-gradient(160deg,#0b0620,#2a0f4f 35%,#4a0f3a 60%,#06203a);background-size:300% 300%;animation:rcFlow 12s ease infinite;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)}
.rc.on{display:flex}
.rcBars{display:flex;gap:4px;padding:14px 14px 0;position:relative;z-index:3}
.rcBars i{flex:1;height:3px;border-radius:3px;background:rgba(255,255,255,.28);overflow:hidden}
.rcBars i b{display:block;height:100%;width:0;background:#fff}
.rcX{position:absolute;top:calc(env(safe-area-inset-top,0px) + 22px);right:14px;z-index:4;width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.18);color:#fff;font-size:1rem;cursor:pointer}
.rcBody{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px 28px;position:relative;z-index:1;pointer-events:none;overflow-y:auto}
.rcS{animation:up .7s var(--e) both;max-width:560px;width:100%;margin:auto;pointer-events:none}
.rcS .k{font-size:.95rem;font-weight:700;text-transform:uppercase;letter-spacing:.14em;opacity:.8}
.rcS .big{font-size:clamp(3.4rem,18vw,7rem);font-weight:900;line-height:1;margin:14px 0 10px;letter-spacing:-.03em;background:linear-gradient(120deg,#fff,#ffd6ea,#9ff0ff);-webkit-background-clip:text;background-clip:text;color:transparent;word-break:break-word}
.rcS .big.c{background:none;-webkit-background-clip:initial;background-clip:initial;color:var(--cc,#fff);text-shadow:0 0 40px currentColor}
.rcS .s{font-size:1.1rem;font-weight:600;opacity:.92;line-height:1.4}
.rcS .intro{font-size:clamp(3rem,15vw,6rem);font-weight:900;line-height:1;background:linear-gradient(120deg,#ff9f1c,#ff4d8d,#7c3aed,#22d3ee);background-size:300% 300%;animation:rcFlow 4s ease infinite;-webkit-background-clip:text;background-clip:text;color:transparent}
.rcL,.rcR{position:absolute;top:96px;bottom:0;width:50%;background:none;border:0;z-index:3;cursor:pointer;-webkit-tap-highlight-color:transparent}
.rcL{left:0}.rcR{right:0}
</style>
<style>
.rc::before{content:"";position:absolute;inset:-20%;background:radial-gradient(circle at 15% 25%,rgba(255,77,141,.45),transparent 40%),radial-gradient(circle at 85% 75%,rgba(34,211,238,.4),transparent 42%),radial-gradient(circle at 80% 15%,rgba(255,159,28,.35),transparent 35%);pointer-events:none}
.rcAv{width:104px;height:104px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 18px;box-shadow:0 0 0 4px rgba(255,255,255,.8),0 0 50px rgba(255,255,255,.5)}
.rcAvS{width:78px;height:78px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 14px;box-shadow:0 0 0 3px rgba(255,255,255,.8)}
.rcAvI{display:grid;place-items:center;font-size:2.6rem;font-weight:900;background:linear-gradient(135deg,#ff4d8d,#ff9f1c,#22d3ee);color:#fff}
.rcChipC{display:inline-block}
.chipC{display:inline-block;margin-top:14px;padding:8px 16px;border-radius:999px;font-weight:800;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.3);box-shadow:0 8px 22px rgba(0,0,0,.25)}
.rcRow{display:grid;grid-template-columns:minmax(0,38%) minmax(0,1fr) auto;gap:12px;align-items:center;margin:12px 0;text-align:left;font-weight:800;font-size:1rem}
.rcTr{height:14px;border-radius:10px;background:rgba(255,255,255,.14);overflow:hidden}
.rcTr i{display:block;height:100%;border-radius:10px;background:linear-gradient(90deg,var(--cc),#fff8);width:0;animation:rcGrow 1.1s var(--e) .25s forwards}
@keyframes rcGrow{to{width:var(--w)}}
.rcCols{display:flex;align-items:flex-end;gap:8px;height:min(170px,28vh);margin-top:20px}
.rcCols>div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:6px;font-weight:700;font-size:.8rem}
.rcCols i{width:100%;border-radius:10px 10px 4px 4px;background:var(--cc);height:0;animation:rcCol 1s var(--e) .2s forwards}
@keyframes rcCol{to{height:var(--h)}}
.rcCols small{font-size:.7rem;opacity:.85}
</style>
<style>
/* Recap: alle Geräte und Ausrichtungen */
.rc{width:100%;height:100%;height:100dvh;overflow:hidden}
.rcBars{z-index:4}
.rcX{z-index:5}
.rcS{max-width:min(560px,92vw)}
.rcS .big{font-size:clamp(2.6rem,min(16vw,11vh),7rem)}
.rcS .intro{font-size:clamp(2.6rem,min(14vw,10vh),6rem)}
.rcRow{font-size:clamp(.85rem,3.4vw,1rem);gap:clamp(6px,2vw,12px)}
@media (max-height:560px){
  .rcBody{padding:12px 20px}
  .rcAv{width:64px;height:64px;margin-bottom:8px}
  .rcRow{margin:6px 0}
  .rcCols{height:min(120px,24vh)}
}
@media (min-width:900px){
  .rcS{max-width:620px}
  .rcBody{padding:40px 60px}
}
@media (orientation:landscape) and (max-height:500px){
  .rcS .big{font-size:clamp(2rem,9vh,3.5rem)}
  .rcS .intro{font-size:clamp(2rem,9vh,3.5rem)}
}
</style>
<style>
/* Recap: Feinschliff für Handy */
.recapTab{margin:0 0 14px}
@media (max-width:600px){
  .recapTab{padding:16px;font-size:1.02rem;border-radius:20px}
  .rcBody{padding:16px 18px}
  .rcRow{grid-template-columns:minmax(0,36%) minmax(0,1fr) 46px;font-size:.9rem}
  .rcCols{gap:4px}
  .rcCols>div{font-size:.7rem}
  .rcCols>div span{font-size:.6rem!important}
  .rcS .s{font-size:clamp(.95rem,4vw,1.1rem)}
  .rcX{top:calc(env(safe-area-inset-top,0px) + 18px)}
}
</style>
<style>
.rcM{position:absolute;top:calc(env(safe-area-inset-top,0px) + 22px);left:14px;z-index:5;padding:8px 14px;border-radius:999px;border:0;background:rgba(255,255,255,.18);color:#fff;font-weight:700;font-size:.8rem;cursor:pointer}
</style>
<style>
.rcN{min-width:0;overflow-wrap:anywhere;hyphens:auto;line-height:1.15;text-shadow:0 1px 3px rgba(0,0,0,.45)}
.rcH{position:absolute;top:calc(env(safe-area-inset-top,0px) + 68px);left:14px;right:72px;z-index:5;font-size:.74rem;font-weight:700;line-height:1.3;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.5);pointer-events:none}
</style>
<style>
.exL{display:block;font-weight:700;margin:12px 0 5px;font-size:.9rem}
#exF,#exT,#exG,#exN,#exD{width:100%;padding:12px 14px;border-radius:12px;border:1px solid rgba(127,127,127,.35);background:rgba(127,127,127,.12);color:inherit;font-size:1rem;font-family:inherit}
.exTab{background:linear-gradient(120deg,#10b981,#22d3ee,#6366f1,#10b981)!important;background-size:300% 300%!important;box-shadow:0 14px 40px rgba(16,185,129,.4),inset 0 1px 0 rgba(255,255,255,.4)!important}
</style>
<style>
.chatTab{background:linear-gradient(120deg,#6366f1,#22d3ee,#a855f7,#6366f1)!important;background-size:300% 300%!important;box-shadow:0 14px 40px rgba(99,102,241,.4),inset 0 1px 0 rgba(255,255,255,.4)!important}
.chatP{position:fixed;inset:0;z-index:350;display:none;flex-direction:column;background:var(--bg)}
.chatH{display:flex;align-items:center;justify-content:space-between;padding:calc(env(safe-area-inset-top,0px) + 14px) 16px 12px;border-bottom:1px solid rgba(127,127,127,.2)}
.rcX2{width:36px;height:36px;border-radius:50%;border:0;background:rgba(127,127,127,.18);color:inherit;font-size:1rem;cursor:pointer}
.chatL{flex:1;overflow-y:auto;padding:12px 14px;display:flex;flex-direction:column}
.cm{max-width:82%;padding:10px 14px;border-radius:16px;margin:5px 0;white-space:pre-wrap;line-height:1.45;font-size:.95rem}
.cu{align-self:flex-end;background:linear-gradient(135deg,#6366f1,#22d3ee);color:#fff;border-bottom-right-radius:4px}
.ca{align-self:flex-start;background:rgba(127,127,127,.15);border-bottom-left-radius:4px}
.chatI{display:flex;gap:8px;padding:10px 12px calc(env(safe-area-inset-bottom,0px) + 10px);border-top:1px solid rgba(127,127,127,.2)}
.chatI textarea{flex:1;resize:none;padding:11px 13px;border-radius:14px;border:1px solid rgba(127,127,127,.35);background:rgba(127,127,127,.12);color:inherit;font:inherit;font-size:1rem}
.chatI .btn{padding:11px 16px}
</style>
<style>
.aiNav i{display:grid;place-items:center;height:34px;margin:0 auto 2px}
.aiNav svg{width:30px;height:30px;overflow:visible;animation:aiGlow 2.4s ease-in-out infinite}
.aiNav path{animation:aiColor 2.4s ease-in-out infinite}
@keyframes aiColor{0%,100%{fill:#a50000}50%{fill:#6366f1}}
@keyframes aiGlow{0%,100%{transform:scale(1);filter:drop-shadow(0 0 0 rgba(99,102,241,0))}50%{transform:scale(1.12);filter:drop-shadow(0 0 8px rgba(99,102,241,.8))}}
.aiNav{color:var(--pr)!important;font-weight:800!important}
.aiOpt{width:100%;text-align:left;padding:16px 18px;border-radius:18px;border:0;background:linear-gradient(135deg,#6366f1,#22d3ee,#a855f7,#6366f1);background-size:300% 300%;animation:rcFlow 6s ease infinite;color:#fff;cursor:pointer;display:flex;flex-direction:column;gap:4px;box-shadow:0 12px 30px rgba(99,102,241,.35);font-size:1rem}
.aiOpt small{opacity:.92;font-size:.85rem;font-weight:500}
</style>
<style id="pgReadable">
/* Prognose: feste, gut lesbare Farben in jedem Modus */
/* Kopfzeile ohne Kasten */
/* Popup (Stundenwerte): Text in jedem Modus lesbar */
html[data-theme=dark] .upd-p,html[data-theme=dark] .upd-p *{color:#eef4ff!important;-webkit-text-fill-color:#eef4ff!important}
html[data-theme=light] .upd-p,html[data-theme=light] .upd-p *{color:#0b1f3a!important;-webkit-text-fill-color:#0b1f3a!important}
/* Sheet (Popup): Text in jedem Modus lesbar */
html[data-theme=dark] .sh,html[data-theme=dark] .sh *:not(.bd):not(.bd *):not(.pk-ab):not(.pill-s):not(.ic):not(.pick *){color:#eef4ff!important;-webkit-text-fill-color:#eef4ff!important}
html[data-theme=dark] .sh .pk-ab,html[data-theme=dark] .sh .pill-s,html[data-theme=dark] .sh .ic{color:var(--on,#0b1f3a)!important;-webkit-text-fill-color:var(--on,#0b1f3a)!important}
html[data-theme=light] .sh,html[data-theme=light] .sh *:not(.bd):not(.bd *):not(.cell):not(.cell *):not(.hero *):not(.subchips *){color:#0b1f3a!important;-webkit-text-fill-color:#0b1f3a!important}
/* Stundentabelle und Diagramm: immer klar lesbar */
/* Ausklappbereich Stundenwerte: Titel und Symbol lesbar */
/* Uhrzeitfelder bleiben im Rahmen */
input[type=time]{min-width:0!important;max-width:100%!important;box-sizing:border-box}
.row{min-width:0}
.row input[type=time]{flex:1 1 0;width:auto}
/* Primär-Buttons im Popup: weiße Schrift auf Blau */
.sh .btn.w,.sh .btn.w *{color:#fff!important;-webkit-text-fill-color:#fff!important}
/* Body-Hintergrund einheitlich mit dem oberen Rand */
html,body{background:var(--bg,#050914)!important;background-image:none!important}
/* ===== Bottom-Navigation: schlichte Glas-Pill ===== */
nav{position:fixed!important;left:50%!important;right:auto!important;top:auto!important;bottom:calc(16px + env(safe-area-inset-bottom))!important;transform:translateX(-50%)!important;width:calc(100% - 32px)!important;max-width:400px!important;min-width:0!important;height:auto!important;margin:0!important;padding:8px 12px!important;display:flex!important;flex-direction:row!important;justify-content:space-around!important;align-items:center!important;gap:0!important;border-radius:999px!important;border:1px solid rgba(255,255,255,.8)!important;background:rgba(255,255,255,.72)!important;-webkit-backdrop-filter:blur(20px) saturate(180%)!important;backdrop-filter:blur(20px) saturate(180%)!important;box-shadow:0 8px 24px rgba(0,0,0,.08)!important;overflow:visible!important;z-index:50!important}
html[data-theme=dark] nav{background:rgba(28,28,32,.72)!important;border:1px solid rgba(255,255,255,.14)!important;box-shadow:0 8px 24px rgba(0,0,0,.35)!important}
nav button{position:relative!important;z-index:1!important;flex:1 1 0!important;width:auto!important;height:auto!important;min-width:0!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:3px!important;padding:6px 2px!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important;color:#5b6678!important;font-size:11px!important;font-weight:500!important;line-height:1.1!important;letter-spacing:0!important;transform:none!important;transition:color .2s!important}
html[data-theme=dark] nav button{color:#9aa6bd!important}
nav button.on{color:#0a7aff!important}
html[data-theme=dark] nav button.on{color:#ffffff!important}
nav button:hover,nav button:focus,nav button:focus-visible,nav button:active{background:none!important;box-shadow:none!important;outline:none!important;transform:none!important}
nav button i{font-style:normal!important;font-size:0!important;line-height:0!important;width:20px!important;height:20px!important;display:grid!important;place-items:center!important}
nav button i svg{width:20px!important;height:20px!important;display:block!important;stroke-width:1.5!important}
/* Liquid-Glass-Navigation: Leiste dezent, Tropfen glasklar, Bewegung per Physik-Schleife (JS) */
nav{overflow:visible!important;background:rgba(255,255,255,.04)!important;-webkit-backdrop-filter:blur(14px) saturate(160%)!important;backdrop-filter:blur(14px) saturate(160%)!important;border:1px solid rgba(255,255,255,.12)!important;box-shadow:0 16px 40px rgba(0,0,0,.55)!important;touch-action:pan-y}
html[data-theme=dark] nav{background:rgba(255,255,255,.04)!important}
.navThumb{display:block!important;position:absolute!important;top:6px!important;bottom:6px!important;left:0!important;width:0;height:auto!important;z-index:2!important;pointer-events:none!important;border-radius:999px!important;background:transparent!important;transition:none!important;transform-origin:50% 50%;will-change:transform,width;-webkit-backdrop-filter:contrast(1.18) brightness(1.22) saturate(180%)!important;backdrop-filter:contrast(1.18) brightness(1.22) saturate(180%)!important;border:1px solid rgba(255,255,255,.65)!important;box-shadow:0 8px 24px rgba(0,0,0,.45),inset 0 2px 2px rgba(255,255,255,.95),inset 0 -2px 3px rgba(255,255,255,.35),inset 4px 0 6px rgba(120,210,255,.35),inset -4px 0 6px rgba(255,140,220,.35)!important}
.navThumb::after{content:"";position:absolute;top:3px;left:14px;right:14px;height:35%;border-radius:999px;background:linear-gradient(180deg,rgba(255,255,255,.45),rgba(255,255,255,0));pointer-events:none}
html[data-theme=dark] .navThumb{-webkit-backdrop-filter:contrast(1.08) brightness(1.05)!important;backdrop-filter:contrast(1.08) brightness(1.05)!important;border-color:rgba(255,255,255,.28)!important;box-shadow:inset 0 2px 1px rgba(255,255,255,.4),inset 0 -1px 1px rgba(255,255,255,.12),inset 0 0 6px rgba(255,255,255,.08)!important}
nav button{position:relative;z-index:1}
.navblob{display:none!important}
#app{grid-template-columns:1fr!important;grid-template-rows:1fr!important}
/* Dark Mode: Wochentage, Chips und Icon-Buttons immer lesbar */
html[data-theme=dark] .chip,html[data-theme=dark] .tabs button:not(.on),html[data-theme=dark] .pg-root button.x,html[data-theme=dark] button.x{color:#eef4ff!important;-webkit-text-fill-color:#eef4ff!important}
html[data-theme=dark] .c h3 small,html[data-theme=dark] .wd,html[data-theme=dark] .plan-day,html[data-theme=dark] .dayhead{color:#dbe6ff!important}
html[data-theme=light] button.x{color:#0b1f3a}
/* Dark Mode: Wochentage und Buttons lesbar */
html[data-theme=dark] .mg small,html[data-theme=dark] th,html[data-theme=dark] .wk small,html[data-theme=dark] small.wd{color:#c7d4ee!important;-webkit-text-fill-color:#c7d4ee!important;opacity:1!important}
html[data-theme=dark] .btn.sec{color:#eef4ff!important;-webkit-text-fill-color:#eef4ff!important;background:rgba(255,255,255,.08)!important;border-color:rgba(255,255,255,.16)!important}
html[data-theme=dark] .btn.sec *{color:#eef4ff!important;-webkit-text-fill-color:#eef4ff!important}
/* Feiertage im Kalender deutlich markieren (rot) */
.cd.feier:not(.s){background:rgba(244,63,94,.38)!important;border-color:rgba(244,63,94,.7)!important}
html[data-theme=light] .cd.feier:not(.s){background:rgba(244,63,94,.22)!important}
.cd.feier:not(.s) span:first-child{color:#ffd1da!important;-webkit-text-fill-color:#ffd1da!important;font-weight:800}
html[data-theme=light] .cd.feier:not(.s) span:first-child{color:#9f1239!important;-webkit-text-fill-color:#9f1239!important}
/* Schulausfall-Prognose im hellen Modus: dunkle Schrift */
/* Sonne/Mond: je nach Modus per CSS umschalten (folgt data-theme der App) */
.tsw{position:relative;width:20px;height:20px;display:block}
.tsw>span{position:absolute;inset:0;display:grid;place-items:center}
.tsw .ti-sun{display:grid!important}
.tsw .ti-moon{display:none!important}
html[data-theme=dark] .tsw .ti-moon{display:grid!important}
html[data-theme=dark] .tsw .ti-sun{display:none!important}
.tsw svg{width:20px!important;height:20px!important;display:block!important}
.ti-l-dark{display:none}
html[data-theme=dark] .ti-l-dark{display:inline}
html[data-theme=dark] .ti-l-light{display:none}
/* Tour: nur das Popup ist glasig geblurrt, der Hintergrund bleibt klar */
.tour-dim{background:rgba(3,7,18,.10)!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
.tour-card{background:color-mix(in srgb,var(--fb) 72%,transparent)!important;-webkit-backdrop-filter:blur(16px) saturate(160%)!important;backdrop-filter:blur(16px) saturate(160%)!important}
/* Uhrzeitfelder: passen in den Rahmen (iPhone/iPad) */
input[type=time]{-webkit-appearance:none;appearance:none;width:100%;max-width:100%;min-width:0;height:40px;font-size:15px;padding:0 10px;box-sizing:border-box}
.mset input[type=time],.row input[type=time]{flex:1 1 0;width:auto}
.mav svg,.rcAvI svg{width:100%;height:100%;display:block}
</style>
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
        <defs>
  <pattern id="stripes" patternUnits="userSpaceOnUse" width="110" height="110" patternTransform="rotate(45)">
    <rect x="0" y="0" width="42" height="110" fill="#FFFFFF" fill-opacity=".92"/>
  </pattern>
</defs><symbol id="marc5us-logo-xmas" viewBox="-60 -450 3619 1318">


<!-- Weihnachtsbaumschmuck -->
<g transform="scale(1.3625)">
<line x1="150" y1="-330" x2="150" y2="-200" stroke="#B8860B" stroke-width="4"/><rect x="139" y="-204" width="21" height="18" rx="4" fill="#E6B422" stroke="#9A7000" stroke-width="3"/><circle cx="150" cy="-150" r="38" fill="#D62828" stroke="#8E0F18" stroke-width="5"/><path d="M120 -148 Q150 -163 180 -148" fill="none" stroke="#FFFFFF" stroke-opacity=".75" stroke-width="6" stroke-linecap="round"/><ellipse cx="135" cy="-167" rx="6" ry="10" transform="rotate(35 135 -167)" fill="#FFFFFF" fill-opacity=".8"/>
<line x1="520" y1="-330" x2="520" y2="-254" stroke="#B8860B" stroke-width="4"/><rect x="508" y="-258" width="24" height="18" rx="4" fill="#E6B422" stroke="#9A7000" stroke-width="3"/><circle cx="520" cy="-200" r="42" fill="#F5B800" stroke="#A87400" stroke-width="5"/><path d="M487 -198 Q520 -215 553 -198" fill="none" stroke="#FFFFFF" stroke-opacity=".75" stroke-width="6" stroke-linecap="round"/><ellipse cx="503" cy="-219" rx="7" ry="11" transform="rotate(35 503 -219)" fill="#FFFFFF" fill-opacity=".8"/>
<line x1="980" y1="-330" x2="980" y2="-186" stroke="#B8860B" stroke-width="4"/><rect x="970" y="-190" width="19" height="18" rx="4" fill="#E6B422" stroke="#9A7000" stroke-width="3"/><circle cx="980" cy="-140" r="34" fill="#2F7FD1" stroke="#17457A" stroke-width="5"/><path d="M953 -138 Q980 -152 1007 -138" fill="none" stroke="#FFFFFF" stroke-opacity=".75" stroke-width="6" stroke-linecap="round"/><ellipse cx="966" cy="-155" rx="5" ry="9" transform="rotate(35 966 -155)" fill="#FFFFFF" fill-opacity=".8"/>
<line x1="2000" y1="-330" x2="2000" y2="-242" stroke="#B8860B" stroke-width="4"/><rect x="1989" y="-246" width="22" height="18" rx="4" fill="#E6B422" stroke="#9A7000" stroke-width="3"/><circle cx="2000" cy="-190" r="40" fill="#2FA84F" stroke="#145C2A" stroke-width="5"/><path d="M1969 -188 Q2000 -204 2031 -188" fill="none" stroke="#FFFFFF" stroke-opacity=".75" stroke-width="6" stroke-linecap="round"/><ellipse cx="1984" cy="-208" rx="6" ry="10" transform="rotate(35 1984 -208)" fill="#FFFFFF" fill-opacity=".8"/>
<line x1="2250" y1="-330" x2="2250" y2="-178" stroke="#B8860B" stroke-width="4"/><rect x="2240" y="-182" width="20" height="18" rx="4" fill="#E6B422" stroke="#9A7000" stroke-width="3"/><circle cx="2250" cy="-130" r="36" fill="#D62828" stroke="#8E0F18" stroke-width="5"/><path d="M2222 -128 Q2250 -143 2278 -128" fill="none" stroke="#FFFFFF" stroke-opacity=".75" stroke-width="6" stroke-linecap="round"/><ellipse cx="2236" cy="-146" rx="6" ry="9" transform="rotate(35 2236 -146)" fill="#FFFFFF" fill-opacity=".8"/>
<line x1="2480" y1="-330" x2="2480" y2="-252" stroke="#B8860B" stroke-width="4"/><rect x="2469" y="-256" width="22" height="18" rx="4" fill="#E6B422" stroke="#9A7000" stroke-width="3"/><circle cx="2480" cy="-200" r="40" fill="#F5B800" stroke="#A87400" stroke-width="5"/><path d="M2449 -198 Q2480 -214 2511 -198" fill="none" stroke="#FFFFFF" stroke-opacity=".75" stroke-width="6" stroke-linecap="round"/><ellipse cx="2464" cy="-218" rx="6" ry="10" transform="rotate(35 2464 -218)" fill="#FFFFFF" fill-opacity=".8"/>
</g>
<!-- 5 und Balken: Zuckerstangen-Look -->
<path d="M3498 0 L2096 0 L2096 355 L2272 355 L2313 359 L2340 365 L2362 373 L2378 381 L2402 398 L2415 411 L2429 430 L2439 449 L2446 468 L2452 498 L2452 539 L2446 569 L2439 589 L2430 607 L2413 631 L2394 650 L2380 661 L2352 677 L2334 684 L2315 689 L2282 694 L2247 696 L0 696 L0 807 L2323 807 L2349 802 L2378 794 L2402 785 L2445 763 L2468 747 L2490 728 L2506 711 L2526 685 L2540 662 L2550 642 L2559 620 L2570 584 L2575 558 L2578 531 L2578 485 L2575 459 L2569 431 L2561 406 L2554 389 L2538 359 L2519 333 L2497 310 L2461 283 L2429 266 L2412 259 L2384 250 L2358 244 L2323 239 L2219 239 L2219 117 L3498 117Z" fill="#C8102E" fill-rule="evenodd"/>
<path d="M3498 0 L2096 0 L2096 355 L2272 355 L2313 359 L2340 365 L2362 373 L2378 381 L2402 398 L2415 411 L2429 430 L2439 449 L2446 468 L2452 498 L2452 539 L2446 569 L2439 589 L2430 607 L2413 631 L2394 650 L2380 661 L2352 677 L2334 684 L2315 689 L2282 694 L2247 696 L0 696 L0 807 L2323 807 L2349 802 L2378 794 L2402 785 L2445 763 L2468 747 L2490 728 L2506 711 L2526 685 L2540 662 L2550 642 L2559 620 L2570 584 L2575 558 L2578 531 L2578 485 L2575 459 L2569 431 L2561 406 L2554 389 L2538 359 L2519 333 L2497 310 L2461 283 L2429 266 L2412 259 L2384 250 L2358 244 L2323 239 L2219 239 L2219 117 L3498 117Z" fill="url(#stripes)" fill-rule="evenodd"/>
<!-- Buchstaben: Schneeweiss -->
<path d="M3030 595 L3030 602 L3265 602 L3267 590 L3072 590 L3041 543 L3038 542Z M1556 424 L1542 424 L1542 503 L1544 503Z M1329 219 L1405 219 L1408 206 L1331 205Z M870 219 L947 219 L949 205 L873 205Z M3089 186 L3082 227 L3044 502 L3293 502 L3294 503 L3279 612 L3277 620 L3027 620 L3013 719 L3358 720 L3403 412 L3403 403 L3154 403 L3153 401 L3165 314 L3170 285 L3420 285 L3422 280 L3434 195 L3434 186Z M2672 186 L2596 720 L2942 720 L3018 186 L2922 187 L2862 617 L2860 620 L2706 619 L2767 187Z M1635 20 L1552 554 L1883 554 L1898 455 L1673 454 L1724 120 L1726 118 L1950 118 L1966 20Z M1177 20 L1094 554 L1199 554 L1231 346 L1234 336 L1369 336 L1370 554 L1475 554 L1475 337 L1508 336 L1510 332 L1558 20Z M1266 119 L1436 118 L1436 131 L1419 236 L1250 237 L1249 231Z M719 20 L639 528 L636 554 L741 554 L774 338 L776 336 L944 336 L944 346 L912 554 L1016 554 L1100 20Z M808 119 L978 118 L979 123 L961 236 L791 237 L791 229Z M103 20 L21 541 L20 554 L125 554 L192 120 L194 118 L312 119 L244 554 L334 554 L401 120 L403 118 L521 119 L453 554 L558 554 L641 20Z" fill="#FFFFFF" fill-rule="evenodd"/>
<!-- Schatten und Konturen: Tannengruen -->
<path d="M2332 804 L2322 805 L2322 807 L2332 806Z M2334 803 L2334 805 L2337 805 L2337 803Z M2467 746 L2465 746 L2463 749 L2461 749 L2456 754 L2454 754 L2444 762 L2440 763 L2439 765 L2407 781 L2376 793 L2339 802 L2339 804 L2373 796 L2408 783 L2434 770 L2440 765 L2447 762 L2448 760 L2452 759 L2457 754 L2466 749Z M2478 737 L2476 737 L2472 742 L2470 742 L2469 745 L2475 742 L2478 739Z M2489 727 L2487 727 L2481 733 L2481 735 L2483 735 L2489 729Z M2503 713 L2501 713 L2495 719 L2495 721 L2497 721 L2503 715Z M2517 696 L2514 697 L2514 699 L2505 708 L2505 710 L2507 710 L2510 707 L2510 705 L2514 702Z M0 807 L2 697 L2248 697 L2248 695 L0 695Z M2261 694 L2261 696 L2272 696 L2272 694Z M2277 693 L2277 695 L2284 695 L2284 693Z M2288 692 L2288 694 L2293 694 L2293 692Z M2296 691 L2296 693 L2300 693 L2300 691Z M2302 690 L2302 692 L2306 692 L2306 690Z M2392 652 L2390 652 L2387 656 L2385 656 L2383 659 L2381 659 L2371 667 L2351 677 L2329 685 L2308 689 L2308 691 L2329 687 L2354 678 L2382 662 L2384 659 L2390 656Z M2399 646 L2397 646 L2394 649 L2394 651 L2396 651 L2399 648Z M2570 583 L2568 583 L2564 600 L2549 640 L2535 668 L2533 669 L2532 673 L2530 674 L2527 681 L2522 686 L2518 694 L2520 694 L2520 692 L2523 690 L2525 685 L2531 678 L2532 674 L2537 668 L2550 643 L2562 613Z M2573 569 L2571 569 L2569 581 L2571 581Z M2572 563 L2572 567 L2574 567 L2574 563Z M2573 557 L2573 561 L2575 561 L2575 557Z M2450 556 L2448 556 L2442 580 L2427 612 L2425 613 L2421 621 L2418 623 L2418 625 L2414 628 L2414 630 L2408 635 L2408 637 L2410 637 L2414 633 L2414 631 L2418 628 L2418 626 L2421 624 L2421 622 L2424 620 L2427 613 L2431 609 L2442 586Z M2574 550 L2574 555 L2576 555 L2576 550Z M2449 550 L2449 554 L2451 554 L2451 550Z M2450 543 L2450 548 L2452 548 L2452 543Z M2575 542 L2575 547 L2577 547 L2577 542Z M2451 535 L2451 541 L2453 541 L2453 535Z M2576 530 L2576 538 L2578 538 L2578 530Z M2452 508 L2452 529 L2454 529 L2454 508Z M2451 496 L2451 502 L2453 502 L2453 496Z M2577 494 L2577 523 L2579 523 L2579 494Z M2450 489 L2450 493 L2452 493 L2452 489Z M2576 479 L2576 486 L2578 486 L2578 479Z M2575 470 L2575 475 L2577 475 L2577 470Z M2574 463 L2574 468 L2576 468 L2576 463Z M2573 457 L2573 460 L2575 460 L2575 457Z M2572 451 L2572 455 L2574 455 L2574 451Z M2570 442 L2571 449 L2573 449 L2572 442Z M2417 413 L2417 415 L2421 418 L2421 420 L2424 422 L2429 432 L2431 433 L2439 450 L2446 470 L2449 487 L2451 487 L2447 466 L2440 447 L2424 419 L2421 417 L2419 413Z M2402 397 L2402 399 L2414 411 L2416 411 L2416 409 L2404 397Z M2317 359 L2317 361 L2338 365 L2363 374 L2377 381 L2390 390 L2392 390 L2393 392 L2395 392 L2398 396 L2400 396 L2400 394 L2393 390 L2391 387 L2364 372 L2342 364Z M2311 358 L2311 360 L2315 360 L2315 358Z M2303 357 L2303 359 L2308 359 L2308 357Z M2295 356 L2295 358 L2300 358 L2300 356Z M2282 355 L2282 357 L2290 357 L2290 355Z M2258 354 L2258 356 L2276 356 L2276 354Z M2529 348 L2529 350 L2537 360 L2538 364 L2540 365 L2554 393 L2566 426 L2569 440 L2571 440 L2566 419 L2555 390 L2539 360 L2537 359 L2531 348Z M2518 334 L2518 336 L2522 339 L2525 345 L2528 346 L2528 344 L2525 342 L2522 336Z M2512 327 L2512 329 L2515 332 L2517 332 L2517 330 L2514 327Z M2485 301 L2487 305 L2489 305 L2494 311 L2496 311 L2496 309 L2492 305Z M2367 246 L2367 248 L2396 255 L2427 267 L2450 278 L2451 280 L2467 290 L2471 291 L2473 294 L2475 294 L2477 297 L2483 300 L2482 297 L2480 297 L2478 294 L2476 294 L2474 291 L2472 291 L2462 283 L2428 265 L2396 253Z M2352 243 L2352 245 L2365 247 L2365 245Z M2346 242 L2346 244 L2350 244 L2350 242Z M2339 241 L2339 243 L2344 243 L2344 241Z M2331 240 L2331 242 L2336 242 L2336 240Z M2322 239 L2322 241 L2328 241 L2328 239Z M2659 166 L2578 731 L2578 741 L2622 807 L3002 807 L3007 767 L3009 763 L3038 807 L3418 807 L3468 452 L3423 384 L3228 384 L3227 381 L3228 375 L3230 373 L3479 373 L3498 244 L3498 233 L3453 166 L3075 166 L3070 206 L3068 212 L3037 166 L2910 166 L2849 597 L2847 601 L2780 600 L2832 234 L2787 166Z M3031 597 L3039 546 L3042 548 L3070 591 L3265 592 L3265 599 L3263 601 L3032 601Z M3091 187 L3433 188 L3421 278 L3418 284 L3168 284 L3152 404 L3402 405 L3358 717 L3356 719 L3016 719 L3014 717 L3027 625 L3029 621 L3279 621 L3295 501 L3045 500 L3089 189Z M2674 187 L2764 187 L2766 189 L2710 578 L2705 621 L2862 621 L2923 189 L2925 187 L3017 188 L2942 716 L2940 719 L2597 718 L2672 192Z M1265 117 L1247 238 L1420 238 L1439 117Z M1330 217 L1331 209 L1333 206 L1406 207 L1405 216 L1403 218Z M807 117 L789 238 L962 238 L980 125 L980 117Z M872 217 L873 208 L875 206 L948 207 L947 215 L945 218Z M3498 115 L2217 116 L2217 240 L2318 240 L2318 238 L2219 237 L2220 118 L3498 118Z M2095 0 L2095 355 L2097 355 L2097 0Z M0 565 L1 577 L49 642 L190 642 L257 210 L259 207 L279 207 L280 211 L226 553 L224 575 L273 642 L399 642 L464 222 L468 206 L488 206 L489 211 L435 553 L433 575 L482 642 L623 642 L629 599 L631 597 L664 642 L805 642 L838 430 L840 425 L914 426 L891 568 L891 575 L940 642 L1082 642 L1089 598 L1093 601 L1123 642 L1263 642 L1298 425 L1353 426 L1353 575 L1402 642 L1543 642 L1544 592 L1581 642 L1948 641 L1968 512 L1968 503 L1919 435 L1756 435 L1755 429 L1789 210 L1791 206 L2015 206 L2036 45 L1988 0 L1621 0 L1615 41 L1613 46 L1580 0 L1163 0 L1155 46 L1121 0 L704 0 L697 45 L694 43 L663 0 L89 0Z M1553 425 L1554 431 L1544 489 L1543 426Z M1637 21 L1964 22 L1950 115 L1948 117 L1723 118 L1671 456 L1896 456 L1897 457 L1881 553 L1553 552Z M1179 21 L1557 22 L1509 330 L1506 335 L1474 335 L1473 553 L1371 552 L1371 335 L1232 335 L1198 552 L1096 552 L1170 78 L1173 51Z M721 21 L1099 22 L1016 551 L1014 553 L913 552 L946 335 L774 335 L740 552 L637 552 L712 76 L719 24Z M105 21 L640 22 L558 550 L556 553 L454 552 L522 117 L400 118 L338 523 L332 553 L245 552 L313 117 L192 117 L124 552 L21 552 L102 33Z" fill="#0E4D2B" fill-rule="evenodd"/>
<!-- Schnee -->
<path d="M92 23 Q122 -27 151 7 Q190 -18 230 7 Q268 -24 305 7 Q344 -29 382 7 Q410 -16 439 7 Q466 -27 494 7 Q527 -14 560 7 Q592 -23 623 7 Q638 -22 652 7 L652 23 Q622 58 592 23 Q560 56 528 23 Q509 57 490 23 Q459 67 428 23 Q406 71 383 23 Q351 58 319 23 Q296 74 273 23 Q248 62 222 23 Q191 69 160 23 Q140 52 121 23 Q106 45 92 23 Z" transform="translate(0,7)" fill="#BFE0F5"/><path d="M92 23 Q122 -27 151 7 Q190 -18 230 7 Q268 -24 305 7 Q344 -29 382 7 Q410 -16 439 7 Q466 -27 494 7 Q527 -14 560 7 Q592 -23 623 7 Q638 -22 652 7 L652 23 Q622 58 592 23 Q560 56 528 23 Q509 57 490 23 Q459 67 428 23 Q406 71 383 23 Q351 58 319 23 Q296 74 273 23 Q248 62 222 23 Q191 69 160 23 Q140 52 121 23 Q106 45 92 23 Z" fill="#FFFFFF" stroke="#9ACBEA" stroke-width="4" stroke-linejoin="round"/><path d="M707 23 Q750 -19 794 7 Q836 -24 878 7 Q918 -14 957 7 Q998 -19 1039 7 Q1075 -20 1111 7 L1111 23 Q1080 63 1048 23 Q1024 58 999 23 Q977 73 955 23 Q937 61 919 23 Q899 55 879 23 Q861 73 843 23 Q814 79 785 23 Q762 57 740 23 Q724 65 707 23 Z" transform="translate(0,7)" fill="#BFE0F5"/><path d="M707 23 Q750 -19 794 7 Q836 -24 878 7 Q918 -14 957 7 Q998 -19 1039 7 Q1075 -20 1111 7 L1111 23 Q1080 63 1048 23 Q1024 58 999 23 Q977 73 955 23 Q937 61 919 23 Q899 55 879 23 Q861 73 843 23 Q814 79 785 23 Q762 57 740 23 Q724 65 707 23 Z" fill="#FFFFFF" stroke="#9ACBEA" stroke-width="4" stroke-linejoin="round"/><path d="M1166 23 Q1196 -24 1225 7 Q1255 -18 1285 7 Q1322 -22 1359 7 Q1404 -26 1448 7 Q1491 -14 1534 7 Q1552 -29 1569 7 L1569 23 Q1538 56 1507 23 Q1478 69 1450 23 Q1426 59 1402 23 Q1377 53 1352 23 Q1334 48 1316 23 Q1288 56 1260 23 Q1234 81 1207 23 Q1186 77 1166 23 Z" transform="translate(0,7)" fill="#BFE0F5"/><path d="M1166 23 Q1196 -24 1225 7 Q1255 -18 1285 7 Q1322 -22 1359 7 Q1404 -26 1448 7 Q1491 -14 1534 7 Q1552 -29 1569 7 L1569 23 Q1538 56 1507 23 Q1478 69 1450 23 Q1426 59 1402 23 Q1377 53 1352 23 Q1334 48 1316 23 Q1288 56 1260 23 Q1234 81 1207 23 Q1186 77 1166 23 Z" fill="#FFFFFF" stroke="#9ACBEA" stroke-width="4" stroke-linejoin="round"/><path d="M1624 23 Q1664 -19 1703 7 Q1730 -16 1757 7 Q1794 -27 1831 7 Q1866 -16 1902 7 Q1940 -15 1977 7 L1977 23 Q1958 59 1939 23 Q1913 46 1887 23 Q1870 59 1852 23 Q1820 51 1788 23 Q1760 53 1732 23 Q1706 78 1679 23 Q1658 56 1636 23 Z" transform="translate(0,7)" fill="#BFE0F5"/><path d="M1624 23 Q1664 -19 1703 7 Q1730 -16 1757 7 Q1794 -27 1831 7 Q1866 -16 1902 7 Q1940 -15 1977 7 L1977 23 Q1958 59 1939 23 Q1913 46 1887 23 Q1870 59 1852 23 Q1820 51 1788 23 Q1760 53 1732 23 Q1706 78 1679 23 Q1658 56 1636 23 Z" fill="#FFFFFF" stroke="#9ACBEA" stroke-width="4" stroke-linejoin="round"/><path d="M2661 189 Q2686 147 2712 173 Q2744 141 2776 173 L2778 189 Q2756 211 2734 189 Q2706 219 2678 189 Z" transform="translate(0,7)" fill="#BFE0F5"/><path d="M2661 189 Q2686 147 2712 173 Q2744 141 2776 173 L2778 189 Q2756 211 2734 189 Q2706 219 2678 189 Z" fill="#FFFFFF" stroke="#9ACBEA" stroke-width="4" stroke-linejoin="round"/><path d="M2911 189 Q2954 142 2998 173 Q3014 150 3029 173 L3029 189 Q2997 211 2965 189 Q2944 244 2922 189 Z" transform="translate(0,7)" fill="#BFE0F5"/><path d="M2911 189 Q2954 142 2998 173 Q3014 150 3029 173 L3029 189 Q2997 211 2965 189 Q2944 244 2922 189 Z" fill="#FFFFFF" stroke="#9ACBEA" stroke-width="4" stroke-linejoin="round"/><path d="M3077 189 Q3117 153 3157 173 Q3200 137 3242 173 Q3282 152 3322 173 Q3355 151 3388 173 Q3416 138 3445 173 L3445 189 Q3422 238 3400 189 Q3376 229 3352 189 Q3324 225 3296 189 Q3268 240 3239 189 Q3218 241 3197 189 Q3170 219 3143 189 Q3124 228 3104 189 Q3090 242 3077 189 Z" transform="translate(0,7)" fill="#BFE0F5"/><path d="M3077 189 Q3117 153 3157 173 Q3200 137 3242 173 Q3282 152 3322 173 Q3355 151 3388 173 Q3416 138 3445 173 L3445 189 Q3422 238 3400 189 Q3376 229 3352 189 Q3324 225 3296 189 Q3268 240 3239 189 Q3218 241 3197 189 Q3170 219 3143 189 Q3124 228 3104 189 Q3090 242 3077 189 Z" fill="#FFFFFF" stroke="#9ACBEA" stroke-width="4" stroke-linejoin="round"/><path d="M2492 12 Q2525 -34 2558 -4 Q2589 -31 2620 -4 Q2651 -27 2682 -4 Q2716 -39 2750 -4 Q2792 -31 2835 -4 Q2864 -40 2894 -4 Q2919 -32 2944 -4 Q2970 -39 2995 -4 Q3026 -30 3056 -4 Q3097 -36 3138 -4 Q3168 -34 3199 -4 Q3234 -27 3269 -4 Q3296 -32 3324 -4 Q3366 -39 3408 -4 Q3440 -31 3471 -4 L3488 12 Q3468 42 3448 12 Q3430 50 3412 12 Q3384 73 3356 12 Q3325 66 3294 12 Q3268 72 3241 12 Q3223 44 3205 12 Q3175 51 3145 12 Q3116 59 3088 12 Q3058 43 3027 12 Q3008 74 2990 12 Q2966 43 2942 12 Q2910 72 2879 12 Q2860 55 2842 12 Q2818 78 2794 12 Q2765 73 2736 12 Q2718 60 2699 12 Q2668 71 2636 12 Q2618 63 2601 12 Q2572 75 2543 12 Q2518 76 2492 12 Z" transform="translate(0,7)" fill="#BFE0F5"/><path d="M2492 12 Q2525 -34 2558 -4 Q2589 -31 2620 -4 Q2651 -27 2682 -4 Q2716 -39 2750 -4 Q2792 -31 2835 -4 Q2864 -40 2894 -4 Q2919 -32 2944 -4 Q2970 -39 2995 -4 Q3026 -30 3056 -4 Q3097 -36 3138 -4 Q3168 -34 3199 -4 Q3234 -27 3269 -4 Q3296 -32 3324 -4 Q3366 -39 3408 -4 Q3440 -31 3471 -4 L3488 12 Q3468 42 3448 12 Q3430 50 3412 12 Q3384 73 3356 12 Q3325 66 3294 12 Q3268 72 3241 12 Q3223 44 3205 12 Q3175 51 3145 12 Q3116 59 3088 12 Q3058 43 3027 12 Q3008 74 2990 12 Q2966 43 2942 12 Q2910 72 2879 12 Q2860 55 2842 12 Q2818 78 2794 12 Q2765 73 2736 12 Q2718 60 2699 12 Q2668 71 2636 12 Q2618 63 2601 12 Q2572 75 2543 12 Q2518 76 2492 12 Z" fill="#FFFFFF" stroke="#9ACBEA" stroke-width="4" stroke-linejoin="round"/>
<!-- Deko -->
<g transform="scale(1.3625)">
<g transform="translate(330,548) scale(0.95)">
  <path d="M0 0 C-30 -40 -90 -40 -110 -10 C-80 -5 -70 20 -40 12 C-30 28 -5 22 0 0Z" fill="#1E8A3C" stroke="#0B4A22" stroke-width="5" stroke-linejoin="round"/>
  <path d="M0 0 C30 -40 90 -40 110 -10 C80 -5 70 20 40 12 C30 28 5 22 0 0Z" fill="#26A04A" stroke="#0B4A22" stroke-width="5" stroke-linejoin="round"/>
  <g fill="#E31B2D" stroke="#7A0A14" stroke-width="4"><circle cx="-14" cy="-6" r="17"/><circle cx="16" cy="-8" r="17"/><circle cx="0" cy="-26" r="17"/></g>
  <g fill="#FFFFFF" opacity=".8"><circle cx="-19" cy="-12" r="4"/><circle cx="11" cy="-14" r="4"/><circle cx="-5" cy="-32" r="4"/></g>
</g>
<g transform="translate(930,548) scale(0.95)">
  <path d="M0 0 C-30 -40 -90 -40 -110 -10 C-80 -5 -70 20 -40 12 C-30 28 -5 22 0 0Z" fill="#1E8A3C" stroke="#0B4A22" stroke-width="5" stroke-linejoin="round"/>
  <path d="M0 0 C30 -40 90 -40 110 -10 C80 -5 70 20 40 12 C30 28 5 22 0 0Z" fill="#26A04A" stroke="#0B4A22" stroke-width="5" stroke-linejoin="round"/>
  <g fill="#E31B2D" stroke="#7A0A14" stroke-width="4"><circle cx="-14" cy="-6" r="17"/><circle cx="16" cy="-8" r="17"/><circle cx="0" cy="-26" r="17"/></g>
  <g fill="#FFFFFF" opacity=".8"><circle cx="-19" cy="-12" r="4"/><circle cx="11" cy="-14" r="4"/><circle cx="-5" cy="-32" r="4"/></g>
</g>
<g transform="translate(1450,548) scale(0.95)">
  <path d="M0 0 C-30 -40 -90 -40 -110 -10 C-80 -5 -70 20 -40 12 C-30 28 -5 22 0 0Z" fill="#1E8A3C" stroke="#0B4A22" stroke-width="5" stroke-linejoin="round"/>
  <path d="M0 0 C30 -40 90 -40 110 -10 C80 -5 70 20 40 12 C30 28 5 22 0 0Z" fill="#26A04A" stroke="#0B4A22" stroke-width="5" stroke-linejoin="round"/>
  <g fill="#E31B2D" stroke="#7A0A14" stroke-width="4"><circle cx="-14" cy="-6" r="17"/><circle cx="16" cy="-8" r="17"/><circle cx="0" cy="-26" r="17"/></g>
  <g fill="#FFFFFF" opacity=".8"><circle cx="-19" cy="-12" r="4"/><circle cx="11" cy="-14" r="4"/><circle cx="-5" cy="-32" r="4"/></g>
</g>
<polygon points="330.0,-162.0 338.5,-141.6 360.4,-139.9 343.7,-125.6 348.8,-104.1 330.0,-115.6 311.2,-104.1 316.3,-125.6 299.6,-139.9 321.5,-141.6" fill="#FFC93C" stroke="#C98A00" stroke-width="5" stroke-linejoin="round"/>
<polygon points="1185.8,-167.4 1189.4,-148.4 1207.8,-142.9 1190.9,-133.7 1191.4,-114.4 1177.4,-127.7 1159.2,-121.3 1167.5,-138.7 1155.8,-154.0 1174.9,-151.5" fill="#FFC93C" stroke="#C98A00" stroke-width="5" stroke-linejoin="round"/>
<polygon points="2125.5,-115.6 2135.1,-100.5 2153.0,-102.2 2141.6,-88.4 2148.7,-71.9 2132.0,-78.5 2118.6,-66.6 2119.7,-84.5 2104.3,-93.6 2121.6,-98.1" fill="#FFC93C" stroke="#C98A00" stroke-width="5" stroke-linejoin="round"/>
<g transform="translate(60,-170)" stroke="#8CC8EE" stroke-width="6" stroke-linecap="round" fill="none"><g transform="rotate(0)"><line x1="0" y1="0" x2="0" y2="-36"/><polyline points="-10.080000000000002,-22.32 0,-12.959999999999999 10.080000000000002,-22.32"/></g><g transform="rotate(60)"><line x1="0" y1="0" x2="0" y2="-36"/><polyline points="-10.080000000000002,-22.32 0,-12.959999999999999 10.080000000000002,-22.32"/></g><g transform="rotate(120)"><line x1="0" y1="0" x2="0" y2="-36"/><polyline points="-10.080000000000002,-22.32 0,-12.959999999999999 10.080000000000002,-22.32"/></g><g transform="rotate(180)"><line x1="0" y1="0" x2="0" y2="-36"/><polyline points="-10.080000000000002,-22.32 0,-12.959999999999999 10.080000000000002,-22.32"/></g><g transform="rotate(240)"><line x1="0" y1="0" x2="0" y2="-36"/><polyline points="-10.080000000000002,-22.32 0,-12.959999999999999 10.080000000000002,-22.32"/></g><g transform="rotate(300)"><line x1="0" y1="0" x2="0" y2="-36"/><polyline points="-10.080000000000002,-22.32 0,-12.959999999999999 10.080000000000002,-22.32"/></g></g><g transform="translate(760,-150)" stroke="#8CC8EE" stroke-width="6" stroke-linecap="round" fill="none"><g transform="rotate(0)"><line x1="0" y1="0" x2="0" y2="-32"/><polyline points="-8.96,-19.84 0,-11.52 8.96,-19.84"/></g><g transform="rotate(60)"><line x1="0" y1="0" x2="0" y2="-32"/><polyline points="-8.96,-19.84 0,-11.52 8.96,-19.84"/></g><g transform="rotate(120)"><line x1="0" y1="0" x2="0" y2="-32"/><polyline points="-8.96,-19.84 0,-11.52 8.96,-19.84"/></g><g transform="rotate(180)"><line x1="0" y1="0" x2="0" y2="-32"/><polyline points="-8.96,-19.84 0,-11.52 8.96,-19.84"/></g><g transform="rotate(240)"><line x1="0" y1="0" x2="0" y2="-32"/><polyline points="-8.96,-19.84 0,-11.52 8.96,-19.84"/></g><g transform="rotate(300)"><line x1="0" y1="0" x2="0" y2="-32"/><polyline points="-8.96,-19.84 0,-11.52 8.96,-19.84"/></g></g><g transform="translate(1230,-230)" stroke="#8CC8EE" stroke-width="6" stroke-linecap="round" fill="none"><g transform="rotate(0)"><line x1="0" y1="0" x2="0" y2="-30"/><polyline points="-8.4,-18.6 0,-10.799999999999999 8.4,-18.6"/></g><g transform="rotate(60)"><line x1="0" y1="0" x2="0" y2="-30"/><polyline points="-8.4,-18.6 0,-10.799999999999999 8.4,-18.6"/></g><g transform="rotate(120)"><line x1="0" y1="0" x2="0" y2="-30"/><polyline points="-8.4,-18.6 0,-10.799999999999999 8.4,-18.6"/></g><g transform="rotate(180)"><line x1="0" y1="0" x2="0" y2="-30"/><polyline points="-8.4,-18.6 0,-10.799999999999999 8.4,-18.6"/></g><g transform="rotate(240)"><line x1="0" y1="0" x2="0" y2="-30"/><polyline points="-8.4,-18.6 0,-10.799999999999999 8.4,-18.6"/></g><g transform="rotate(300)"><line x1="0" y1="0" x2="0" y2="-30"/><polyline points="-8.4,-18.6 0,-10.799999999999999 8.4,-18.6"/></g></g><g transform="translate(2330,-230)" stroke="#8CC8EE" stroke-width="6" stroke-linecap="round" fill="none"><g transform="rotate(0)"><line x1="0" y1="0" x2="0" y2="-30"/><polyline points="-8.4,-18.6 0,-10.799999999999999 8.4,-18.6"/></g><g transform="rotate(60)"><line x1="0" y1="0" x2="0" y2="-30"/><polyline points="-8.4,-18.6 0,-10.799999999999999 8.4,-18.6"/></g><g transform="rotate(120)"><line x1="0" y1="0" x2="0" y2="-30"/><polyline points="-8.4,-18.6 0,-10.799999999999999 8.4,-18.6"/></g><g transform="rotate(180)"><line x1="0" y1="0" x2="0" y2="-30"/><polyline points="-8.4,-18.6 0,-10.799999999999999 8.4,-18.6"/></g><g transform="rotate(240)"><line x1="0" y1="0" x2="0" y2="-30"/><polyline points="-8.4,-18.6 0,-10.799999999999999 8.4,-18.6"/></g><g transform="rotate(300)"><line x1="0" y1="0" x2="0" y2="-30"/><polyline points="-8.4,-18.6 0,-10.799999999999999 8.4,-18.6"/></g></g><g transform="translate(2520,-110)" stroke="#8CC8EE" stroke-width="6" stroke-linecap="round" fill="none"><g transform="rotate(0)"><line x1="0" y1="0" x2="0" y2="-34"/><polyline points="-9.520000000000001,-21.08 0,-12.24 9.520000000000001,-21.08"/></g><g transform="rotate(60)"><line x1="0" y1="0" x2="0" y2="-34"/><polyline points="-9.520000000000001,-21.08 0,-12.24 9.520000000000001,-21.08"/></g><g transform="rotate(120)"><line x1="0" y1="0" x2="0" y2="-34"/><polyline points="-9.520000000000001,-21.08 0,-12.24 9.520000000000001,-21.08"/></g><g transform="rotate(180)"><line x1="0" y1="0" x2="0" y2="-34"/><polyline points="-9.520000000000001,-21.08 0,-12.24 9.520000000000001,-21.08"/></g><g transform="rotate(240)"><line x1="0" y1="0" x2="0" y2="-34"/><polyline points="-9.520000000000001,-21.08 0,-12.24 9.520000000000001,-21.08"/></g><g transform="rotate(300)"><line x1="0" y1="0" x2="0" y2="-34"/><polyline points="-9.520000000000001,-21.08 0,-12.24 9.520000000000001,-21.08"/></g></g><g transform="translate(560,-60)" stroke="#8CC8EE" stroke-width="6" stroke-linecap="round" fill="none"><g transform="rotate(0)"><line x1="0" y1="0" x2="0" y2="-24"/><polyline points="-6.720000000000001,-14.879999999999999 0,-8.64 6.720000000000001,-14.879999999999999"/></g><g transform="rotate(60)"><line x1="0" y1="0" x2="0" y2="-24"/><polyline points="-6.720000000000001,-14.879999999999999 0,-8.64 6.720000000000001,-14.879999999999999"/></g><g transform="rotate(120)"><line x1="0" y1="0" x2="0" y2="-24"/><polyline points="-6.720000000000001,-14.879999999999999 0,-8.64 6.720000000000001,-14.879999999999999"/></g><g transform="rotate(180)"><line x1="0" y1="0" x2="0" y2="-24"/><polyline points="-6.720000000000001,-14.879999999999999 0,-8.64 6.720000000000001,-14.879999999999999"/></g><g transform="rotate(240)"><line x1="0" y1="0" x2="0" y2="-24"/><polyline points="-6.720000000000001,-14.879999999999999 0,-8.64 6.720000000000001,-14.879999999999999"/></g><g transform="rotate(300)"><line x1="0" y1="0" x2="0" y2="-24"/><polyline points="-6.720000000000001,-14.879999999999999 0,-8.64 6.720000000000001,-14.879999999999999"/></g></g>
<!-- Weihnachtsmuetze auf der 5 -->
<g transform="translate(1660,4) rotate(-8) scale(1.0)">
  <path d="M-150 -10 C-175 -120 -120 -240 20 -262 C130 -278 205 -232 232 -150 C190 -178 135 -160 128 -110 C124 -70 134 -40 140 -10 Z" fill="#D62828" stroke="#8E0F18" stroke-width="7" stroke-linejoin="round"/>
  <path d="M-110 -40 C-125 -120 -85 -200 10 -225" fill="none" stroke="#F25B5B" stroke-width="14" stroke-linecap="round" opacity=".8"/>
  <path d="M60 -150 C100 -170 140 -140 150 -110" fill="none" stroke="#9C1320" stroke-width="8" stroke-linecap="round" opacity=".55"/>
  <circle cx="236" cy="-140" r="40" fill="#FFFFFF" stroke="#9ACBEA" stroke-width="6"/>
  <circle cx="224" cy="-152" r="12" fill="#E3F2FC"/>
  <rect x="-170" y="-52" width="330" height="86" rx="43" fill="#FFFFFF" stroke="#9ACBEA" stroke-width="6"/>
  <g fill="#E3F2FC"><circle cx="-110" cy="-10" r="13"/><circle cx="-40" cy="8" r="11"/><circle cx="30" cy="-14" r="14"/><circle cx="100" cy="6" r="11"/></g>
</g>
</g>
</symbol><symbol id="xmas-gifts" viewBox="0 0 120 46">
<rect x="4" y="22" width="34" height="22" rx="2" fill="#C8102E" stroke="#8E0F18"/><rect x="18" y="22" width="5" height="22" fill="#FFC93C"/><rect x="4" y="30" width="34" height="5" fill="#FFC93C"/>
<path d="M21 22 Q13 10 19 14 Q21 18 21 22 Q21 18 23 14 Q29 10 21 22Z" fill="#FFC93C" stroke="#B8860B" stroke-width=".6"/>
<rect x="44" y="30" width="26" height="14" rx="2" fill="#2F7FD1" stroke="#17457A"/><rect x="54" y="30" width="5" height="14" fill="#FFFFFF"/>
<rect x="74" y="26" width="30" height="18" rx="2" fill="#26A04A" stroke="#0B4A22"/><rect x="87" y="26" width="5" height="18" fill="#E31B2D"/><rect x="74" y="34" width="30" height="4" fill="#E31B2D"/>
<circle cx="89.5" cy="25" r="4" fill="#E31B2D" stroke="#8E0F18" stroke-width=".5"/>
</symbol><symbol id="xmas-bank" viewBox="0 0 1200 90">
<path d="M0 46 Q60 30 120 44 T240 40 T360 46 T480 38 T600 44 T720 36 T840 44 T960 40 T1080 46 T1200 40 V90 H0Z" fill="#D4E6F1"/>
<path d="M0 58 Q80 42 160 56 T320 52 T480 58 T640 48 T800 56 T960 50 T1120 58 T1200 52 V90 H0Z" fill="#E8F2F8"/>
<path d="M0 70 Q90 60 180 68 T360 66 T540 72 T720 64 T900 70 T1080 66 T1200 70 V90 H0Z" fill="#FFFFFF"/>
<g fill="#FFFFFF"><circle cx="90" cy="54" r="1.6"/><circle cx="260" cy="48" r="1.3"/><circle cx="420" cy="56" r="1.6"/><circle cx="610" cy="46" r="1.4"/><circle cx="790" cy="54" r="1.6"/><circle cx="960" cy="47" r="1.3"/><circle cx="1110" cy="56" r="1.6"/></g>
</symbol><symbol id="xmas-flake" viewBox="-10 -10 20 20">
<g stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" fill="none">
<path d="M0-8V8M-7-4L7 4M-7 4L7-4"/>
<path d="M-2.4-6.6L0-8 2.4-6.6M-2.4 6.6L0 8 2.4 6.6M-6.6-2.4L-8 0-6.6 2.4M6.6-2.4L8 0 6.6 2.4"/>
</g></symbol><pattern id="needles" width="3.5" height="3.5" patternUnits="userSpaceOnUse"><path d="M0 3.5 L1.75 0 L3.5 3.5" fill="none" stroke="#0A3F20" stroke-width=".5"/></pattern><symbol id="xmas-tree" viewBox="0 -14 100 160"><rect x="42" y="120" width="16" height="24" rx="2" fill="#6B3E1B"/><path d="M46 124 L46 142 M50 122 L50 142 M54 124 L54 142" stroke="#4A2A10" stroke-width=".8"/><path d="M50 -8.0 L47.7 -4.0 L31.0 34.0 Q34.8 40.0 38.6 34.0 Q42.4 40.0 46.2 34.0 Q50.0 40.0 53.8 34.0 Q57.6 40.0 61.4 34.0 Q65.2 40.0 69.0 34.0 L52.3 -4.0 Z" fill="#1B6B3A" stroke="#0A3F20" stroke-width="1" stroke-linejoin="round"/><path d="M50 -8.0 L47.7 -4.0 L31.0 34.0 Q34.8 40.0 38.6 34.0 Q42.4 40.0 46.2 34.0 Q50.0 40.0 53.8 34.0 Q57.6 40.0 61.4 34.0 Q65.2 40.0 69.0 34.0 L52.3 -4.0 Z" fill="url(#needles)" opacity=".55"/><path d="M50 -8.0 L31.0 34.0 L50 34.0 Z" fill="#2FA84F" opacity=".45"/><path d="M50 -8.0 L69.0 34.0 L50 34.0 Z" fill="#06301A" opacity=".3"/><ellipse cx="34.8" cy="30.1" rx="3.9" ry="2.1" fill="#FFFFFF" opacity=".92"/><ellipse cx="39.9" cy="30.4" rx="4.1" ry="2.1" fill="#FFFFFF" opacity=".92"/><ellipse cx="44.9" cy="30.7" rx="4.7" ry="2.1" fill="#FFFFFF" opacity=".92"/><ellipse cx="50.0" cy="31.0" rx="3.9" ry="2.1" fill="#FFFFFF" opacity=".92"/><ellipse cx="55.1" cy="30.7" rx="4.0" ry="2.1" fill="#FFFFFF" opacity=".92"/><ellipse cx="60.1" cy="30.4" rx="4.1" ry="2.1" fill="#FFFFFF" opacity=".92"/><ellipse cx="65.2" cy="30.1" rx="3.5" ry="2.1" fill="#FFFFFF" opacity=".92"/><path d="M50 10.0 L46.5 14.0 L21.0 58.0 Q26.8 64.0 32.6 58.0 Q38.4 64.0 44.2 58.0 Q50.0 64.0 55.8 58.0 Q61.6 64.0 67.4 58.0 Q73.2 64.0 79.0 58.0 L53.5 14.0 Z" fill="#1B6B3A" stroke="#0A3F20" stroke-width="1" stroke-linejoin="round"/><path d="M50 10.0 L46.5 14.0 L21.0 58.0 Q26.8 64.0 32.6 58.0 Q38.4 64.0 44.2 58.0 Q50.0 64.0 55.8 58.0 Q61.6 64.0 67.4 58.0 Q73.2 64.0 79.0 58.0 L53.5 14.0 Z" fill="url(#needles)" opacity=".55"/><path d="M50 10.0 L21.0 58.0 L50 58.0 Z" fill="#2FA84F" opacity=".45"/><path d="M50 10.0 L79.0 58.0 L50 58.0 Z" fill="#06301A" opacity=".3"/><ellipse cx="26.8" cy="53.6" rx="4.0" ry="2.1" fill="#FFFFFF" opacity=".92"/><ellipse cx="34.5" cy="54.1" rx="4.2" ry="2.1" fill="#FFFFFF" opacity=".92"/><ellipse cx="42.3" cy="54.5" rx="4.5" ry="2.1" fill="#FFFFFF" opacity=".92"/><ellipse cx="50.0" cy="55.0" rx="3.4" ry="2.1" fill="#FFFFFF" opacity=".92"/><ellipse cx="57.7" cy="54.5" rx="3.7" ry="2.1" fill="#FFFFFF" opacity=".92"/><ellipse cx="65.5" cy="54.1" rx="3.3" ry="2.1" fill="#FFFFFF" opacity=".92"/><ellipse cx="73.2" cy="53.6" rx="4.5" ry="2.1" fill="#FFFFFF" opacity=".92"/><path d="M50 34.0 L45.4 38.0 L12.0 84.0 Q19.6 90.0 27.2 84.0 Q34.8 90.0 42.4 84.0 Q50.0 90.0 57.6 84.0 Q65.2 90.0 72.8 84.0 Q80.4 90.0 88.0 84.0 L54.6 38.0 Z" fill="#1B6B3A" stroke="#0A3F20" stroke-width="1" stroke-linejoin="round"/><path d="M50 34.0 L45.4 38.0 L12.0 84.0 Q19.6 90.0 27.2 84.0 Q34.8 90.0 42.4 84.0 Q50.0 90.0 57.6 84.0 Q65.2 90.0 72.8 84.0 Q80.4 90.0 88.0 84.0 L54.6 38.0 Z" fill="url(#needles)" opacity=".55"/><path d="M50 34.0 L12.0 84.0 L50 84.0 Z" fill="#2FA84F" opacity=".45"/><path d="M50 34.0 L88.0 84.0 L50 84.0 Z" fill="#06301A" opacity=".3"/><ellipse cx="19.6" cy="79.2" rx="4.3" ry="2.1" fill="#FFFFFF" opacity=".92"/><ellipse cx="29.7" cy="79.8" rx="3.3" ry="2.1" fill="#FFFFFF" opacity=".92"/><ellipse cx="39.9" cy="80.4" rx="4.8" ry="2.1" fill="#FFFFFF" opacity=".92"/><ellipse cx="50.0" cy="81.0" rx="4.7" ry="2.1" fill="#FFFFFF" opacity=".92"/><ellipse cx="60.1" cy="80.4" rx="4.2" ry="2.1" fill="#FFFFFF" opacity=".92"/><ellipse cx="70.3" cy="79.8" rx="4.2" ry="2.1" fill="#FFFFFF" opacity=".92"/><ellipse cx="80.4" cy="79.2" rx="3.5" ry="2.1" fill="#FFFFFF" opacity=".92"/><path d="M50 60.0 L44.7 64.0 L6.0 112.0 Q14.8 118.0 23.6 112.0 Q32.4 118.0 41.2 112.0 Q50.0 118.0 58.8 112.0 Q67.6 118.0 76.4 112.0 Q85.2 118.0 94.0 112.0 L55.3 64.0 Z" fill="#1B6B3A" stroke="#0A3F20" stroke-width="1" stroke-linejoin="round"/><path d="M50 60.0 L44.7 64.0 L6.0 112.0 Q14.8 118.0 23.6 112.0 Q32.4 118.0 41.2 112.0 Q50.0 118.0 58.8 112.0 Q67.6 118.0 76.4 112.0 Q85.2 118.0 94.0 112.0 L55.3 64.0 Z" fill="url(#needles)" opacity=".55"/><path d="M50 60.0 L6.0 112.0 L50 112.0 Z" fill="#2FA84F" opacity=".45"/><path d="M50 60.0 L94.0 112.0 L50 112.0 Z" fill="#06301A" opacity=".3"/><ellipse cx="14.8" cy="106.9" rx="3.2" ry="2.1" fill="#FFFFFF" opacity=".92"/><ellipse cx="26.5" cy="107.6" rx="4.0" ry="2.1" fill="#FFFFFF" opacity=".92"/><ellipse cx="38.3" cy="108.3" rx="3.3" ry="2.1" fill="#FFFFFF" opacity=".92"/><ellipse cx="50.0" cy="109.0" rx="3.5" ry="2.1" fill="#FFFFFF" opacity=".92"/><ellipse cx="61.7" cy="108.3" rx="3.6" ry="2.1" fill="#FFFFFF" opacity=".92"/><ellipse cx="73.5" cy="107.6" rx="3.2" ry="2.1" fill="#FFFFFF" opacity=".92"/><ellipse cx="85.2" cy="106.9" rx="3.9" ry="2.1" fill="#FFFFFF" opacity=".92"/><polyline points="50.0 -6.0 51.2 -4.7 52.4 -3.4 53.7 -2.1 54.7 -0.8 55.3 0.6 55.4 1.9 54.9 3.2 53.8 4.5 52.1 5.8 50.0 7.1 47.7 8.4 45.3 9.7 43.3 11.0 41.7 12.4 40.9 13.7 41.0 15.0 42.1 16.3 44.0 17.6 46.7 18.9 50.0 20.2 53.5 21.5 56.9 22.8 59.8 24.2 61.9 25.5 62.8 26.8 62.6 28.1 61.0 29.4 58.2 30.7 54.4 32.0 50.0 33.3 45.3 34.6 40.9 36.0 37.2 37.3 34.6 38.6 33.4 39.9 33.8 41.2 35.9 42.5 39.6 43.8 44.4 45.1 50.0 46.4 55.8 47.8 61.3 49.1 65.9 50.4 69.0 51.7 70.4 53.0 69.8 54.3 67.1 55.6 62.7 56.9 56.8 58.2 50.0 59.6 43.0 60.9 36.5 62.2 31.1 63.5 27.4 64.8 25.8 66.1 26.6 67.4 29.8 68.7 35.1 70.0 42.1 71.4 50.0 72.7 58.2 74.0 65.8 75.3 72.0 76.6 76.2 77.9 78.0 79.2 76.9 80.5 73.2 81.8 67.1 83.2 59.1 84.5 50.0 85.8 40.7 87.1 32.0 88.4 24.9 89.7 20.2 91.0 18.3 92.3 19.5 93.6 23.7 95.0 30.7 96.3 39.7 97.6 50.0 98.9 60.5 100.2 70.2 101.5 78.1 102.8 83.4 104.1 85.5 105.4 84.1 106.8 79.3 108.1 71.5 109.4 61.4 110.7 50.0 112.0" fill="none" stroke="#FFD76A" stroke-width="1.2" stroke-linejoin="round" opacity=".9"/><circle cx="48.5" cy="22.6" r="2.8" fill="#B8860B" stroke="#0A3F20" stroke-width=".4"/><circle cx="47.6" cy="21.7" r=".9" fill="#FFFFFF" opacity=".9"/><circle cx="43.4" cy="12.3" r="2.8" fill="#E31B2D" stroke="#0A3F20" stroke-width=".4"/><circle cx="42.5" cy="11.4" r=".9" fill="#FFFFFF" opacity=".9"/><circle cx="54.0" cy="15.3" r="2.8" fill="#2F7FD1" stroke="#0A3F20" stroke-width=".4"/><circle cx="53.1" cy="14.4" r=".9" fill="#FFFFFF" opacity=".9"/><circle cx="47.7" cy="17.1" r="2.8" fill="#E31B2D" stroke="#0A3F20" stroke-width=".4"/><circle cx="46.8" cy="16.2" r=".9" fill="#FFFFFF" opacity=".9"/><circle cx="57.8" cy="33.6" r="2.8" fill="#FFC93C" stroke="#0A3F20" stroke-width=".4"/><circle cx="56.9" cy="32.7" r=".9" fill="#FFFFFF" opacity=".9"/><circle cx="50.5" cy="27.4" r="2.8" fill="#B8860B" stroke="#0A3F20" stroke-width=".4"/><circle cx="49.6" cy="26.5" r=".9" fill="#FFFFFF" opacity=".9"/><circle cx="60.0" cy="35.4" r="2.8" fill="#2F7FD1" stroke="#0A3F20" stroke-width=".4"/><circle cx="59.1" cy="34.5" r=".9" fill="#FFFFFF" opacity=".9"/><circle cx="45.7" cy="47.5" r="2.8" fill="#C8102E" stroke="#0A3F20" stroke-width=".4"/><circle cx="44.8" cy="46.6" r=".9" fill="#FFFFFF" opacity=".9"/><circle cx="25.3" cy="56.2" r="2.8" fill="#E31B2D" stroke="#0A3F20" stroke-width=".4"/><circle cx="24.4" cy="55.3" r=".9" fill="#FFFFFF" opacity=".9"/><circle cx="48.5" cy="73.6" r="2.8" fill="#F2F2F2" stroke="#0A3F20" stroke-width=".4"/><circle cx="47.6" cy="72.7" r=".9" fill="#FFFFFF" opacity=".9"/><circle cx="46.0" cy="64.2" r="2.8" fill="#FFC93C" stroke="#0A3F20" stroke-width=".4"/><circle cx="45.1" cy="63.3" r=".9" fill="#FFFFFF" opacity=".9"/><circle cx="63.8" cy="57.6" r="2.8" fill="#E31B2D" stroke="#0A3F20" stroke-width=".4"/><circle cx="62.9" cy="56.7" r=".9" fill="#FFFFFF" opacity=".9"/><circle cx="39.2" cy="78.6" r="2.8" fill="#F2F2F2" stroke="#0A3F20" stroke-width=".4"/><circle cx="38.3" cy="77.7" r=".9" fill="#FFFFFF" opacity=".9"/><circle cx="64.8" cy="81.0" r="2.8" fill="#FFC93C" stroke="#0A3F20" stroke-width=".4"/><circle cx="63.9" cy="80.1" r=".9" fill="#FFFFFF" opacity=".9"/><circle cx="61.8" cy="78.5" r="2.8" fill="#F2F2F2" stroke="#0A3F20" stroke-width=".4"/><circle cx="60.9" cy="77.6" r=".9" fill="#FFFFFF" opacity=".9"/><circle cx="67.0" cy="82.4" r="2.8" fill="#B8860B" stroke="#0A3F20" stroke-width=".4"/><circle cx="66.1" cy="81.5" r=".9" fill="#FFFFFF" opacity=".9"/><circle class="xtl" style="animation-delay:1.97s" cx="34.1" cy="-1.7" r="1.9" fill="#E31B2D"/><circle class="xtl" style="animation-delay:0.79s" cx="40.7" cy="12.8" r="1.9" fill="#E31B2D"/><circle class="xtl" style="animation-delay:1.95s" cx="45.8" cy="28.4" r="1.9" fill="#FF7AB6"/><circle class="xtl" style="animation-delay:0.42s" cx="52.6" cy="-0.9" r="1.9" fill="#FFFFFF"/><circle class="xtl" style="animation-delay:1.15s" cx="60.3" cy="13.2" r="1.9" fill="#FFC93C"/><circle class="xtl" style="animation-delay:0.52s" cx="66.4" cy="27.1" r="1.9" fill="#FF7AB6"/><circle class="xtl" style="animation-delay:0.15s" cx="26.4" cy="16.8" r="1.9" fill="#FFC93C"/><circle class="xtl" style="animation-delay:0.03s" cx="35.4" cy="34.3" r="1.9" fill="#2F7FD1"/><circle class="xtl" style="animation-delay:1.92s" cx="45.1" cy="50.7" r="1.9" fill="#FFFFFF"/><circle class="xtl" style="animation-delay:0.77s" cx="55.4" cy="16.5" r="1.9" fill="#E31B2D"/><circle class="xtl" style="animation-delay:1.22s" cx="63.5" cy="33.5" r="1.9" fill="#E31B2D"/><circle class="xtl" style="animation-delay:1.11s" cx="72.4" cy="51.1" r="1.9" fill="#FFFFFF"/><circle class="xtl" style="animation-delay:0.84s" cx="20.5" cy="41.7" r="1.9" fill="#FFC93C"/><circle class="xtl" style="animation-delay:0.51s" cx="30.8" cy="59.0" r="1.9" fill="#FFFFFF"/><circle class="xtl" style="animation-delay:1.19s" cx="43.3" cy="77.1" r="1.9" fill="#2F7FD1"/><circle class="xtl" style="animation-delay:1.95s" cx="56.1" cy="42.4" r="1.9" fill="#E31B2D"/><circle class="xtl" style="animation-delay:1.70s" cx="67.6" cy="59.1" r="1.9" fill="#FF7AB6"/><circle class="xtl" style="animation-delay:1.83s" cx="79.4" cy="75.9" r="1.9" fill="#FFC93C"/><circle class="xtl" style="animation-delay:0.50s" cx="13.8" cy="67.6" r="1.9" fill="#FFC93C"/><circle class="xtl" style="animation-delay:1.14s" cx="28.1" cy="85.7" r="1.9" fill="#E31B2D"/><circle class="xtl" style="animation-delay:0.90s" cx="42.0" cy="103.5" r="1.9" fill="#2F7FD1"/><circle class="xtl" style="animation-delay:1.17s" cx="57.4" cy="68.2" r="1.9" fill="#E31B2D"/><circle class="xtl" style="animation-delay:0.95s" cx="71.3" cy="86.8" r="1.9" fill="#2F7FD1"/><circle class="xtl" style="animation-delay:0.04s" cx="85.7" cy="105.1" r="1.9" fill="#FFC93C"/><polygon class="xstar" points="50,-14 54.5,-5 64,-4.6 56.5,1.2 59.3,10.5 50,5 40.7,10.5 43.5,1.2 36,-4.6 45.5,-5" fill="#FFC93C" stroke="#B8860B" stroke-width=".6"/><path d="M50 118 Q37 108 32 116 Q38 126 50 118 Q62 108 68 116 Q62 126 50 118Z" fill="#C8102E" stroke="#8E0F18" stroke-width=".6"/><circle cx="50" cy="118" r="2.4" fill="#FFC93C"/></symbol><symbol id="xmas-santa" viewBox="0 0 360 130">
<g fill="#8B5A2B" stroke="#5A3A1A" stroke-width=".8">
  <ellipse cx="30" cy="78" rx="20" ry="11"/><ellipse cx="82" cy="84" rx="19" ry="10"/>
  <circle cx="50" cy="64" r="8"/><circle cx="102" cy="70" r="7.5"/>
</g>
<g stroke="#5A3A1A" stroke-width="2.4" stroke-linecap="round" fill="none">
  <path d="M18 86 L16 106 M28 88 L28 107 M38 86 L40 106"/>
  <path d="M70 92 L68 110 M80 93 L80 111 M92 92 L94 110"/>
  <path d="M46 57 L40 44 M40 44 L35 48 M40 44 L44 39 M54 57 L60 44 M60 44 L65 48 M60 44 L56 39"/>
  <path d="M98 63 L94 51 M94 51 L89 55 M94 51 L98 46 M106 63 L110 51 M110 51 L115 55 M110 51 L106 46"/>
</g>
<path d="M36 72 Q44 70 52 74 M76 80 Q84 78 92 82" stroke="#C8102E" stroke-width="2" fill="none"/>
<g fill="#FFC93C" stroke="#B8860B" stroke-width=".6"><circle cx="40" cy="74" r="2.6"/><circle cx="62" cy="78" r="2.6"/><circle cx="84" cy="81" r="2.6"/></g>
<circle class="xnose" cx="57" cy="66" r="2.5" fill="#E31B2D"/><circle class="xnose" style="animation-delay:.6s" cx="109" cy="72" r="2.4" fill="#E31B2D"/>
<g transform="translate(130,0)">
  <path d="M30 80 Q40 60 90 60 L200 60 Q212 60 214 74 L222 90 L22 90 Z" fill="#C8102E" stroke="#8E0F18" stroke-width="1.2"/>
  <path d="M30 70 Q60 66 96 68 M116 66 Q160 64 206 70" stroke="#FFFFFF" stroke-width="2.4" fill="none" opacity=".5"/>
  <path d="M22 90 L222 90" stroke="#FFC93C" stroke-width="4"/>
  <path d="M18 102 Q120 120 226 102" fill="none" stroke="#B8860B" stroke-width="5" stroke-linecap="round"/>
  <path d="M10 98 L28 92" stroke="#B8860B" stroke-width="4" stroke-linecap="round"/>
  <g>
    <rect x="150" y="56" width="30" height="26" rx="2" fill="#1E7A44" stroke="#0B4A22"/>
    <rect x="163" y="56" width="4" height="26" fill="#FFC93C"/><rect x="150" y="66" width="30" height="4" fill="#FFC93C"/>
    <rect x="182" y="64" width="24" height="18" rx="2" fill="#2F7FD1" stroke="#17457A"/>
    <rect x="192" y="64" width="4" height="18" fill="#FFFFFF"/>
    <rect x="130" y="66" width="16" height="14" rx="2" fill="#FFFFFF" stroke="#BFD6E6"/>
    <rect x="137" y="66" width="2" height="14" fill="#E31B2D"/>
  </g>
  <ellipse cx="120" cy="54" rx="22" ry="22" fill="#D62828"/>
  <rect x="100" y="64" width="40" height="5" rx="2" fill="#1B1B1B"/>
  <rect x="116" y="63" width="8" height="7" rx="1" fill="#FFC93C"/>
  <circle cx="120" cy="30" r="13" fill="#F2C7A5"/>
  <path d="M107 33 Q120 64 133 33 Q128 47 120 47 Q112 47 107 33Z" fill="#FFFFFF"/>
  <path d="M107 24 Q118 -6 142 16 L148 22 L104 22Z" fill="#D62828"/>
  <rect x="103" y="18" width="45" height="8" rx="4" fill="#FFFFFF"/>
  <circle cx="148" cy="14" r="5.5" fill="#FFFFFF"/>
  <circle cx="116" cy="28" r="1.8" fill="#1B1B1B"/><circle cx="126" cy="28" r="1.8" fill="#1B1B1B"/>
  <circle cx="121" cy="34" r="1.3" fill="#1B1B1B"/>
  <circle cx="108" cy="34" r="2.4" fill="#F0A0A0" opacity=".7"/><circle cx="134" cy="34" r="2.4" fill="#F0A0A0" opacity=".7"/>
</g>
</symbol><symbol id="marc5us-logo" viewBox="0 0 1749.51 403.93">
<path fill="currentColor" d="M356.18,34.51l-44.84,286.69h-69.54l-25.08-34.38,28.5-183.53h-11.78l-34.2,217.92h-61.94l-25.08-34.38,28.5-183.53h-11.78l-34.2,217.92H25.21L.12,286.81,44.96.12h286.14l25.08,34.39ZM320.46,10.44H52.19L10.39,276.93h52.06L96.27,59.01h60.42l-34.2,217.92h44.46l33.82-217.92h60.42l-34.2,217.92h52.06L320.46,10.44Z"/>
<path fill="currentColor" d="M585.33,34.51l-44.46,286.69h-69.92l-25.08-34.38,11.78-74.36h-38l-17.1,108.74h-69.54l-25.08-34.38L352.77.12h207.48l25.08,34.39ZM549.98,10.44h-190l-41.8,266.49h52.06l17.1-109.17h85.88l-16.72,109.17h51.68L549.98,10.44ZM490.33,59.01l-9.5,60.17h-85.88l9.12-60.17s86.26,0,86.26,0ZM474.74,103.28h-38l-1.14,6.02h38l1.14-6.02Z"/>
<path fill="currentColor" d="M814.46,34.51l-27.74,177.94h-15.2v108.74h-69.54l-25.08-34.38v-74.36h-28.12l-17.1,108.74h-69.54l-25.08-34.38L581.9.12h207.48l25.08,34.39ZM779.11,10.44h-190l-41.8,266.49h52.06l17.1-109.17h69.16v109.17h52.06v-109.17h16.72l24.7-157.31h0ZM719.46,59.01l-9.5,60.17h-85.88l9.12-60.17s86.26,0,86.26,0ZM703.87,103.28h-38l-1.14,6.02h38l1.14-6.02Z"/>
<path fill="currentColor" d="M1018.12,23.39l-10.64,79.89h-112.48l-17.86,114.76h82.08l25.08,34.39-10.64,68.77h-182.4l-25.08-34.38L811.04.12h182.4l24.7,23.27h-.01ZM982.79,10.44h-164.54l-41.8,266.49h164.92l7.6-49h-112.86l26.22-168.92h112.86l7.6-48.57h0Z"/>
<path fill="currentColor" fill-rule="evenodd" d="M1048.19.12h701.2v58.53h-640.24v61.19h49.25c36.49,2.83,73.07,16.19,98.03,43.86,49.44,54.81,40.75,148.06-10.27,198.81-23.54,23.41-55.23,36.75-87.77,41.29H.12v-55.63h1102.51c20.79.02,41.06.52,61.28-4.91,22.23-5.97,42.1-21.46,52.85-41.89,17.61-33.48,12.52-81.74-18.93-105.28-24.03-17.99-53.38-18.71-82.19-18.64h-67.46V.12h0Z"/>
<g>
<path fill="currentColor" d="M1541.22,117.78l-40.39,286.02h-188.83l-22.78-34.31,40.74-286.02h63.17l22.79,34.31-25.89,183.1h34.52l30.72-217.41h63.17l22.78,34.31h0ZM1509.11,93.77h-47.29l-30.72,216.98h-78.36l30.72-216.98h-46.95l-37.97,265.87h172.61l37.97-265.87h-.01Z"/>
<path fill="currentColor" d="M1749.39,117.78l-9.67,68.61h-125.31l-1.04,6h98.04l22.44,34.31-24.86,177.1h-188.83l-22.78-34.31,9.67-68.61h125.66l.69-5.57h-97.7l-22.78-34.31,25.2-177.53h188.49l22.78,34.31h0ZM1717.29,93.77h-172.61l-22.44,156.95h125.31l-8.29,60.03h-125.66l-6.9,48.88h172.61l22.44-157.38h-125.31l8.29-60.03h125.66l6.9-48.46h0Z"/>
</g>
</symbol>
<symbol id="ico-stones" viewBox="0 0 240 240">
            <ellipse cx="120" cy="208" rx="80" ry="8" fill="#1F2B25" opacity=".08"/>
            <ellipse cx="120" cy="182" rx="80" ry="28" fill="#D2C8B2"/><ellipse cx="120" cy="176" rx="80" ry="28" fill="#F1EBDD"/>
            <ellipse cx="126" cy="142" rx="56" ry="22" fill="#C6BAA1"/><ellipse cx="126" cy="136" rx="56" ry="22" fill="#E5DCC8"/>
            <ellipse cx="117" cy="106" rx="36" ry="16" fill="#B8AB91"/><ellipse cx="117" cy="100" rx="36" ry="16" fill="#D8CDB6"/>
            <ellipse cx="122" cy="80" rx="19" ry="9" fill="#AB9E85"/><ellipse cx="122" cy="75" rx="19" ry="9" fill="#CBBFA6"/>
        </symbol>
    </svg>


<div id="splash">
  <div class="spBg" aria-hidden="true"><svg class="spi" style="--x:6%;--y:10%;--d:0s" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H19"/></svg><svg class="spi" style="--x:82%;--y:8%;--d:1.2s" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21l4.5-1L19 7.5a2.1 2.1 0 0 0-3-3L4.5 17 3 21z"/></svg><svg class="spi" style="--x:12%;--y:72%;--d:2.4s" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="8" width="18" height="6" rx="1"/><path d="M7 8v3M11 8v4M15 8v3"/></svg><svg class="spi" style="--x:86%;--y:70%;--d:0.6s" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg><svg class="spi" style="--x:44%;--y:88%;--d:3s" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4c-1-1.5-4-1.5-5 0-2 2.5-2 6 0 9 1.5 2 3.5 4 5 7 1.5-3 3.5-5 5-7 2-3 2-6.5 0-9-1-1.5-4-1.5-5 0z"/></svg><svg class="spi" style="--x:30%;--y:38%;--d:1.8s" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M14 11h2M8 15h2M14 15h2"/></svg><svg class="spi" style="--x:70%;--y:40%;--d:2.8s" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(-60 12 12)"/></svg><svg class="spi" style="--x:58%;--y:22%;--d:0.9s" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h12M7 2v6l-3 6a4 4 0 0 0 4 6h8a4 4 0 0 0 4-6l-3-6V2"/><path d="M8 14h8"/></svg><svg class="spi" style="--x:22%;--y:50%;--d:2s" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 10a7 7 0 0 1 14 0v8H5z"/><path d="M3 18h18M9 18v3h6v-3"/></svg><svg class="spi" style="--x:92%;--y:46%;--d:1.5s" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v16H4zM8 8h8M8 12h2M14 12h2M8 16h2M14 16h2"/></svg></div>
  <img id="logo" alt="" onerror="this.style.display='none';var b=this.nextElementSibling;if(b&&b.classList.contains('brandLogo'))b.style.display='block'" style="display:block;width:88px;height:88px;border-radius:22px;margin:0 auto 14px;box-shadow:0 0 40px #3b82f655"><div class="brandLogo" style="display:block;width:min(240px,62vw);margin:0 auto"><svg viewBox="0 0 1749.51 403.93" xmlns="http://www.w3.org/2000/svg" fill="currentColor" role="img" aria-label="marc5us">

  
  <path d="M356.18,34.51l-44.84,286.69h-69.54l-25.08-34.38,28.5-183.53h-11.78l-34.2,217.92h-61.94l-25.08-34.38,28.5-183.53h-11.78l-34.2,217.92H25.2L.12,286.81,44.96.12h286.14l25.08,34.39ZM320.46,10.44H52.18L10.38,276.93h52.06L96.26,59.01h60.42l-34.2,217.92h44.46l33.82-217.92h60.42l-34.2,217.92h52.06L320.46,10.44Z"/>
  <path d="M585.32,34.51l-44.46,286.69h-69.92l-25.08-34.38,11.78-74.36h-38l-17.1,108.74h-69.54l-25.08-34.38L352.76.12h207.48l25.08,34.39ZM549.98,10.44h-190l-41.8,266.49h52.06l17.1-109.17h85.88l-16.72,109.17h51.68L549.98,10.44ZM490.32,59.01l-9.5,60.17h-85.88l9.12-60.17h86.26ZM474.74,103.28h-38l-1.14,6.02h38l1.14-6.02Z"/>
  <path d="M814.45,34.51l-27.74,177.94h-15.2v108.74h-69.54l-25.08-34.38v-74.36h-28.12l-17.1,108.74h-69.54l-25.08-34.38L581.89.12h207.48l25.08,34.39ZM779.11,10.44h-190l-41.8,266.49h52.06l17.1-109.17h69.16v109.17h52.06v-109.17h16.72l24.7-157.31ZM719.45,59.01l-9.5,60.17h-85.88l9.12-60.17h86.26ZM703.87,103.28h-38l-1.14,6.02h38l1.14-6.02Z"/>
  <path d="M1018.12,23.39l-10.64,79.89h-112.48l-17.86,114.76h82.08l25.08,34.39-10.64,68.77h-182.4l-25.08-34.38L811.03.12h182.4l24.7,23.27ZM982.78,10.44h-164.54l-41.8,266.49h164.92l7.6-49h-112.86l26.22-168.92h112.86l7.6-48.57Z"/>
  <path fill-rule="evenodd" d="M1048.18.12h701.2v58.53h-640.24v61.19h49.25c36.49,2.83,73.07,16.19,98.03,43.86,49.44,54.81,40.75,148.06-10.27,198.81-23.54,23.41-55.23,36.75-87.77,41.29H.12v-55.63h1102.51c20.79.02,41.06.52,61.28-4.91,22.23-5.97,42.1-21.46,52.85-41.89,17.61-33.48,12.52-81.74-18.93-105.28-24.03-17.99-53.38-18.71-82.19-18.64h-67.46V.12Z"/>
  <g>
    <path d="M1541.22,117.78l-40.39,286.02h-188.83l-22.78-34.31,40.74-286.02h63.17l22.79,34.31-25.89,183.1h34.52l30.72-217.41h63.17l22.78,34.31ZM1509.11,93.77h-47.29l-30.72,216.98h-78.36l30.72-216.98h-46.95l-37.97,265.87h172.61l37.97-265.87Z"/>
    <path d="M1749.38,117.78l-9.67,68.61h-125.31l-1.04,6h98.04l22.44,34.31-24.86,177.1h-188.83l-22.78-34.31,9.67-68.61h125.66l.69-5.57h-97.7l-22.78-34.31,25.2-177.53h188.49l22.78,34.31ZM1717.28,93.77h-172.61l-22.44,156.95h125.31l-8.29,60.03h-125.66l-6.9,48.88h172.61l22.44-157.38h-125.31l8.29-60.03h125.66l6.9-48.46Z"/>
  </g>
</svg></div><div class="xld"><i></i><p>Stelle Verbindung zu marc5us Servern her…</p></div></div>
<script>setTimeout(function(){var sp=document.getElementById("splash");if(sp&&sp.style.display!=="none"){var p=sp.querySelector(".xld p");if(p)p.textContent="Das dauert ungewöhnlich lange. Bitte Seite neu laden.";}},9000);</script>
<div id="login" style="display:none">
  <div class="brandLogo"><svg viewBox="0 0 1749.51 403.93" xmlns="http://www.w3.org/2000/svg" fill="currentColor" role="img" aria-label="marc5us">

  
  <path d="M356.18,34.51l-44.84,286.69h-69.54l-25.08-34.38,28.5-183.53h-11.78l-34.2,217.92h-61.94l-25.08-34.38,28.5-183.53h-11.78l-34.2,217.92H25.2L.12,286.81,44.96.12h286.14l25.08,34.39ZM320.46,10.44H52.18L10.38,276.93h52.06L96.26,59.01h60.42l-34.2,217.92h44.46l33.82-217.92h60.42l-34.2,217.92h52.06L320.46,10.44Z"/>
  <path d="M585.32,34.51l-44.46,286.69h-69.92l-25.08-34.38,11.78-74.36h-38l-17.1,108.74h-69.54l-25.08-34.38L352.76.12h207.48l25.08,34.39ZM549.98,10.44h-190l-41.8,266.49h52.06l17.1-109.17h85.88l-16.72,109.17h51.68L549.98,10.44ZM490.32,59.01l-9.5,60.17h-85.88l9.12-60.17h86.26ZM474.74,103.28h-38l-1.14,6.02h38l1.14-6.02Z"/>
  <path d="M814.45,34.51l-27.74,177.94h-15.2v108.74h-69.54l-25.08-34.38v-74.36h-28.12l-17.1,108.74h-69.54l-25.08-34.38L581.89.12h207.48l25.08,34.39ZM779.11,10.44h-190l-41.8,266.49h52.06l17.1-109.17h69.16v109.17h52.06v-109.17h16.72l24.7-157.31ZM719.45,59.01l-9.5,60.17h-85.88l9.12-60.17h86.26ZM703.87,103.28h-38l-1.14,6.02h38l1.14-6.02Z"/>
  <path d="M1018.12,23.39l-10.64,79.89h-112.48l-17.86,114.76h82.08l25.08,34.39-10.64,68.77h-182.4l-25.08-34.38L811.03.12h182.4l24.7,23.27ZM982.78,10.44h-164.54l-41.8,266.49h164.92l7.6-49h-112.86l26.22-168.92h112.86l7.6-48.57Z"/>
  <path fill-rule="evenodd" d="M1048.18.12h701.2v58.53h-640.24v61.19h49.25c36.49,2.83,73.07,16.19,98.03,43.86,49.44,54.81,40.75,148.06-10.27,198.81-23.54,23.41-55.23,36.75-87.77,41.29H.12v-55.63h1102.51c20.79.02,41.06.52,61.28-4.91,22.23-5.97,42.1-21.46,52.85-41.89,17.61-33.48,12.52-81.74-18.93-105.28-24.03-17.99-53.38-18.71-82.19-18.64h-67.46V.12Z"/>
  <g>
    <path d="M1541.22,117.78l-40.39,286.02h-188.83l-22.78-34.31,40.74-286.02h63.17l22.79,34.31-25.89,183.1h34.52l30.72-217.41h63.17l22.78,34.31ZM1509.11,93.77h-47.29l-30.72,216.98h-78.36l30.72-216.98h-46.95l-37.97,265.87h172.61l37.97-265.87Z"/>
    <path d="M1749.38,117.78l-9.67,68.61h-125.31l-1.04,6h98.04l22.44,34.31-24.86,177.1h-188.83l-22.78-34.31,9.67-68.61h125.66l.69-5.57h-97.7l-22.78-34.31,25.2-177.53h188.49l22.78,34.31ZM1717.28,93.77h-172.61l-22.44,156.95h125.31l-8.29,60.03h-125.66l-6.9,48.88h172.61l22.44-157.38h-125.31l8.29-60.03h125.66l6.9-48.46Z"/>
  </g>
</svg></div>
  <div class="tabs"><button class="on" data-a="tab" data-id="lf">Anmelden</button><button data-a="tab" data-id="rf">Registrieren</button></div>
  <div>
    <form id="lf" class="on"><input id="lu" placeholder="Benutzername" autocomplete="username" required><input id="lp" type="password" placeholder="Passwort" autocomplete="current-password" required><button class="btn w">Anmelden</button></form>
    <form id="rf"><input id="ru" placeholder="Benutzername wählen" autocomplete="username" required><input id="rp" type="password" placeholder="Passwort (mind. 6 Zeichen)" autocomplete="new-password" required><select id="rgs" style="margin-bottom:8px"><option value="std">Notensystem: Standard 1–6</option><option value="punkte">Notensystem: Notenpunkte 1–15</option><option value="buchst">Notensystem: Buchstaben A–F</option></select><label class="legalChk"><input type="checkbox" id="rlegal" required> Ich habe die <button type="button" class="lk" data-a="legal">Datenschutz- und Nutzungshinweise</button> gelesen und akzeptiere sie.</label><button class="btn w">Konto erstellen</button></form>
  </div>
  <p class="legalL">Mit der Anmeldung akzeptierst du die <button type="button" class="lk" data-a="legal">Datenschutz- und Nutzungshinweise</button>. Bei der Registrierung bestätigst du sie per Häkchen.</p>
  <div style="display:flex;flex-direction:column;gap:12px"><span class="or">oder</span>
  <button class="gbtn" data-a="login"><svg width="22" height="22" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>Mit Google anmelden</button>
  <p id="cfgwarn" style="color:var(--mu);display:none;font-size:.82rem">Firebase-Zugangsdaten fehlen: apiKey und appId in der CONFIG im Skript eintragen.</p></div>
</div>
<div id="app"><main id="main"></main>
<nav><button data-a="nav" data-id="home"><i class="ni"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg></i>Heute</button><button data-a="nav" data-id="subs"><i class="ni"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/></svg></i>Fächer</button><button data-a="nav" data-id="plan"><i class="ni"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg></i>Plan</button><button data-a="nav" data-id="tips"><i class="ni"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z"/></svg></i>Tipps</button><button data-a="nav" data-id="me"><i class="ni"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg></i>Profil</button></nav><button id="aiFab" data-a="ai" aria-label="marc5us-AI" title="marc5us-AI"><i style="display:grid;place-items:center"><svg viewBox="1020 0 404 404" aria-hidden="true"><path d="M 1018.34 0.32 L 1424.21 0.32 L 1424.65 -0.131 L 1424 58.718 L 1074.87 58.85 L 1074.87 120.04 L 1120.56 120.04 C 1154.4 122.87 1188.35 136.23 1211.5 163.9 C 1257.35 218.71 1249.29 311.96 1201.96 362.71 C 1180.12 386.12 1150.74 399.46 1120.56 404 L 1020 404 L 1020 348.279 L 1068.84 348.37 C 1088.12 348.39 1106.93 348.89 1125.68 343.46 C 1146.3 337.49 1164.74 322 1174.7 301.57 C 1191.04 268.09 1186.33 219.83 1157.14 196.29 C 1134.85 178.3 1107.62 177.58 1080.91 177.65 L 1018.34 177.65 L 1018.34 0.32 Z"/></svg></i></button></div>
<div class="ov" id="ov"><div class="sh" id="sh"></div></div>
<script>document.body.appendChild(document.getElementById("ov"));</script>
<div id="toast"></div>
<div id="copyR">© marc5us Schule 2026</div>

<script type="module">
function isDarkNow(){
  for(const el of [document.body,document.documentElement]){
    const c=getComputedStyle(el).backgroundColor,m=c&&c.match(/[\d.]+/g);
    if(m&&m.length>=3&&(m[3]===undefined||Number(m[3])>0.5)){const [r,g,b]=m.map(Number);return (0.2126*r+0.7152*g+0.0722*b)/255<0.5}
  }
  return document.documentElement.dataset.theme!=="light";
}
const SUNI="<svg viewBox='0 0 24 24' width='20' height='20' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' aria-hidden='true'><circle cx='12' cy='12' r='4'/><path d='M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4'/></svg>";
const MOONI="<svg viewBox='0 0 24 24' width='20' height='20' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z'/></svg>";
import {initializeApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {getAuth,GoogleAuthProvider,signInWithPopup,signInWithRedirect,getRedirectResult,onAuthStateChanged,signOut,setPersistence,browserLocalPersistence,signInWithEmailAndPassword,createUserWithEmailAndPassword,updateEmail,updatePassword,reauthenticateWithCredential,EmailAuthProvider} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {getDatabase,ref,onValue,set,update,remove,get,push} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";
import {loadPrognose,renderPrognose} from "./ausfall-core.js";
import {getMessaging,getToken,onMessage,isSupported} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging.js";

const CONFIG={apiKey:"AIzaSyAXLpW1wgaZP9JSIUpRjeP7c-ue6gQqFAM",authDomain:"marc5us-schule.web.app",databaseURL:"https://marc5us-schule-default-rtdb.europe-west1.firebasedatabase.app",projectId:"marc5us-schule",storageBucket:"marc5us-schule.firebasestorage.app",messagingSenderId:"733676505676",appId:"1:733676505676:web:6b78408aaad672c76902e9"};
if(CONFIG.apiKey.startsWith("DEIN"))document.getElementById("cfgwarn").style.display="block";
const app=initializeApp(CONFIG),auth=getAuth(app),db=getDatabase(app),prov=new GoogleAuthProvider();
const $=s=>document.querySelector(s),L=o=>Object.entries(o||{});
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pauseIcon=l=>/mittag/i.test(l||"")?"🍽️":"☕";
const ink=h=>{const d=document.createElement('i');d.style.color=h||'';d.style.position='absolute';d.style.visibility='hidden';document.body.appendChild(d);const c=getComputedStyle(d).color;d.remove();const m=(c||'').match(/[\d.]+/g);if(!m||m.length<3)return'#0b1f3a';const L=m.slice(0,3).map(v=>{v=Number(v)/255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return(.2126*L[0]+.7152*L[1]+.0722*L[2])>.45?'#0b1f3a':'#fff'};
const col=v=>v<=1.5?"var(--g1)":v<=2.5?"var(--g2)":v<=3.5?"var(--g3)":v<=4.5?"var(--g4)":"var(--g5)";
const GSYS={std:"Standard 1–6",punkte:"Notenpunkte 1–15",buchst:"Buchstaben A–F"};
const gsys=()=>S.profile?.gradeSystem||"std";
const letterOf=v=>v<=1.5?"A":v<=2.5?"B":v<=3.5?"C":v<=4.5?"D":v<=5.5?"E":"F";
const fmtG=v=>{const s=gsys();if(s==="punkte"){const p=Math.round((6-v)*3*10)/10;return String(p).replace(".",",")+" P"}if(s==="buchst")return letterOf(v);return v.toFixed(2).replace(".",",")};
const gradeIn=val=>{const s=gsys();if(s==="punkte")return `<input id="gv" type="number" inputmode="decimal" min="0" max="15" step="any" placeholder="Punkte 0–15" value="${val==null?"":(6-val)*3}">`;if(s==="buchst")return `<select id="gv">${["A","B","C","D","E","F"].map((L,i)=>`<option value="${i+1}" ${val!=null&&letterOf(val)===L?"selected":""}>${L}</option>`).join("")}</select>`;return `<input id="gv" type="number" inputmode="decimal" min="1" max="6" step="0.25" placeholder="Note 1–6" value="${val==null?"":val}">`};
const gradeOut=()=>{const r=parseFloat($("#gv").value);const s=gsys();if(s==="punkte")return 6-r/3;return r};
const pill=v=>v==null?'<span class="sub">–</span>':`<b class="p" style="color:${col(v)};background:color-mix(in srgb,${col(v)} 16%,transparent);border:1px solid color-mix(in srgb,${col(v)} 40%,transparent)">${fmtG(v)}</b>`;
const LS="marc5us_school_user",mail=n=>n.toLowerCase()+"@schule.marc5us.app";
let migrating=false;
let S={},key=null,mode=null,user=null,view="home",cur=null,sheetFn=null,off=null,lock=false,sel=new Set(),tt0,anim=true;
const P=p=>ref(db,`users/${key}/content/${p}`),D=()=>S.content||{},subs=()=>L(D().subjects);
const NAME=()=>S.profile?.name||user?.displayName||user?.email?.split("@")[0]||key||"";

const CAT=[
["b","Biologie","B","#facc15",1],
["c","Chemie","C","#ffffff"],
["d","Deutsch","D","#ff3b3b",1],
["e","Englisch","E","#3dff3d",1],
["eth","Ethik","Eth","#ffffff"],
["geo","Geographie","Geo","#f07ea0",1],
["g","Geschichte","G","#178a0e",1],
["ku","Kunst","Ku","#b184d6",1],
["la","Latein","L","#ff6a3d"],
["m","Mathematik","M","#1a1aff",1],
["mu","Musik","Mu","#f98b9c",1],
["ph","Physik","Ph","#8a1fb8",1],
["pug","Politik & Gesellschaft","PuG","#ff4ee8"],
["sport","Sport (m)","Sm","#12b985",1],
["sportw","Sport (w)","Sw","#14c8a0"],
["wr","Wirtschaft & Recht","WR","#958f8e"],
["win","Wirtschaftsinformatik","WIn","#5b3a06"],
["wpwe","WPW-Englisch","wpw-e","#2563eb"],
["psem","Pseminar","PSem","#64748b"],
["gr","Griechisch","Gr","#d97706"],
["f","Französisch","F","#06b6d4"],
["rk","Katholische Religionslehre","K","#7c3aed"],
["ev","Evangelische Religionslehre","Ev","#0ea5e9"]
];

function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(tt0);tt0=setTimeout(()=>t.classList.remove("on"),3200)}
const fail=e=>toast("Fehler: "+(e.code||e.message));

/* Anmeldung */
async function google(){try{await signInWithPopup(auth,prov)}catch(e){
  if(["auth/popup-blocked","auth/operation-not-supported-in-this-environment","auth/cancelled-popup-request"].includes(e.code))signInWithRedirect(auth,prov);
  else if(e.code!=="auth/popup-closed-by-user")toast(e.code==="auth/unauthorized-domain"?"Diese Domain ist in Firebase nicht freigegeben.":"Anmeldung fehlgeschlagen: "+e.code)}}
setPersistence(auth,browserLocalPersistence).catch(()=>{});
getRedirectResult(auth).catch(fail);

$("#lf").onsubmit=async e=>{e.preventDefault();const n=$("#lu").value.trim(),p=$("#lp").value;
  try{const u=await get(ref(db,"usernames/"+n));
    if(u.exists()){try{await signInWithEmailAndPassword(auth,u.val().email,p);return}catch(x){return toast(["auth/invalid-credential","auth/wrong-password","auth/invalid-email","auth/user-not-found"].includes(x.code)?"Benutzername oder Passwort falsch.":"Fehler: "+x.code)}}
  }catch(x){}
  let st=null,denied=false;
  try{st=await get(ref(db,"users/"+n))}catch(x){denied=x.code==="PERMISSION_DENIED"||/permission/i.test(x.message)}
  if(st&&st.exists()&&st.val().pass===p){
    try{await signInWithEmailAndPassword(auth,mail(n),p);
      const pu=(await get(ref(db,`users/${auth.currentUser.uid}/profile/username`))).val();
      if(pu&&pu!==n){await signOut(auth);return toast("Dieser Benutzername wurde geändert. Bitte den neuen Namen verwenden.")}
      return}
    catch(x){return migrateLegacy(n,p,st.val())}}
  toast(denied?"Datenbank-Regeln blockieren den Zugriff.":"Benutzername oder Passwort falsch.")};
$("#rf").onsubmit=async e=>{e.preventDefault();const n=$("#ru").value.trim(),p=$("#rp").value;
  if(!document.getElementById("rlegal")?.checked)return toast("Bitte Datenschutz- und Nutzungshinweise akzeptieren");
  if(!/^[A-Za-z0-9_.-]{3,20}$/.test(n))return toast("Benutzername: 3–20 Zeichen, nur Buchstaben, Zahlen, _ . -");
  if(p.length<6)return toast("Passwort: mindestens 6 Zeichen");
  try{
    const u=await get(ref(db,"usernames/"+n));if(u.exists())return toast("Benutzername bereits vergeben");
    let ex=false;try{ex=(await get(ref(db,"users/"+n))).exists()}catch{}
    if(ex)return toast("Benutzername bereits vergeben");
    const c=await createUserWithEmailAndPassword(auth,mail(n),p);
    await set(ref(db,"usernames/"+n),{uid:c.user.uid,email:mail(n)});
    await update(ref(db,`users/${c.user.uid}/profile`),{gradeSystem:$("#rgs").value}).catch(()=>{});
  }catch(x){toast(x.code==="auth/email-already-in-use"?"Benutzername bereits vergeben":"Fehler: "+x.code)}};
async function migrateLegacy(n,p,old){
  migrating=true;
  try{
    const c=await createUserWithEmailAndPassword(auth,mail(n),p);
    const {pass,...rest}=old;rest.profile={...(rest.profile||{}),name:rest.profile?.name||n,username:n};
    await set(ref(db,`users/${c.user.uid}`),rest);
    await set(ref(db,"usernames/"+n),{uid:c.user.uid,email:mail(n)});
    localStorage.removeItem(LS);
    migrating=false;
    start(c.user.uid,"auth");
    toast("Konto umgestellt – Push ist jetzt möglich ✅");
  }catch(x){
    migrating=false;
    if(x.code==="auth/email-already-in-use")return toast("Dieses Konto ist schon umgestellt. Melde dich mit deinem neuen Passwort an.");
    if(x.code==="auth/weak-password")return toast("Das alte Passwort ist zu kurz (mind. 6 Zeichen). Bitte im Profil ändern.");
    start(n,"legacy");
  }
}
function showLogin(){$("#splash").style.display="none";$("#login").style.display="flex";$("#app").style.display="none";close();mode=key=null}
function start(k,m){
  if(off)off();key=k;mode=m;$("#login").style.display="none";$("#app").style.display="grid";anim=true;
  off=onValue(ref(db,"users/"+k),s=>{S=s.val()||{};supBar();const hasSubs=S.content&&S.content.subjects&&Object.keys(S.content.subjects).length;if(!hasSubs){onboard();return}if(lock){lock=false;close()}render();wowPop()},fail);
}
onAuthStateChanged(auth,u=>{if(migrating)return;user=u;if(u)start(u.uid,"auth");else{if(off){try{off()}catch(e){}off=null}if(mode!=="legacy")showLogin()}});
{const ln=localStorage.getItem(LS);if(ln)start(ln,"legacy")}

/* Onboarding: Fächer wählen */
const STD_GRID=[
{t:"les",n:1,s:"08:00",e:"08:45"},{t:"les",n:2,s:"08:45",e:"09:30"},{t:"les",n:3,s:"09:30",e:"10:15"},
{t:"pause",s:"10:15",e:"10:35",l:"Vormittagspause"},
{t:"les",n:4,s:"10:40",e:"11:25"},{t:"les",n:5,s:"11:25",e:"12:10"},{t:"les",n:6,s:"12:10",e:"12:53"},
{t:"pause",s:"12:53",e:"13:30",l:"Mittagspause"},
{t:"les",n:7,s:"13:35",e:"14:20"},{t:"les",n:8,s:"14:20",e:"15:05"},
{t:"pause",s:"15:05",e:"15:15",l:"Pause"},
{t:"les",n:9,s:"15:15",e:"16:00"},{t:"les",n:10,s:"16:00",e:"16:45"}
];
const STD_SCHULE="Augustinus Gymnasium Weiden";
let gridMode="std",gridOverride=null;
function onboard(){$("#splash").style.display="none";sel=new Set(CAT.filter(c=>c[4]).map(c=>c[0]));lock=true;obStep=1;gridMode="std";open(()=>sheet(`<div class="ob-pg in-r">${obView()}</div>`))}

/* ---------- Registrierung in 3 Schritten: Fächer, Zeitraster, Bestätigung ---------- */
let obStep=1,obDir="in-r",tourAfterGrid=false,tourI=0;
const obCount=()=>`<b>${sel.size}</b> von ${CAT.length} ausgewählt`;
const obCountUp=()=>{const ct=$("#cntTxt");if(ct)ct.innerHTML=obCount()};
const obPicks=()=>{document.querySelectorAll(".pick").forEach(b=>b.classList.toggle("on",sel.has(b.dataset.id)));obCountUp()};
const obHead=()=>`<div class="ob-steps">${[1,2,3].map(i=>`<i class="${i<obStep?"done":i===obStep?"on":""}"></i>`).join("")}</div><div class="ob-kicker">Schritt ${obStep} von 3</div>`;
function obView(){
  if(obStep===1)return `${obHead()}<h2 class="ob-t">Welche Fächer hast du?</h2><div class="sub">Tippe an, was angelegt werden soll. Ausgewählte Fächer leuchten in ihrer Farbe.</div>
    <div class="ob-bar"><span id="cntTxt">${obCount()}</span><span><button class="x" data-a="allsub">Alle</button><button class="x" data-a="nonesub">Keine</button></span></div>
    <div class="picks">${CAT.map((c,i)=>`<button class="pick ${sel.has(c[0])?"on":""}" style="--c:${c[3]};--on:${ink(c[3])};--i:${i}" data-a="tg" data-id="${c[0]}"><span class="pk-ab">${esc(c[2])}</span><span class="pk-nm">${esc(c[1])}</span><span class="pk-ck">✓</span></button>`).join("")}</div>
    <div class="ob-nav"><button class="btn" data-a="obNext">Weiter</button></div>`;
  if(obStep===2)return `${obHead()}<h2 class="ob-t">Dein Zeitraster</h2><div class="sub">So sieht dein Schultag aus. Du kannst es jetzt festlegen oder später ändern.</div>
    <div class="modes" id="gm">
      <button class="mode ${gridMode==="std"?"on":""}" data-a="gmode" data-id="std"><b>Standard: ${esc(STD_SCHULE)}</b><small>Stunden und Pausen wie an der Schule</small></button>
      <button class="mode ${gridMode==="own"?"on":""}" data-a="gmode" data-id="own"><b>Eigenes erstellen</b><small>Leeres Zeitraster, du trägst alle Zeiten selbst ein</small></button>
      <button class="mode ${gridMode==="edit"?"on":""}" data-a="gmode" data-id="edit"><b>Standard bearbeiten</b><small>Startet mit den Standardzeiten, die du danach anpasst</small></button>
    </div>
    <div class="gpreview" id="gpv" ${gridMode==="own"?"hidden":""}>${STD_GRID.map((r,i)=>`<div class="gp ${r.t==="pause"?"pz":""}" style="--i:${i}"><span>${r.t==="pause"?esc(r.l):r.n+". Std."}</span><span>${r.s}–${r.e}</span></div>`).join("")}</div>
    <div class="ob-nav"><button class="btn bsec" data-a="obBack">Zurück</button><button class="btn" data-a="obNext">Weiter</button></div>`;
  return `${obHead()}<div class="ob-done">✓</div><h2 class="ob-t" style="text-align:center">Alles bereit</h2>
    <div class="sub">Du legst <b>${sel.size}</b> Fächer an. Zeitraster: <b>${gridMode==="own"?"eigenes":gridMode==="edit"?"Standard, wird angepasst":esc(STD_SCHULE)}</b></div>
    <div class="sumwrap">${CAT.filter(c=>sel.has(c[0])).map((c,i)=>`<span class="pill-s" style="--c:${c[3]};--on:${ink(c[3])};--i:${i}">${esc(c[2])} · ${esc(c[1])}</span>`).join("")}</div>
    <div class="ob-nav"><button class="btn bsec" data-a="obBack">Zurück</button><button class="btn" data-a="fin">Los geht’s</button></div>`;
}
function obGo(n){obDir=n>obStep?"in-r":"in-l";obStep=n;$("#sh").innerHTML=clean(`<div class="ob-pg ${obDir}">${obView()}</div>`)}

/* ---------- App-Tour (interaktiv, mobil-tauglich) ---------- */
const TOUR=[
{t:"Willkommen bei marc5us",p:"Kurzer Rundgang. Tippe auf die Karten oder nutze Weiter. Oben rechts mit ✕ beenden.",nav:null,sel:null,demo:"logo"},
{t:"Startseite",p:"Aktuelle Stunde, nächste Arbeit und Schulausfall-Prognose auf einen Blick.",nav:"home",sel:'nav button[data-id="home"]',demo:"home"},
{t:"Fächer",p:"Jedes Fach hat Farbe und Kürzel. Tippe ein Fach an für Noten und Hausaufgaben.",nav:"subs",sel:'nav button[data-id="subs"]',demo:"subs"},
{t:"Stundenplan",p:"Pro Stunde Fach und Raum eintragen. Das Zeitraster kannst du jederzeit anpassen.",nav:"plan",sel:'nav button[data-id="plan"]',demo:"plan"},
{t:"Tipps & Analyse",p:"Trends, Lernmethoden und Übungsblätter – wo du am meisten holen kannst.",nav:"tips",sel:'nav button[data-id="tips"]',demo:"tips"},
{t:"Profil",p:"Ort, Schule, Notensystem und Benachrichtigungen. Die Tour startest du hier jederzeit neu.",nav:"me",sel:'nav button[data-id="me"]',demo:"me"},
{t:"Schulausfall-Farben",p:"Streifen-Farbe = Status: dunkelgrün nicht aus, hellgrün unwahrscheinlich, gelb möglich, orange sehr wahrscheinlich, rot fällt aus.",nav:"home",sel:'nav button[data-id="home"]',demo:"ausfall"},
{t:"Du bist startklar",p:"Trag eine Note oder Klassenarbeit ein – oder schau in den Stundenplan. Viel Erfolg!",nav:null,sel:null,demo:"done"}
];
function tourLogoHtml(){
  return `<div class="tour-logo"><svg viewBox="0 0 1749.51 403.93" role="img" aria-label="marc5us" fill="currentColor"><use href="#marc5us-logo"/></svg></div>`;
}
function tourDemo(step){
  const d=step.demo;
  if(d==="logo")return `${tourLogoHtml()}<div class="tour-mock"><div class="tm-pill">Schule · Lernen · Prognose</div></div>`;
  if(d==="home")return `<div class="tour-mock appish">
    <div class="tm-card"><small>Jetzt · Montag</small><b>Mathematik</b><span>08:00–08:45 · Raum 214</span></div>
    <div class="tm-card ok"><small>Schulausfall</small><b>Unwahrscheinlich</b><span>Keine Warnung für heute</span></div>
  </div>`;
  if(d==="subs")return `<div class="tour-mock appish grid2">${[["#facc15","B","Biologie"],["#ff3b3b","D","Deutsch"],["#7c3aed","K","Kath. Rel."],["#0ea5e9","Ev","Ev. Rel."]].map(s=>`<button type="button" class="tm-sub" style="--c:${s[0]}" data-tour-act="tap"><i>${s[1]}</i><b>${s[2]}</b></button>`).join("")}</div>`;
  if(d==="plan")return `<div class="tour-mock appish"><div class="tm-grid">${["Mo","Di","Mi","Do","Fr"].map(x=>`<span class="th">${x}</span>`).join("")}${[["M","#1a1aff"],["D","#ff3b3b"],["E","#3dff3d"],["K","#7c3aed"],["Ev","#0ea5e9"]].map(c=>`<button type="button" class="tc" style="--c:${c[1]}" data-tour-act="cell">${c[0]}</button>`).join("")}</div></div>`;
  if(d==="tips")return `<div class="tour-mock appish"><button type="button" class="tm-tip" data-tour-act="tip"><b>Aktives Abrufen</b><span>Buch zu, aufschreiben, dann nachschauen</span></button></div>`;
  if(d==="me")return `<div class="tour-mock appish"><div class="tm-row">Ort &amp; Schule</div><div class="tm-row">Benachrichtigungen</div></div>`;
  if(d==="ausfall")return `<div class="tour-mock appish days">${[["fällt nicht aus","#16a34a"],["unwahrscheinlich","#4ade80"],["möglich","#eab308"],["sehr wahrscheinlich","#f97316"],["fällt aus","#ef4444"]].map(x=>`<div class="tm-day" style="--c:${x[1]}"><i></i><span>${x[0]}</span></div>`).join("")}</div>`;
  return `${tourLogoHtml()}<div class="tour-mock okbig">✓</div>`;
}
function startTour(){
  if(document.getElementById("tour"))return;
  window.__tourBusy=true;
  const el=document.createElement("div");el.id="tour";el.className="tour";
  el.innerHTML=`<div class="tour-dim" aria-hidden="true"></div>
  <div class="tour-spot" aria-hidden="true"></div>
  <div class="tour-card" role="dialog" aria-label="App-Tour">
    <div class="tour-top"><div class="tour-prog"><i></i></div><button class="tour-x" data-tour="skip" aria-label="Schließen">✕</button></div>
    <div class="tour-stage"></div>
    <div class="tour-dots">${TOUR.map((_,i)=>`<b data-tour="go" data-i="${i}"></b>`).join("")}</div>
    <div class="tour-nav"><button class="btn bsec" data-tour="prev">Zurück</button><button class="btn" data-tour="next">Weiter</button></div>
  </div>`;
  document.body.appendChild(el);
  el.addEventListener("click",e=>{
    const act=e.target.closest("[data-tour-act]");
    if(act){act.classList.add("pop");toast("Genau so bedienst du die App");return}
    const b=e.target.closest("[data-tour]");if(!b)return;const a=b.dataset.tour;
    if(a==="skip")return endTour(false);if(a==="prev")return tourGo(tourI-1);if(a==="go")return tourGo(+b.dataset.i);
    if(tourI>=TOUR.length-1)return endTour(true);tourGo(tourI+1);
  });
  let x0=null;const st=el.querySelector(".tour-stage");
  st.addEventListener("touchstart",e=>{x0=e.touches[0].clientX},{passive:true});
  st.addEventListener("touchend",e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50)tourGo(tourI+(dx<0?1:-1))});
  requestAnimationFrame(()=>el.classList.add("on"));
  setTimeout(()=>tourGo(0),90);
}
function tourPlaceCard(sel){
  const el=document.getElementById("tour");if(!el)return;
  const card=el.querySelector(".tour-card");if(!card)return;
  // Standard: Mitte (besonders wenn Highlight unten an der Nav liegt)
  let place="mid";
  if(sel){
    const node=document.querySelector(sel);
    if(node){
      const r=node.getBoundingClientRect();
      const vh=window.innerHeight||1;
      const mid=(r.top+r.bottom)/2;
      // Highlight in der unteren Hälfte (z. B. Nav) → Karte Mitte/oben
      // Highlight oben → Karte nach unten, damit man den Rahmen sieht
      if(mid>vh*0.55)place="mid";
      else if(mid<vh*0.35)place="bot";
      else place="mid";
    }
  }else place="mid";
  el.dataset.place=place;
  el.classList.toggle("tour-bot",place==="bot");
  el.classList.toggle("tour-mid",place==="mid");
  el.classList.toggle("tour-top",place==="top");
}
function tourSpot(sel){
  const spot=document.querySelector("#tour .tour-spot");
  const dim=document.querySelector("#tour .tour-dim");
  tourPlaceCard(sel);
  if(!spot)return;
  if(!sel){spot.classList.remove("on");if(dim)dim.style.clipPath="none";return}
  const node=document.querySelector(sel);
  if(!node||!node.getBoundingClientRect){spot.classList.remove("on");return}
  const r=node.getBoundingClientRect();
  if(r.width<8||r.height<8){spot.classList.remove("on");return}
  const pad=10;
  const t=Math.max(0,r.top-pad),l=Math.max(0,r.left-pad),w=r.width+pad*2,h=r.height+pad*2;
  spot.style.top=t+"px";spot.style.left=l+"px";spot.style.width=w+"px";spot.style.height=h+"px";
  spot.classList.add("on");
  if(dim){
    const x2=l+w,y2=t+h;
    dim.style.clipPath=`polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%, ${l}px ${t}px, ${l}px ${y2}px, ${x2}px ${y2}px, ${x2}px ${t}px, ${l}px ${t}px)`;
  }
}
function tourGo(i){
  const el=document.getElementById("tour");if(!el)return;
  tourI=Math.max(0,Math.min(TOUR.length-1,i));
  const step=TOUR[tourI];
  if(step.nav&&typeof A!=="undefined"&&A.nav){try{A.nav(step.nav)}catch(e){}}
  const stage=el.querySelector(".tour-stage");
  stage.innerHTML=`<section class="tour-s act">${tourDemo(step)}<h3>${step.t}</h3><p>${step.p}</p></section>`;
  el.querySelectorAll(".tour-dots b").forEach((d,k)=>d.classList.toggle("on",k===tourI));
  el.querySelector(".tour-prog i").style.width=((tourI+1)/TOUR.length*100)+"%";
  el.querySelector('[data-tour="prev"]').style.visibility=tourI?"visible":"hidden";
  el.querySelector('[data-tour="next"]').textContent=tourI===TOUR.length-1?"Los geht’s":"Weiter";
  // Karte erst platzieren, dann Spotlight (nach Render der App-Ansicht)
  requestAnimationFrame(()=>{tourPlaceCard(step.sel);tourSpot(step.sel)});
  setTimeout(()=>{tourPlaceCard(step.sel);tourSpot(step.sel)},300);
}
function endTour(done){const el=document.getElementById("tour");if(!el)return;el.classList.remove("on");setTimeout(()=>{el.remove();window.__tourBusy=false;if(done)toast("Viel Erfolg beim Lernen!");setTimeout(()=>{wowPop();schulPrompt()},700)},400)}

/* Daten */
function avg(s){const a={sa:[0,0],kl:[0,0]};L(s.grades).forEach(([,g])=>{const k=g.category==="sa"?"sa":"kl",w=g.weight||1;a[k][0]+=g.value*w;a[k][1]+=w});
  const x=a.sa[1]?a.sa[0]/a.sa[1]:null,y=a.kl[1]?a.kl[0]/a.kl[1]:null;
  if(x!==null&&y!==null){const wa=s.wSa??1,wk=s.wKl??1;return (x*wa+y*wk)/(wa+wk)}
  return x??y}
const total=()=>{const v=subs().filter(([,s])=>s.inTotal!==false).map(([,s])=>avg(s)).filter(x=>x!=null);return v.length?v.reduce((a,b)=>a+b)/v.length:null};
const DK=["","mon","tue","wed","thu","fri"],DN=["Mo","Di","Mi","Do","Fr"],cell=(d,h)=>D().timetable?.[h]?.[d];

/* Anzeige */

function render(){
  document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("on",b.dataset.id===view));
  const m=$("#main");m.innerHTML=clean(({home,subs:subsV,plan,tips:tipsV,me})[view]());
  if(anim){anim=false;m.classList.remove("an");void m.offsetWidth;m.classList.add("an");m.querySelectorAll(".c").forEach((c,i)=>c.style.animationDelay=Math.min(i,10)*60+"ms")}
  if($("#ov").classList.contains("on")&&sheetFn&&!lock)sheetFn();$("#splash").style.display="none";due();recapPrompt();schulPrompt()
}
/* Zeitraster: Stunden und Pausen mit Uhrzeit */
const mins=t=>t?(+t.slice(0,2))*60+(+t.slice(3,5)):null;
function gridRows(){
  const g=D().grid,raw=g?Object.values(g):[];
  const rows=raw.length?raw:Array.from({length:10},(_,i)=>({t:"les",n:i+1}));
  return rows.map((r,i)=>({t:r.t||"les",n:r.n,s:r.s||"",e:r.e||"",l:r.l||"",i}))
    .sort((a,b)=>((mins(a.s)??1e9)-(mins(b.s)??1e9))||a.i-b.i);
}
function dayRows(d){return gridRows().map(r=>{const c=r.t==="les"?cell(d,r.n):null;return{...r,c,sub:c?D().subjects?.[c.s]:null}})}
function home(){
  setTimeout(loadAusfall,0);setTimeout(addLegalFoot,0);
  const now=new Date(),nowM=now.getHours()*60+now.getMinutes(),wd=now.getDay(),dk=DK[wd];
  const today=dk?dayRows(dk):[];
  // Pause nur zählen, wenn heute danach noch eine Stunde stattfindet (keine Pause nach Schulschluss)
  const cur=today.find(r=>r.s&&r.e&&nowM>=mins(r.s)&&nowM<mins(r.e)&&(r.t!=="pause"||(today.some(x=>x.t==="les"&&x.c&&mins(x.s)>=mins(r.e))&&today.some(x=>x.t==="les"&&x.c&&mins(x.e)<=mins(r.s)))));
  const nxt=today.find(r=>r.t==="les"&&r.sub&&r!==cur&&(!r.s||mins(r.s)>nowM));
  const p=(cur&&cur.t==="les"&&cur.sub)?cur:nxt;
  let hero="",heroC="#6366f1",listDay=dk,listTitle="heute";
  if(cur&&cur.t==="pause"){
    hero=`<div class="big"><small>Pause bis ${esc(cur.e)}</small>${esc(cur.l||"Pause")}</div><div class="sub" style="color:var(--tx)">${nxt?"Als Nächstes: "+esc(nxt.sub.name)+" ("+nxt.n+". Stunde)":"Danach ist für heute Schluss"}</div>`;
  } else if(p){
    heroC=p.sub.color;
    hero=`<div class="big"><small>${p===cur?"Jetzt":"Als Nächstes"} · ${p.n}. Stunde${p.s?" · "+esc(p.s)+"–"+esc(p.e):""}</small>${esc(p.sub.name)}</div><div class="sub" style="color:var(--tx)">${esc(p.c.r||"")}${p.sub.materials?"<br>Mitnehmen: "+esc(p.sub.materials):""}</div>`;
  } else {
    let found=null;
    for(let i=1;i<=7&&!found;i++){const d=DK[(wd+i)%7];if(!d)continue;const f=dayRows(d).find(r=>r.t==="les"&&r.sub);if(f)found={d,f}}
    if(found){
      const f=found.f;heroC=f.sub.color;listDay=found.d;listTitle=DN[DK.indexOf(found.d)-1];
      hero=`<div class="big"><small>Nächster Schultag · ${listTitle}${f.s?" · "+esc(f.s)+" Uhr":""}</small>${esc(f.sub.name)}</div><div class="sub" style="color:var(--tx)">${f.n}. Stunde${f.c.r?" · "+esc(f.c.r):""}${f.sub.materials?"<br>Mitnehmen: "+esc(f.sub.materials):""}</div>`;
    } else {
      hero=`<div class="big"><small>${dk?"Kein Unterricht eingetragen":"Wochenende"}</small>${dk?"Trag deinen Plan ein":"Frei! 🎉"}</div>`;
    }
  }
  const listRows=listDay?dayRows(listDay).filter(r=>r.t==="pause"||r.sub):[];
  const lesI=listRows.map((r,i)=>r.t!=="pause"?i:-1).filter(i=>i>=0);
  const usefulRows=listRows.filter((r,i)=>r.t!=="pause"||(lesI.some(j=>j<i)&&lesI.some(j=>j>i)));
  const list=usefulRows.map(r=>r.t==="pause"
    ?`<div class="les" style="opacity:.55"><i>${pauseIcon(r.l)}</i><b>${esc(r.l||"Pause")}</b><span>${esc(r.s)}${r.e?"–"+esc(r.e):""}</span></div>`
    :`<div class="les" data-a="det" data-id="les|${listDay}|${r.n}" style="--c:${esc(r.sub.color)};${r===p?"box-shadow:0 0 0 2px var(--pr)":""}"><i class="bd" style="--on:${ink(r.sub.color)}">${r.n}</i><b>${esc(r.sub.name)}</b><span>${[r.s?r.s+(r.e?"–"+r.e:""):"",esc(r.c.r||"")].filter(Boolean).join(" · ")}</span></div>`).join("");
  const hw=[];subs().forEach(([id,s])=>L(s.homeworkHistory).forEach(([h,x])=>{if(!x.done)hw.push({k:id+"|"+h,s,x})}));
  hw.sort((a,b)=>(a.x.dueDate||"9").localeCompare(b.x.dueDate||"9"));
  const cnt=[0,0,0,0,0,0];subs().forEach(([,s])=>L(s.grades).forEach(([,g])=>cnt[Math.min(5,Math.max(0,Math.round(g.value)-1))]++));
  const n=cnt.reduce((a,b)=>a+b,0)||1,cc=["var(--g1)","var(--g2)","var(--g3)","var(--g4)","var(--g5)","var(--g6)"];
  const r=subs().map(([,s])=>({s,a:avg(s)})).filter(x=>x.a!=null).sort((a,b)=>a.a-b.a);
  return `<div class="hd"><div><svg viewBox="0 0 1749.51 403.93" role="img" aria-label="marc5us" style="height:14px;width:auto;display:block;margin-bottom:6px;color:var(--tx);opacity:.8"><use href="#marc5us-logo"/></svg><div style="display:flex;align-items:center;gap:12px"><h2 style="margin:0">Hi ${esc(NAME().split(" ")[0])||"du"} 👋</h2>${S.profile?.photo?`<img src="${esc(S.profile.photo)}" alt="" referrerpolicy="no-referrer" style="width:44px;height:44px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px var(--glass-2)">`:`<div style="width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:var(--glass-2)">👤</div>`}</div><div class="sub">${now.toLocaleDateString("de-DE",{weekday:"long",day:"numeric",month:"long"})}</div><div data-a="nav" data-id="tips" style="cursor:pointer;margin-top:8px;font-size:1.2rem">${pill(total())}</div></div></div>
  ${aiUsed()?"":`<button class="recapTab chatTab" data-a="chat">marc5us-AI fragen<small>Noten, Fächer und Hausaufgaben abfragen</small></button>
  <button class="recapTab exTab" data-a="exercise">Übungsblatt erstellen<small>Aufgaben und Lösungen als PDF</small></button>`}
    <div class="g">${holHero(hero,heroC)}
  <div class="c"><h3>Stundenplan ${listTitle}</h3>${list||'<div class="sub">Nichts eingetragen.</div>'}</div>
  <h3 class="hsec">Anstehend</h3>
  <div class="c"><h3 style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><a href="/ausfall" style="color:inherit;text-decoration:none">Schulausfall-Prognose ↗</a> <span style="display:flex;gap:6px"><button class="btn sec" data-a="ausRefresh" style="padding:6px 10px;font-size:.75rem;box-shadow:none">↻</button><a href="/ausfall" style="font-size:.75rem;padding:6px 10px;border-radius:12px;border:1px solid var(--gbd);color:var(--pr);text-decoration:none">Vollansicht ↗</a></span></h3><div id="ausfall"><div class="sub">Lade …</div></div></div>
  <div class="c"><h3>📝 Anstehende Arbeiten</h3>${upTests().map(t=>`<div class="les" data-a="det" data-id="test|${t.id}" style="--c:${esc(D().subjects[t.subject].color)}"><i class="bd" style="--on:${ink(D().subjects[t.subject].color)}">${esc((t.stunde||"").toString().trim())||"📝"}</i><b>${esc(D().subjects[t.subject].name)}${t.topic?" – "+esc(t.topic):""}</b><span>${cdTxt(t.days)}</span><button class="x" data-a="deltest" data-id="${t.id}" style="margin-left:6px">✕</button></div>`).join("")||'<div class="sub">Keine Arbeiten eingetragen.</div>'}${upTests()[0]?`<button class="btn w" style="margin-top:10px" data-a="testEx" data-id="${upTests()[0].id}">📝 Übungsblatt zur nächsten Arbeit</button>`:""}<button class="btn w" style="margin-top:8px" data-a="addtest">+ Arbeit eintragen</button></div>
  <div class="c"><h3>Offene Hausaufgaben (${hw.length})</h3>${hw.slice(0,6).map(h=>`<div class="li" data-a="det" data-id="hw|${esc(h.k)}"><input type="checkbox" data-a="hw" data-id="${esc(h.k)}"><span><b style="color:${esc(h.s.color)}">${esc(h.s.short)}</b> ${esc(h.x.task)}</span><small class="sub">${esc(h.x.dueDate||"")}</small></div>`).join("")||'<div class="sub">Alles erledigt 🎉</div>'}</div>
  <h3 class="hsec">Überblick</h3>
  <div class="c"><h3>Notenverteilung</h3><div class="bar">${cnt.map((c,i)=>`<div style="width:${c/n*100}%;background:${cc[i]}"></div>`).join("")}</div><div class="sub">${cnt.map((c,i)=>`${i+1}er: ${c}`).join(" · ")}</div>
  ${r.length?`<div class="sub" style="margin-top:12px">Stärkstes Fach: <b style="color:var(--tx)">${esc(r[0].s.name)}</b><br>Hier lohnt sich Lernen am meisten: <b style="color:var(--tx)">${esc(r[r.length-1].s.name)}</b></div>`:""}</div></div>`;
}
function subsV(){return `<div class="hd"><div><h2>Fächer & Noten</h2><div class="sub">Tippe ein Fach für Noten und Hausaufgaben</div></div><button class="btn" data-a="addsub">+ Fach</button></div>
  <div class="c" data-a="nav" data-id="tips" style="cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px"><span><small class="sub">Gesamtschnitt</small><br><b>Tipps &amp; Analyse ansehen →</b></span>${pill(total())}</div><div class="g">${subs().sort((a,b)=>a[1].name.localeCompare(b[1].name)).map(([id,s])=>`<div class="c sc" style="--c:${esc(s.color)}" data-a="sub" data-id="${id}"><div class="ic" style="--on:${ink(s.color)}">${esc(s.short)}</div><b>${esc(s.name)}</b><div style="margin-top:8px;display:flex;justify-content:space-between;align-items:center;gap:6px">${pill(avg(s))}</div></div>`).join("")||'<div class="sub">Noch keine Fächer. Lege mit „+ Fach“ eins an.</div>'}</div>`}
function plan(){
  let h='<div class="ttw"><div class="tt"><div></div>'+DN.map(d=>`<div>${d}</div>`).join("");
  const G=gridRows(),hasL=G.map(r=>r.t!=="pause"&&DK.slice(1).some(d=>!!cell(d,r.n)));
  G.forEach((r,i)=>{
    if(r.t==="pause"){if(!(hasL.slice(0,i).includes(true)&&hasL.slice(i+1).includes(true)))return;h+=`<div class="ppause" style="grid-column:1/-1">${pauseIcon(r.l)} ${esc(r.l||"Pause")}${r.s?" · "+esc(r.s)+"–"+esc(r.e):""}</div>`;return}
    h+=`<div>${r.n}<small>${r.s?esc(r.s)+"–"+esc(r.e):""}</small></div>`;
    DK.slice(1).forEach(d=>{const c=cell(d,r.n),s=c&&D().subjects?.[c.s];
      h+=s?`<div class="cell" style="--c:${esc(s.color)};--on:${ink(s.color)}" data-a="cell" data-id="${d}_${r.n}">${esc(s.short)}<small>${esc(c.r||"")}</small></div>`:`<div class="cell empty" data-a="cell" data-id="${d}_${r.n}">+</div>`})
  });
  return `<div class="hd"><div><h2>Stundenplan</h2><div class="sub">Tippe ein Feld zum Bearbeiten</div></div><button class="btn" data-a="grid">⏱ Zeitraster</button></div>${h}</div></div>`;
}
const EGGS={
 marc5us:{ic:"🥚",name:"marc5us-Entdecker",desc:"Du hast das Logo fünfmal schnell angetippt. Gut aufgepasst!",hint:"Ein Logo, ein schneller Rhythmus"},
 konami:{ic:"🕹️",name:"Retro-Gamer",desc:"Den klassischen Code kennt jeder Gamer. Du hast ihn sofort getroffen.",hint:"Ein alter Code mit Pfeilen"},
 nacht:{ic:"🦉",name:"Nachteule",desc:"Du bist mitten in der Nacht noch wach. Respekt!",hint:"Wann schläfst du eigentlich?"},
 frueh:{ic:"🌅",name:"Frühaufsteher",desc:"Schon vor 7 Uhr auf den Beinen. Der frühe Vogel fängt den Wurm!",hint:"Der Tag beginnt früh"},
 danke:{ic:"💌",name:"Dankbar",desc:"Ein freundliches Wort in der Meldung. Das kommt gut an.",hint:"Ein Wort, das gut tut"},
 sammler:{ic:"🏆",name:"Sammler",desc:"Drei Abzeichen gesammelt. Du bist auf Schatzsuche!",hint:"Sammle die anderen"}
};
const EGG_TOTAL=Object.keys(EGGS).length-1;
let EGG_LOCAL={};
function eggHave(id){return !!((S?.profile?.eggs||{})[id]||EGG_LOCAL[id])}
function eggCount(){return Object.keys(EGGS).filter(k=>k!=="sammler"&&eggHave(k)).length}
function eggSave(id){EGG_LOCAL[id]=true;if(auth?.currentUser)update(ref(db,`users/${auth.currentUser.uid}/profile/eggs`),{[id]:true}).catch(()=>{})}
const EGG_Q=[];let EGG_OPEN=false;
function eggFound(id){
  if(!EGGS[id])return;
  if(eggHave(id))return toast(`${EGGS[id].ic} Schon gefunden: ${EGGS[id].name}`);
  eggSave(id);
  EGG_Q.push(id);
  if(eggCount()>=3&&!eggHave("sammler")){eggSave("sammler");EGG_Q.push("sammler")}
  if(!EGG_OPEN)eggNext();
}
function eggNext(){const id=EGG_Q.shift();if(!id){EGG_OPEN=false;return}EGG_OPEN=true;eggOverlay(id)}
const EGG_CSS=`.eggOv{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;background:var(--bg);color:var(--tx);opacity:0;transition:opacity .3s;padding:24px;box-sizing:border-box;overflow:hidden}
.eggOv.on{opacity:1}
.eggCv{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}
.eggX{position:absolute;top:calc(env(safe-area-inset-top,0px) + 14px);right:14px;width:44px;height:44px;border-radius:50%;border:0;background:rgba(127,127,127,.2);color:var(--tx);font-size:20px;cursor:pointer;z-index:2}
.eggCard{position:relative;z-index:1;text-align:center;color:var(--tx);max-width:340px;animation:eggPop .6s cubic-bezier(.2,1.4,.4,1)}
.eggKick{text-transform:uppercase;letter-spacing:.18em;font-size:12px;font-weight:700;color:var(--mu);margin-bottom:10px}
.eggBadge{font-size:96px;line-height:1;margin:6px 0 14px;animation:eggSpin 1.2s ease-out}
.eggCard h2{margin:0 0 8px;font-size:30px}
.eggCard p{margin:0 0 14px;color:var(--tx);font-size:16px;line-height:1.45}
.eggNum{display:inline-block;padding:6px 12px;border-radius:99px;color:var(--tx);background:rgba(127,127,127,.18);font-size:13px}
.eggBtn{position:relative;z-index:1;margin-top:26px;padding:14px 30px;border-radius:99px;border:0;background:linear-gradient(90deg,#6fb6ff,#2f7bff);color:#fff;font-size:16px;font-weight:600;cursor:pointer;box-shadow:0 10px 30px #2f7bff66;margin-bottom:calc(env(safe-area-inset-bottom,0px))}
@keyframes eggPop{from{transform:scale(.4);opacity:0}to{transform:none;opacity:1}}
@keyframes eggSpin{from{transform:rotate(-200deg) scale(.2)}to{transform:none}}
.eggGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin-top:12px}
.eggTile{border-radius:18px;padding:14px;background:rgba(127,127,127,.12);color:var(--tx);text-align:center;border:1px dashed rgba(127,127,127,.4)}
.eggTile.ok{border:1px solid rgba(47,123,255,.6);background:rgba(47,123,255,.14)}
.eggI{font-size:38px;margin-bottom:6px}
.eggTile b{display:block;font-size:14px;margin-bottom:4px}
.eggTile small{font-size:13px;color:var(--mu);line-height:1.4}`;
(()=>{if(!document.getElementById("eggCss")){const st=document.createElement("style");st.id="eggCss";st.textContent=EGG_CSS;document.head.appendChild(st)}})();
function eggConfetti(cv){
  const ctx=cv.getContext("2d"),dpr=Math.min(devicePixelRatio||1,2);
  const size=()=>{cv.width=innerWidth*dpr;cv.height=innerHeight*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)};size();
  const cols=["#6fb6ff","#2f7bff","#ffd166","#ef476f","#06d6a0","#ffffff","#c77dff"];
  let P=[];
  const burst=(n,x,y,sp)=>{for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=(.5+Math.random()*.5)*sp;P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*.4,w:6+Math.random()*8,h:4+Math.random()*6,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:cols[i%cols.length]})}};
  burst(160,innerWidth/2,innerHeight*.35,14);
  const timers=[setTimeout(()=>burst(90,innerWidth*.12,innerHeight,17),250),setTimeout(()=>burst(90,innerWidth*.88,innerHeight,17),450),setTimeout(()=>burst(60,innerWidth/2,0,8),900)];
  let id,dead=false;
  const frame=()=>{
    if(dead)return;
    ctx.clearRect(0,0,innerWidth,innerHeight);
    P=P.filter(p=>p.y<innerHeight+40);
    for(const p of P){p.vy+=.25;p.vx*=.99;p.vy*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.fillStyle=p.c;ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);ctx.restore()}
    id=requestAnimationFrame(frame);
  };
  frame();
  addEventListener("resize",size);
  return()=>{dead=true;cancelAnimationFrame(id);timers.forEach(clearTimeout);removeEventListener("resize",size)};
}
function eggOverlay(id){
  const e=EGGS[id];
  if(!document.getElementById("eggCss")){const st=document.createElement("style");st.id="eggCss";st.textContent=EGG_CSS;document.head.appendChild(st)}
  const o=document.createElement("div");o.className="eggOv";
  o.innerHTML=`<canvas class="eggCv"></canvas><button class="eggX" aria-label="Schließen">✕</button>
    <div class="eggCard"><div class="eggKick">Abzeichen freigeschaltet</div><div class="eggBadge">${e.ic}</div><h2>${e.name}</h2><p>${e.desc}</p><span class="eggNum">${eggCount()} von ${EGG_TOTAL} Abzeichen</span></div>
    <button class="eggBtn">Schließen</button>`;
  document.body.appendChild(o);
  navigator.vibrate?.([40,60,40,60,120]);
  const stop=eggConfetti(o.querySelector(".eggCv"));
  requestAnimationFrame(()=>o.classList.add("on"));
  const onKey=ev=>{if(ev.key==="Escape")close()};
  const close=()=>{
    removeEventListener("keydown",onKey);stop();
    o.classList.remove("on");
    setTimeout(()=>{o.remove();eggNext()},300);
  };
  o.querySelector(".eggX").onclick=close;
  o.querySelector(".eggBtn").onclick=close;
  addEventListener("keydown",onKey);
}
// Trigger 1: Logo fünfmal schnell antippen
let EGG_CL={n:0,t:0};
document.addEventListener("click",e=>{
  if(!e.target.closest)return;
  const lg=e.target.closest(".brandLogo")||[...document.querySelectorAll("svg")].find(v=>v.contains(e.target)&&v.querySelector("use[href='#marc5us-logo']"));
  if(!lg)return;
  const now=Date.now();EGG_CL.n=now-EGG_CL.t>1500?1:EGG_CL.n+1;EGG_CL.t=now;
  if(EGG_CL.n>=5){EGG_CL.n=0;eggFound("marc5us")}
});
// Trigger 2: Konami-Code mit Pfeilen – Tastatur oder Pad in der Sammlung
const KONAMI=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight"];
const KON_SYM={ArrowUp:"↑",ArrowDown:"↓",ArrowLeft:"←",ArrowRight:"→"};
let KON_BUF=[];
function konPush(k){
  if(!KON_SYM[k])return;
  const st=document.getElementById("eggPadS");
  KON_BUF.push(k);
  if(KON_BUF.length>=KONAMI.length){
    const ok=KON_BUF.join()===KONAMI.join();
    KON_BUF=[];
    if(ok){if(st)st.textContent="";eggFound("konami")}
    else if(st){st.textContent="Leider falsch, probier es nochmal"}
    return;
  }
  if(st)st.textContent=KON_BUF.map(x=>KON_SYM[x]).join(" ");
}
addEventListener("keydown",ev=>konPush(ev.key));
let EGG_TTL=0,EGG_TTT=0;
document.addEventListener("click",e=>{
  const k=e.target.closest?.("[data-egg]");
  if(k){konPush(k.dataset.egg);return}
  if(e.target.closest?.("#eggTitle")){
    const now=Date.now();EGG_TTL=now-EGG_TTT>1500?1:EGG_TTL+1;EGG_TTT=now;
    if(EGG_TTL>=3){EGG_TTL=0;const pad=document.getElementById("eggPad");if(pad)pad.hidden=false}
  }
});
// Trigger 3: Wort "danke" in der Meldung
document.addEventListener("input",ev=>{
  if(ev.target?.id==="mt"&&/danke/i.test(ev.target.value))eggFound("danke");
});
// Trigger 4 & 5: Tageszeit beim Öffnen
(()=>{
  const h=new Date().getHours();
  if(h<5)setTimeout(()=>eggFound("nacht"),6000);
  else if(h>=5&&h<7)setTimeout(()=>eggFound("frueh"),6000);
})();
function wowPop(){
  if(window.__tourBusy||document.getElementById("tour")||lock)return;
  const u=auth.currentUser;if(!u||!S||!S.profile)return;
  const key="marc5us_wow_"+u.uid;if(localStorage.getItem(key))return;
  const created=Number(S.profile.created)||(u.metadata&&u.metadata.creationTime?Date.parse(u.metadata.creationTime):0);
  if(!created)return;
  localStorage.setItem(key,"1");
  const first=esc(((S.profile.name||u.displayName||"du").trim().split(" ")[0])||"du");
  const days=Math.max(0,Math.floor((Date.now()-created)/864e5));
  const since=new Date(created).toLocaleDateString("de-DE",{day:"numeric",month:"long",year:"numeric"});
  const sub=days===0?"Du bist heute dazugekommen. Schön, dass du da bist!":days===1?"Das entspricht einem Tag. Schön, dass du da bist!":"Das entspricht "+days+" Tagen. Schön, dass du da bist!";
  const ov=document.createElement("div");ov.id="wowOv";
  ov.innerHTML=`<div class="wowBox">
    <div class="wowHeart">❤️</div>
    <h2>Wow, ${first}!</h2>
    <p>Du bist schon seit <b>${esc(since)}</b> dabei.</p>
    <div class="wowDays">${days} ${days===1?"Tag":"Tage"}</div>
    <p>${sub}</p>
    <p>Danke, dass du marc5us nutzt. 💜</p>
    <button id="wowX">Danke!</button>
  </div>`;
  document.body.appendChild(ov);
  const box=ov.querySelector(".wowBox");
  const hearts=["❤️","💜","💙","💖","✨"];
  for(let i=0;i<9;i++){
    const f=document.createElement("span");f.className="wowFloat";f.textContent=hearts[i%hearts.length];
    f.style.left=(8+Math.random()*84)+"%";f.style.animationDelay=(0.3+i*0.18)+"s";
    box.appendChild(f);
  }
  const close=()=>ov.remove();
  ov.querySelector("#wowX").onclick=close;
  ov.onclick=e=>{if(e.target===ov)close()};
}
function supBar(){
  let b=document.getElementById("supBar");
  if(!b){b=document.createElement("div");b.id="supBar";b.hidden=true;b.onclick=()=>A.support();document.body.insertBefore(b,document.body.firstChild)}
  const sa=S&&S.supportAccess;const ok=!!(sa&&sa.expiresAt>Date.now());
  b.hidden=!ok;
  if(ok){const left=sa.expiresAt-Date.now();const h=Math.floor(left/36e5),m=Math.floor(left%36e5/6e4);
    b.textContent=`Support-Zugriff aktiv · Code ${sa.code} · noch ${h} h ${m} min · tippen zum Verwalten`;
    document.getElementById("app").style.paddingTop=`calc(env(safe-area-inset-top,0px) + ${b.offsetHeight}px)`;}
  else document.getElementById("app").style.paddingTop="";
}
setInterval(()=>{if(typeof S!=="undefined")supBar()},30000);
function me(){const p=S.profile||{};
  const hasPw=mode==="auth"&&user?.providerData?.some(x=>x.providerId==="password");
  const mail=p.email&&!p.email.endsWith("@schule.marc5us.app")?p.email:"";
  const msgN=msgCount();
  const svgI=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  const IC={upass:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L21 2"/><path d="M18 5l3 3"/><path d="M15 8l2.5 2.5"/></svg>',recapOpen:svgI('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>'),archiv:svgI('<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4"/>'),eggs:svgI('<path d="M12 3c3.5 0 6 5.5 6 10a6 6 0 0 1-12 0c0-4.5 2.5-10 6-10z"/>'),support:svgI('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),uname:svgI('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>'),upass:'<svg viewBox="-60 146 2400 2400" width="20" height="20" aria-hidden="true"><path transform="rotate(45 1140 1346)" fill="currentColor" stroke="currentColor" stroke-width="90" stroke-linejoin="round" d="M 1277.28125 486.21875 C 1278.609375 587.820312 1197.328125 671.269531 1095.730469 672.601562 C 994.132812 673.941406 910.6875 592.660156 909.351562 491.058594 C 908.015625 389.460938 989.296875 306.011719 1090.898438 304.679688 C 1192.5 303.339844 1275.941406 384.621094 1277.28125 486.21875 M 1259.058594 486.460938 C 1257.859375 394.921875 1182.679688 321.691406 1091.140625 322.890625 C 999.597656 324.089844 926.363281 399.28125 927.566406 490.820312 C 928.769531 582.359375 1003.949219 655.589844 1095.488281 654.390625 C 1187.03125 653.191406 1260.269531 578 1259.058594 486.460938 Z M 1403.769531 1048.050781 C 1397.140625 1053.308594 1390.371094 1058.390625 1383.449219 1063.300781 L 1380.421875 1087.449219 L 1380.421875 1087.460938 C 1380.410156 1087.460938 1380.390625 1087.46875 1380.378906 1087.480469 L 1371.109375 1160.800781 L 1297.71875 1183.960938 C 1293.878906 1185.171875 1291.289062 1188.761719 1291.359375 1192.78125 L 1307.199219 2267.457031 L 1185.25 2356.183594 L 1168.328125 2368.496094 C 1167.960938 2368.21875 1167.578125 2367.9375 1167.199219 2367.660156 L 1167.460938 2388.855469 C 1167.789062 2388.882812 1168.109375 2388.894531 1168.421875 2388.890625 C 1170.261719 2388.867188 1172.101562 2388.285156 1173.660156 2387.148438 L 1185.550781 2378.5 L 1321.730469 2279.40625 C 1324.128906 2277.664062 1325.519531 2274.867188 1325.480469 2271.910156 L 1309.671875 1199.289062 L 1382.148438 1176.421875 C 1385.539062 1175.351562 1387.988281 1172.410156 1388.441406 1168.878906 L 1400.558594 1073.429688 L 1400.539062 1073.429688 L 1403.789062 1048.050781 Z M 1162.960938 1353.050781 C 1157.941406 1353.109375 1153.910156 1357.25 1153.980469 1362.269531 L 1167.460938 2388.855469 L 1167.199219 2367.660156 C 1167.578125 2367.9375 1167.960938 2368.21875 1168.328125 2368.496094 L 1185.25 2356.183594 L 1172.191406 1362.039062 C 1172.128906 1357 1168 1352.980469 1162.960938 1353.050781 Z M 874.550781 1086.929688 L 874.902344 1108.039062 L 876.941406 1229.941406 C 877.007812 1233.960938 879.703125 1237.460938 883.578125 1238.550781 L 936.179688 1253.371094 L 944.859375 1321.019531 C 945.109375 1322.96875 945.984375 1324.789062 947.351562 1326.199219 C 978.179688 1358.011719 1005.089844 1386.390625 1008.691406 1412.390625 C 1012.171875 1437.519531 993.777344 1462.699219 971.285156 1492.339844 C 969.183594 1495.109375 968.839844 1498.839844 970.40625 1501.941406 C 983.785156 1528.5 995.4375 1552.140625 994.527344 1574.46875 C 993.617188 1596.765625 980.113281 1619.015625 964.628906 1644.023438 C 962.671875 1647.183594 962.832031 1651.214844 965.03125 1654.210938 C 992.644531 1691.792969 1017.171875 1725.78125 1018.820312 1752.988281 C 1020.378906 1778.828125 1000.839844 1800.367188 976.820312 1825.835938 C 974.144531 1828.671875 973.570312 1832.894531 975.390625 1836.339844 C 992.808594 1869.3125 1008.199219 1899.007812 1008.171875 1921.320312 C 1008.140625 1942.25 994.128906 1957.824219 976.550781 1976.605469 C 973.632812 1979.726562 973.273438 1984.457031 975.691406 1987.980469 L 975.824219 1988.171875 C 1001.511719 2025.589844 1024.539062 2059.753906 1026.03125 2090.097656 C 1027.5 2119.878906 1008.089844 2147.652344 985.691406 2178.945312 C 983.535156 2181.957031 983.417969 2185.972656 985.394531 2189.109375 L 985.613281 2189.453125 C 1011.558594 2230.601562 1038.03125 2272.589844 1067.761719 2305.769531 C 1097.679688 2339.15625 1130.710938 2363.425781 1162.898438 2387.117188 C 1164.269531 2388.125 1165.851562 2388.703125 1167.460938 2388.851562 L 1167.191406 2367.660156 C 1137.128906 2345.480469 1107.898438 2323.265625 1081.328125 2293.613281 C 1053.929688 2263.035156 1029.171875 2224.355469 1004.070312 2184.578125 C 1024.390625 2156.121094 1045.960938 2124.496094 1044.230469 2089.203125 C 1042.519531 2054.519531 1018.21875 2017.796875 994.851562 1983.707031 C 1010.089844 1967.246094 1026.339844 1947.757812 1026.390625 1921.351562 C 1026.429688 1895.128906 1010.148438 1863.183594 994.546875 1833.601562 C 1015.769531 1811.027344 1038.988281 1784.808594 1037 1751.886719 C 1035.050781 1719.574219 1008.441406 1682.535156 983.359375 1648.390625 C 997.203125 1625.945312 1011.660156 1601.207031 1012.730469 1575.210938 C 1013.800781 1549.078125 1001.269531 1522.78125 989.234375 1498.839844 C 1009.210938 1472.480469 1031.210938 1442.230469 1026.730469 1409.890625 C 1022.230469 1377.378906 990.902344 1344.949219 962.554688 1315.710938 L 953.480469 1245.078125 C 953.015625 1241.460938 950.429688 1238.460938 946.914062 1237.46875 L 895.039062 1222.859375 L 893.28125 1117.640625 C 893.277344 1117.640625 893.273438 1117.640625 893.273438 1117.640625 L 893.28125 1117.640625 L 892.9375 1097.03125 C 886.738281 1093.800781 880.605469 1090.429688 874.558594 1086.929688 Z M 1104.160156 187.910156 C 833.4375 191.46875 616.859375 413.808594 620.414062 684.53125 C 622.820312 867.53125 725.191406 1025.789062 874.902344 1108.039062 L 874.628906 1091.621094 L 874.550781 1086.929688 C 735.378906 1006.398438 640.894531 856.761719 638.628906 684.289062 C 635.207031 423.628906 843.738281 209.550781 1104.398438 206.128906 C 1365.058594 202.699219 1579.140625 411.230469 1582.570312 671.890625 C 1584.558594 824.011719 1514.378906 960.269531 1403.769531 1048.050781 L 1400.539062 1073.429688 C 1523.769531 982.890625 1602.941406 836.210938 1600.78125 671.660156 C 1597.21875 400.929688 1374.878906 184.359375 1104.160156 187.910156 Z M 1104.160156 187.910156 "/></svg>',migrate:svgI('<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/>'),ortSet:svgI('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),calendar:svgI('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>'),xpdf:svgI('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>'),hinw:svgI('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>'),push:svgI('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>'),meld:svgI('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 17l4 4 5.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.6-.6-.6-2.6z"/>'),pwa:svgI('<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>')};
  const row=(a,icon,label,extra="")=>`<button class="mrow" data-a="${a}">${icon?`<span class="mic">${IC[a]||icon}</span>`:""}<span class="mlab">${label}</span>${extra}<span class="mchev">›</span></button>`;
  const grp=(title,inner)=>`<section class="mgrp">${title?`<div class="mgt">${title}</div>`:""}<div class="mbox">${inner}</div></section>`;
  const badge=msgN?`<b class="nbadge mb">${msgN>9?"9+":msgN}</b>`:"";
  const gsOpts=Object.entries(GSYS).map(([k,t])=>`<option value="${k}" ${gsys()===k?"selected":""}>${t}</option>`).join("");
  const goalOpts=[1,1.3,1.5,1.7,2,2.3,2.5,2.7,3].map(v=>`<option value="${v}" ${(Number(p.goal)||2)===v?"selected":""}>${v.toFixed(1).replace(".",",")}</option>`).join("");
  return `<div class="me">
    <div class="mhead">
      <div class="mavw">${p.photo?`<img class="av" src="${esc(p.photo)}" referrerpolicy="no-referrer" alt="">`:`<div class="av mav"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#c9ced6"/><circle cx="12" cy="9.2" r="4.1" fill="#f4f6f8"/><path d="M4.2 21.4c1.7-3.8 4.5-5.5 7.8-5.5s6.1 1.7 7.8 5.5c-2.3 1.9-5 3-7.8 3s-5.5-1.1-7.8-3z" fill="#f4f6f8"/></svg></div>`}</div>
      <h2>${esc(NAME())}</h2>
      ${mail?`<div class="sub">${esc(mail)}</div>`:""}
      <div class="sub">Deine Daten sind auf allen Geräten synchron</div>
      <button class="btn sec mfoto" data-a="pfoto">Foto bearbeiten</button>
      <div id="pfotobox" class="mfotobox" style="display:none"><button class="btn sec" data-a="photo">📷 ${p.photo?"Foto ändern":"Foto hinzufügen"}</button>${p.photo?'<button class="btn sec" data-a="photoDel">Entfernen</button>':""}</div>
    </div>
    ${grp("Konto", (hasPw?row("uname","👤","Benutzername ändern"):"")+row("support","🔐","Support-Zugriffscode")+row("upass","🛡️","Passwort ändern")+row("recapOpen","✦","Recap 2026")+row("archiv","✦","Archiv: Halbjahre & Schuljahre")+row("eggs","✦","Sammlung",`<span class="mlab" style="flex:none;color:var(--mu)">${eggCount()}/${EGG_TOTAL}</span>`)+(mode==="legacy"?row("migrate","🔄","Konto für Push umstellen"):""))}
    ${grp("Schule", row("ortSet","📍","Orts- & Schuleinstellungen")+row("calendar","📅","Kalender & Klassenarbeiten")+row("xpdf","📄","Klassenarbeiten als PDF"))}
    ${grp("Noten", `<div class="mset"><span class="mlab">Notensystem</span><select id="gsSel">${gsOpts}</select></div><div class="mset"><span class="mlab">Notenziel (Standard)</span><select id="goalSel">${goalOpts}</select></div><div class="mbtns"><button class="btn sec" data-a="gsSave">Notensystem speichern</button><button class="btn sec" data-a="goalSave">Notenziel speichern</button></div>`)}
    ${grp("Darstellung", row("xtheme",`<span class="tsw"><span class="ti-sun">${SUNI}</span><span class="ti-moon">${MOONI}</span></span>`,`<span class="ti-lbl"><span class="ti-l-light">Light Mode</span><span class="ti-l-dark">Dark Mode</span></span>`))}
    ${grp("Mitteilungen", row("hinw","📬","Nachrichten",badge)+row("push","🔔","Push-Erinnerungen"))}
    ${grp("Hilfe", row("meld","🛠","Problem oder Wunsch melden")+row("pwa","📱","App installieren"))}
    ${grp("", `<button class="mrow" data-a="tour"><span class="mlab">App-Tour ansehen</span></button>`)}
    ${grp("", `<button class="mrow danger" data-a="logout"><span class="mlab">Abmelden</span></button>`)}
  </div>`;}
/* ---------- Recap 2026 ---------- */
const RC_MN=["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
const rcFirst=()=>(NAME()||"").split(" ")[0]||"du";
const rcAv=(big)=>{const ph=S.profile?.photo;const cls=big?"rcAv":"rcAvS";return ph?`<img class="${cls}" src="${esc(ph)}" referrerpolicy="no-referrer" alt="">`:`<div class="${cls} rcAvI"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#c9ced6"/><circle cx="12" cy="9.2" r="4.1" fill="#f4f6f8"/><path d="M4.2 21.4c1.7-3.8 4.5-5.5 7.8-5.5s6.1 1.7 7.8 5.5c-2.3 1.9-5 3-7.8 3s-5.5-1.1-7.8-3z" fill="#f4f6f8"/></svg></div>`};
function recapStats(){
  const Y="2026";
  const SJ=subs().map(([id,s])=>{
    const gs=L(s.grades).map(([gid,g])=>({...g,id:gid})).filter(g=>(g.date||"").startsWith(Y));
    const w=gs.reduce((a,g)=>a+(g.weight||1),0),sum=gs.reduce((a,g)=>a+g.value*(g.weight||1),0);
    return {id,name:s.name||"Fach",color:s.color||"#5aa9ff",gs,n:gs.length,avg:w?sum/w:null,hwAll:L(s.homeworkHistory).length,hwDone:L(s.homeworkHistory).filter(([,x])=>x.done).length};
  });
  const all=SJ.flatMap(s=>s.gs.map(g=>({...g,sub:s.name,color:s.color})));
  const withAvg=SJ.filter(s=>s.avg!=null);
  const best=withAvg.length?withAvg.reduce((a,b)=>b.avg<a.avg?b:a):null;
  const hard=withAvg.length>1?withAvg.reduce((a,b)=>b.avg>a.avg?b:a):null;
  const top=all.length?all.reduce((a,b)=>b.value<a.value?b:a):null;
  const most=SJ.length?SJ.reduce((a,b)=>b.n>a.n?b:a):null;
  const grades=[1,2,3,4,5,6].map(k=>all.filter(g=>Math.round(g.value)===k).length);
  const months=Array.from({length:12},(_,i)=>all.filter(g=>+g.date.slice(5,7)===i+1).length);
  const mx=Math.max(...months);const mi=months.indexOf(mx);
  const ranking=withAvg.slice().sort((a,b)=>a.avg-b.avg);
  const tests=L(D().tests).filter(([,t])=>(t.date||"").startsWith(Y)).length;
  const hwDone=SJ.reduce((a,s)=>a+s.hwDone,0),hwTotal=SJ.reduce((a,s)=>a+s.hwAll,0);
  return {n:all.length,avg:total(),best,hard,top,most,grades,months,monthMax:mx?{name:RC_MN[mi],n:mx}:null,ranking,tests,hwDone,hwTotal,subjects:SJ.length,noten:all};
}
const rcBar=(name,color,avg)=>{const pct=Math.max(10,Math.min(100,(6-avg)/5*100+10));return `<div class="rcRow"><span class="rcN" style="color:color-mix(in srgb,${color} 62%,#fff)">${esc(name)}</span><div class="rcTr"><i style="--cc:${color};--w:${pct}%"></i></div><b style="color:${col(avg)}">${fmtG(avg)}</b></div>`};
function recapSlides(st){
  const nm=esc(rcFirst());
  const sl=[];
  sl.push({html:`${rcAv(true)}<div class="k">Hi ${nm}</div><div class="intro">2026</div><div class="s" style="margin-top:14px">Dein Schuljahr in Zahlen – los geht's</div>`});
  if(!st.n){
    sl.push({html:`<div class="k">Noch leer</div><div class="big" style="font-size:2.4rem">Keine Noten 2026</div><div class="s">Trag deine Noten ein, dann siehst du hier dein Recap, ${nm}.</div>`});
  }else{
    sl.push({html:`<div class="k">Noten geschrieben</div><div class="big" data-n="${st.n}">${st.n}</div><div class="s">${nm}, jede einzelne zählt. Verteilt auf ${st.subjects} Fächer.</div>`});
    if(st.avg!=null)sl.push({html:`<div class="k">Dein Gesamtschnitt</div><div class="big c" style="--cc:${col(st.avg)}">${fmtG(st.avg)}</div><div class="s">über alle Fächer</div>`});
    if(st.top)sl.push({html:`<div class="k">Deine beste Note</div><div class="big c" style="--cc:${col(st.top.value)}">${fmtG(st.top.value)}</div><div class="chipC" style="background:${st.top.color}">${esc(st.top.sub)}${st.top.name?" · "+esc(st.top.name):""}</div>`});
    if(st.ranking.length)sl.push({html:`<div class="k">Fach-Ranking</div><div class="big" style="font-size:2rem;margin:6px 0 14px">Deine Fächer</div>${st.ranking.map(s=>rcBar(s.name,s.color,s.avg)).join("")}`});
    if(st.best)sl.push({html:`<div class="k">Dein stärkstes Fach</div><div class="big c" style="--cc:${st.best.color}">${esc(st.best.name)}</div><div class="s">Schnitt ${fmtG(st.best.avg)} – ${nm}, stark!</div>`});
    if(st.hard&&st.best&&st.hard.id!==st.best.id)sl.push({html:`<div class="k">Hier steckt Potenzial</div><div class="big c" style="--cc:${st.hard.color}">${esc(st.hard.name)}</div><div class="s">Schnitt ${fmtG(st.hard.avg)} – 2027 holst du das auf</div>`});
    const gmax=Math.max(...st.grades,1);
    const gcols=st.grades.map((c,i)=>`<div><small>${c}</small><i style="--cc:${col(i+1)};--h:${Math.max(4,c/gmax*130)}px"></i><span style="font-size:.75rem;font-weight:700">${i+1}</span></div>`).join("");
    sl.push({html:`<div class="k">Notenverteilung</div><div class="big" style="font-size:2rem;margin:6px 0 0">Wie oft welche Note</div><div class="rcCols">${gcols}</div>`});
    if(st.most)sl.push({html:`<div class="k">Lieblingsfach</div><div class="big c" style="--cc:${st.most.color}">${esc(st.most.name)}</div><div class="s">${st.most.n} Noten in diesem Jahr</div>`});
    if(st.monthMax){
      const mx=Math.max(...st.months,1);
      const mcols=st.months.map((c,i)=>`<div><small>${c||""}</small><i style="--cc:linear-gradient(180deg,#ff4d8d,#7c3aed);--h:${Math.max(3,c/mx*130)}px;background:linear-gradient(180deg,#ff9f1c,#ff4d8d,#7c3aed)"></i><span style="font-size:.65rem;font-weight:700">${RC_MN[i].slice(0,3)}</span></div>`).join("");
      sl.push({html:`<div class="k">Dein Jahresverlauf</div><div class="big" style="font-size:2rem;margin:6px 0 0">Fleißigster Monat: ${st.monthMax.name}</div><div class="s">${st.monthMax.n} Noten</div><div class="rcCols" style="height:150px">${mcols}</div>`});
    }
    sl.push({html:`<div class="k">Klassenarbeiten</div><div class="big" data-n="${st.tests}">${st.tests}</div><div class="s">in 2026 eingetragen</div>`});
    const pct=st.hwTotal?Math.round(st.hwDone/st.hwTotal*100):0;
    sl.push({html:`<div class="k">Hausaufgaben</div><div class="big" data-n="${pct}">${pct}%</div><div class="s">${st.hwDone} von ${st.hwTotal} erledigt</div>`});
  }
  sl.push({html:`${rcAv(false)}<div class="k">Danke, ${nm}</div><div class="intro">Auf 2027!</div><div class="s" style="margin-top:14px">Du hast das Jahr gemeistert.</div>`});
  return sl;
}
let rcList=[],rcI=0,rcTimer=null;
function recapClose(){clearTimeout(rcTimer);rcMusicOff();const r=$("#rc");if(r)r.classList.remove("on")}
function rcShow(i){
  clearTimeout(rcTimer);
  if(i>=rcList.length){recapClose();return}
  if(i<0)i=0;
  rcI=i;
  $("#rcBody").innerHTML=`<div class="rcS">${rcList[i].html}</div>`;
  const bars=$("#rcBars");
  bars.innerHTML=rcList.map(()=>"<i><b></b></i>").join("");
  [...bars.children].forEach((el,j)=>{const b=el.firstElementChild;b.style.transition="none";b.style.width=j<i?"100%":"0%"});
  const cur=bars.children[i].firstElementChild;void cur.offsetWidth;
  cur.style.transition="width 5s linear";cur.style.width="100%";
  rcTimer=setTimeout(()=>rcShow(i+1),5000);
  $("#rcBody").querySelectorAll("[data-n]").forEach(el=>{
    const to=+el.dataset.n,t0=performance.now();
    const step=t=>{const p=Math.min(1,(t-t0)/1100);el.textContent=Math.round(to*(1-Math.pow(1-p,3)))+(el.dataset.n&&el.textContent.endsWith("%")?"%":"");if(p<1)requestAnimationFrame(step)};
    requestAnimationFrame(step);
  });
}
let rcAC=null,rcMaster=null,rcTimerM=null,rcNodes=[],rcMuted=false,rcNext=0,rcStep=0;
const RC_BASS=[110,110,130.81,110,82.41,110,146.83,164.81];
function rcPluck(freq,when,dur,type,vol){
  const o=rcAC.createOscillator(),g=rcAC.createGain();
  o.type=type;o.frequency.value=freq;
  g.gain.setValueAtTime(0.0001,when);g.gain.exponentialRampToValueAtTime(vol,when+0.01);g.gain.exponentialRampToValueAtTime(0.0001,when+dur);
  o.connect(g);g.connect(rcMaster);o.start(when);o.stop(when+dur+0.05);
}
function rcSchedule(){
  const eighth=60/112/2;
  while(rcNext<rcAC.currentTime+0.25){
    const n=RC_BASS[rcStep%8];
    rcPluck(n,rcNext,eighth*0.9,"sawtooth",0.3);
    if(rcStep%8===0)rcPluck(n/2,rcNext,0.9,"sine",0.8);
    if(rcStep%4===2)rcPluck(n*4,rcNext,0.12,"square",0.05);
    rcNext+=eighth;rcStep++;
  }
}
function rcMusicOn(){
  if(rcMuted)return;
  try{if(navigator.audioSession)navigator.audioSession.type="playback"}catch(e){}
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  if(!rcAC){rcAC=new AC();rcMaster=rcAC.createGain();rcMaster.gain.value=0.22;rcMaster.connect(rcAC.destination)}
  if(rcAC.state==="suspended")rcAC.resume();
  if(rcTimerM)return;
  const t=rcAC.currentTime;
  const f=rcAC.createBiquadFilter();f.type="lowpass";f.frequency.value=420;f.Q.value=6;
  const lfo=rcAC.createOscillator();lfo.frequency.value=0.12;
  const lg=rcAC.createGain();lg.gain.value=160;lfo.connect(lg);lg.connect(f.frequency);lfo.start(t);
  const dg=rcAC.createGain();dg.gain.setValueAtTime(0,t);dg.gain.linearRampToValueAtTime(0.45,t+2);
  [55,82.41,110].forEach((hz,i)=>{const o=rcAC.createOscillator();o.type="sawtooth";o.frequency.value=hz;o.detune.value=i*4-4;o.connect(f);o.start(t);rcNodes.push(o)});
  f.connect(dg);dg.connect(rcMaster);rcNodes.push(lfo,f,dg);
  rcNext=t+0.05;rcStep=0;
  rcTimerM=setInterval(rcSchedule,60);
  rcHint();setTimeout(rcHint,1200);
}
function rcHint(){
  const h=$("#rcH");if(!h)return;
  const iOS=/iPhone|iPad|iPod/.test(navigator.userAgent)&&!navigator.audioSession;
  const off=!rcAC||rcAC.state!=="running";
  h.textContent=(!rcMuted&&(off||iOS))?"Stummmodus aktiv? Schalte ihn aus, damit die Musik spielt.":"";
}
function rcMusicOff(){
  clearInterval(rcTimerM);rcTimerM=null;
  if(rcMaster&&rcAC){const t=rcAC.currentTime;rcMaster.gain.cancelScheduledValues(t);rcMaster.gain.setValueAtTime(rcMaster.gain.value,t);rcMaster.gain.linearRampToValueAtTime(0,t+0.4)}
  const nodes=rcNodes;rcNodes=[];
  setTimeout(()=>{nodes.forEach(n=>{try{n.stop()}catch(e){}});if(rcMaster&&!rcTimerM)rcMaster.gain.value=0.22},450);
}
function openRecap(){
  rcList=recapSlides(recapStats());
  let r=$("#rc");
  if(!r){
    r=document.createElement("div");r.id="rc";r.className="rc";
    r.innerHTML='<div class="rcBars" id="rcBars"></div><button class="rcX" id="rcX" aria-label="Schließen">✕</button><button class="rcM" id="rcM"></button><div class="rcH" id="rcH"></div><div class="rcBody" id="rcBody"></div><button class="rcL" id="rcL" aria-label="Zurück"></button><button class="rcR" id="rcR" aria-label="Weiter"></button>';
    document.body.appendChild(r);
    $("#rcX").onclick=recapClose;
    $("#rcM").onclick=()=>{rcMuted=!rcMuted;if(rcMuted)rcMusicOff();else rcMusicOn();$("#rcM").textContent=rcMuted?"Ton an":"Ton aus";rcHint()};
    let rcY=null,rcX0=null;
    r.addEventListener("touchstart",e=>{rcY=e.touches[0].clientY;rcX0=e.touches[0].clientX},{passive:true});
    r.addEventListener("touchend",e=>{if(rcY==null)return;const t=e.changedTouches[0],dy=t.clientY-rcY,dx=t.clientX-rcX0;rcY=null;if(dy>90&&Math.abs(dy)>Math.abs(dx)*1.5)recapClose()},{passive:true});
    $("#rcL").onclick=()=>rcShow(rcI-1);
    $("#rcR").onclick=()=>rcShow(rcI+1);
  }
  $("#rcM").textContent=rcMuted?"Ton an":"Ton aus";
  try{localStorage.setItem("marc5us_recap2026_seen","1")}catch(e){}
  r.classList.add("on");rcMusicOn();rcShow(0);
}
let rcPopShown=false;
function recapPrompt(){
  if(lock||view!=="home"||rcPopShown||localStorage.getItem("marc5us_recap2026_seen"))return;
  const st=recapStats();if(!st.n)return;
  rcPopShown=true;
  setTimeout(()=>{if($("#ov").classList.contains("on")){rcPopShown=false;return}
    localStorage.setItem("marc5us_recap2026_seen","1");
    open(()=>sheet(`<div style="background:linear-gradient(135deg,#ff4d8d,#ff9f1c,#7c3aed,#22d3ee,#ff4d8d);background-size:300% 300%;animation:rcFlow 6s ease infinite;border-radius:26px;padding:26px 20px 22px;color:#fff;text-align:center;margin-bottom:16px;box-shadow:0 18px 50px rgba(124,58,237,.45)">
      ${rcAv(false)}
      <div style="font-size:.8rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;opacity:.92">Hi ${esc(rcFirst())}</div>
      <div style="font-size:clamp(1.7rem,8vw,2.3rem);font-weight:900;line-height:1.05;margin:6px 0 10px">Dein Recap 2026 ist da</div>
      <div style="font-weight:700;opacity:.95">${st.n} Noten${st.avg!=null?" · Schnitt "+fmtG(st.avg):""}</div>
    </div>
    <button class="btn w" data-a="recapOpen" style="background:linear-gradient(135deg,#1565e0,#2f7bff);box-shadow:0 10px 28px rgba(21,101,224,.45)">Recap ansehen</button>
    <button style="background:none;border:0;color:var(--mu);font-weight:600;margin-top:14px;cursor:pointer;font-size:.9rem" data-a="close">Später</button>`))},900);
}
function open(fn){sheetFn=fn;fn();$("#ov").classList.add("on")}
function close(){if(lock)return;$("#ov").classList.remove("on");sheetFn=null;cur=null}
const sheet=h=>$("#sh").innerHTML=clean(h);
function subSheet(){const s=D().subjects?.[cur];if(!s)return close();eG=eH=null;
  const gr=L(s.grades).sort((a,b)=>(b[1].date||"").localeCompare(a[1].date||"")),hw=L(s.homeworkHistory);
  sheet(`<div class="hd"><div><h2 style="color:${esc(s.color)}">${esc(s.name)}</h2><div class="sub">Schnitt ${pill(avg(s))}${s.inTotal===false?" · zählt nicht zur Gesamtnote":""}</div></div><button class="x" data-a="close">✕</button></div>
  <details><summary>✏️ Fach bearbeiten</summary><div style="padding:0 16px 16px"><div class="row"><input id="fe_n" value="${esc(s.name)}" placeholder="Name"><input id="fe_s" value="${esc(s.short)}" maxlength="5" placeholder="Kürzel"></div><input id="fe_c" type="color" value="${esc(s.color||"#6366f1")}" style="height:48px;padding:3px"><input id="fe_m" value="${esc(s.materials||"")}" placeholder="Mitnehmen (Buch, Heft …)"><label class="sub" style="display:block;margin:6px 0 2px">Notenziel für dieses Fach</label><select id="fe_g" style="margin-bottom:10px"><option value="">Wie im Profil (Standard)</option>${[1,1.3,1.5,1.7,2,2.3,2.5,2.7,3].map(v=>`<option value="${v}" ${s.goal===v?"selected":""}>${v.toFixed(1).replace(".",",")}</option>`).join("")}</select><label class="li" style="border:0;cursor:pointer"><input type="checkbox" id="fe_t" ${s.inTotal===false?"":"checked"}><span>Fach fließt in die Gesamtnote ein</span></label><div class="row"><div><label class="sub">Gewicht Schulaufgaben</label><input id="fe_wsa" type="number" min="0" step="0.5" value="${s.wSa??1}"></div><div><label class="sub">Gewicht KLNW</label><input id="fe_wkl" type="number" min="0" step="0.5" value="${s.wKl??1}"></div></div><div class="sub" style="font-size:.8rem;margin:4px 0 10px">Beispiel: 2 und 1 heißt, Schulaufgaben zählen doppelt.</div><button class="btn w" data-a="saveedit">Änderungen speichern</button></div></details>
  <h3 style="margin:14px 0 8px">Noten</h3>${gr.map(([id,g])=>`<div class="li" data-a="det" data-id="gr|${cur}|${id}"><span>${esc(g.name)} <small class="sub">${g.category==="sa"?"Schulaufgabe":"Kleiner Nachweis"} · ×${g.weight||1} · ${esc(g.date||"")}</small></span>${pill(g.value)}<button class="x" data-a="eg" data-id="${id}">✏️</button><button class="x" data-a="delg" data-id="${id}">🗑</button></div>`).join("")||'<div class="sub">Noch keine Noten.</div>'}
  <div id="gf" style="margin-top:12px"><div class="row"><input id="gn" placeholder="Titel, z. B. 1. SA"><select id="gt"><option value="sa">Schulaufgabe</option><option value="kl">Ex / mündlich</option></select></div>
  <div class="row">${gradeIn(null)}<input id="gw" type="number" min="0.5" step="0.5" value="1" placeholder="Gewicht"><input id="gd" type="date"></div><button class="btn w" id="gbtn" data-a="addg">Note speichern</button></div>
  <h3 style="margin:20px 0 8px">Hausaufgaben</h3>${hw.map(([id,x])=>`<div class="li" data-a="det" data-id="hw|${cur}|${id}"><input type="checkbox" ${x.done?"checked":""} data-a="hw" data-id="${cur}|${id}"><span style="${x.done?"text-decoration:line-through;opacity:.5":""}">${esc(x.task)} <small class="sub">${esc(x.dueDate||"")}</small></span><button class="x" data-a="eh" data-id="${id}">✏️</button><button class="x" data-a="delh" data-id="${id}">🗑</button></div>`).join("")||'<div class="sub">Keine Hausaufgaben.</div>'}
  <div class="row" style="margin-top:12px"><input id="ht" placeholder="Hausaufgabe"><input id="hd" type="date"></div><button class="btn w" id="hbtn" data-a="addh">Hausaufgabe speichern</button>
  <button class="btn d w" style="margin-top:18px" data-a="delsub">Fach löschen</button>`)}

const A={
  login:google,close,
  tab:id=>{document.querySelectorAll(".tabs button").forEach(b=>b.classList.toggle("on",b.dataset.id===id));["lf","rf"].forEach(f=>$("#"+f).classList.toggle("on",f===id))},
  logout:()=>{if(mode==="legacy"){localStorage.removeItem(LS);if(off)off();showLogin()}else signOut(auth)},
  nav:id=>{view=id;anim=true;render()},
  sub:id=>{cur=id;open(subSheet)},
  tg:(id,t)=>{sel.has(id)?sel.delete(id):sel.add(id);t.classList.toggle("on",sel.has(id));t.classList.remove("pop");void t.offsetWidth;t.classList.add("pop");obCountUp()},allsub:()=>{CAT.forEach(c=>sel.add(c[0]));obPicks()},nonesub:()=>{sel.clear();document.querySelectorAll(".pick").forEach(b=>{b.classList.remove("on","pop")});obCountUp()},obNext:()=>{if(obStep===1&&!sel.size)return toast("Wähle mindestens ein Fach");obGo(obStep+1)},obBack:()=>obGo(obStep-1),tour:()=>{close();setTimeout(startTour,260)},
  fin:async()=>{if(!sel.size)return toast("Wähle mindestens ein Fach");const subjects={};
    CAT.filter(c=>sel.has(c[0])).forEach(c=>subjects[c[0]]={name:c[1],short:c[2],color:c[3],materials:""});
    try{await set(ref(db,`users/${key}/content`),{subjects});await set(P("grid"),gridMode==="own"?Array.from({length:10},(_,i)=>({t:"les",n:i+1,s:"",e:""})):STD_GRID.map(r=>({...r})));const prev=S.profile||{};await set(ref(db,`users/${key}/profile`),{...prev,schule:prev.schule||STD_SCHULE,name:prev.name||user?.displayName||user?.email?.split("@")[0]||key,email:prev.email||user?.email||"",photo:prev.photo||user?.photoURL||"",created:prev.created||Date.now(),username:prev.username||((user?.email||"").endsWith("@schule.marc5us.app")?user.email.split("@")[0]:""),gradeSystem:prev.gradeSystem||"noten"});toast("Los geht’s! 🎉");if(gridMode==="edit"){gridOverride=STD_GRID.map(r=>({...r}));tourAfterGrid=true;A.grid()}else setTimeout(startTour,650)}catch(e){fail(e)}},
  addsub:()=>open(()=>sheet(`<div class="hd"><h2>Neues Fach</h2><button class="x" data-a="close">✕</button></div><input id="fn" placeholder="Name, z. B. Chemie"><input id="fs" placeholder="Kürzel, z. B. Ch" maxlength="5"><input id="fc" type="color" value="#6366f1" style="height:48px;padding:3px"><input id="fm" placeholder="Mitnehmen (optional)"><button class="btn w" data-a="savesub">Fach speichern</button>`)),
  savesub:()=>{const n=$("#fn").value.trim(),s=$("#fs").value.trim();if(!n||!s)return toast("Name und Kürzel ausfüllen");
    set(P("subjects/sub_"+Date.now()),{name:n,short:s,color:$("#fc").value,materials:$("#fm").value.trim()}).then(()=>{close();toast("Fach gespeichert")}).catch(fail)},
  addg:()=>{const v=parseFloat($("#gv").value);if(!(v>=1&&v<=6))return toast("Note zwischen 1 und 6 eingeben");
    set(P(`subjects/${cur}/grades/g_${Date.now()}`),{name:$("#gn").value.trim()||"Note",category:$("#gt").value,value:v,weight:parseFloat($("#gw").value)||1,date:new Date().toISOString().slice(0,10)}).then(()=>toast("Note gespeichert")).catch(fail)},
  delg:id=>remove(P(`subjects/${cur}/grades/${id}`)).catch(fail),
  addh:()=>{const t=$("#ht").value.trim();if(!t)return;set(P(`subjects/${cur}/homeworkHistory/hw_${Date.now()}`),{task:t,dueDate:$("#hd").value||"",done:false}).then(()=>toast("Hausaufgabe gespeichert")).catch(fail)},
  delh:id=>remove(P(`subjects/${cur}/homeworkHistory/${id}`)).catch(fail),
  hw:(id,t)=>{const[s,h]=id.split("|");set(P(`subjects/${s}/homeworkHistory/${h}/done`),t.checked).catch(fail)},
  delsub:()=>{if(confirm("Fach mit allen Noten löschen?")){const id=cur;close();remove(P("subjects/"+id)).catch(fail)}},
  cell:k=>{const[d,h]=k.split("_"),c=cell(d,h)||{};open(()=>sheet(`<div class="hd"><h2>${DN[DK.indexOf(d)-1]}, ${h}. Stunde</h2><button class="x" data-a="close">✕</button></div><select id="cs"><option value="">– frei –</option>${subs().map(([id,s])=>`<option value="${id}" ${c.s===id?"selected":""}>${esc(s.name)}</option>`).join("")}</select><input id="cr" placeholder="Raum" value="${esc(c.r||"")}"><button class="btn w" data-a="savecell" data-id="${k}">Speichern</button>`))},
  savecell:k=>{const[d,h]=k.split("_"),s=$("#cs").value;(s?set(P(`timetable/${h}/${d}`),{s,r:$("#cr").value.trim()}):remove(P(`timetable/${h}/${d}`))).then(close).catch(fail)}
};
/* ---------- Bearbeiten ---------- */
let eG=null,eH=null,swReg=null,defer=null,pt="ios";
A.goalSave=()=>{const v=Number($("#goalSel").value);if(!(v>=1&&v<=3))return;update(ref(db,`users/${key}/profile`),{goal:v}).then(()=>{S.profile={...(S.profile||{}),goal:v};toast("Notenziel gespeichert ✅");render()}).catch(fail)};
A.gsSave=()=>{const v=$("#gsSel").value;if(!GSYS[v])return;update(ref(db,`users/${key}/profile`),{gradeSystem:v}).then(()=>{S.profile={...(S.profile||{}),gradeSystem:v};toast("Notensystem gespeichert ✅");render()}).catch(fail)};
A.saveedit=()=>{const n=$("#fe_n").value.trim(),k=$("#fe_s").value.trim();if(!n||!k)return toast("Name und Kürzel ausfüllen");
  update(P("subjects/"+cur),{name:n,short:k,color:$("#fe_c").value,materials:$("#fe_m").value.trim(),goal:$("#fe_g").value?Number($("#fe_g").value):null,inTotal:$("#fe_t").checked,wSa:Math.max(0,+$("#fe_wsa").value||0),wKl:Math.max(0,+$("#fe_wkl").value||0)}).then(()=>toast("Fach aktualisiert ✅")).catch(fail)};
A.tot=(id,t)=>set(P(`subjects/${id}/inTotal`),t.checked).then(()=>toast(t.checked?"Fach zählt zur Gesamtnote":"Fach zählt nicht zur Gesamtnote")).catch(fail);
A.eg=id=>{const g=D().subjects[cur].grades[id];eG=id;$("#gn").value=g.name||"";$("#gt").value=g.category||"kl";{const sy=gsys(),gvEl=$("#gv");gvEl.value=sy==="punkte"?(6-g.value)*3:sy==="buchst"?"ABCDEF".indexOf(letterOf(g.value))+1:g.value}$("#gw").value=g.weight||1;$("#gd").value=g.date||"";$("#gbtn").textContent="Änderung speichern";$("#gf").scrollIntoView({behavior:"smooth",block:"center"})};
A.addg=()=>{const v=gradeOut();if(!(v>=1&&v<=6))return toast("Note zwischen 1 und 6 eingeben");const ed=!!eG,id=eG||"g_"+Date.now();
  set(P(`subjects/${cur}/grades/${id}`),{name:$("#gn").value.trim()||"Note",category:$("#gt").value,value:v,weight:parseFloat($("#gw").value)||1,date:$("#gd").value||new Date().toLocaleDateString("sv")}).then(()=>toast(ed?"Note aktualisiert":"Note gespeichert")).catch(fail)};
A.eh=id=>{const h=D().subjects[cur].homeworkHistory[id];eH=id;$("#ht").value=h.task||"";$("#hd").value=/^\d{4}-/.test(h.dueDate||"")?h.dueDate:"";$("#hbtn").textContent="Änderung speichern";$("#ht").focus()};
A.addh=()=>{const t=$("#ht").value.trim();if(!t)return;const ed=!!eH,id=eH||"hw_"+Date.now(),old=ed?D().subjects[cur].homeworkHistory[id]:{};
  set(P(`subjects/${cur}/homeworkHistory/${id}`),{task:t,dueDate:$("#hd").value||"",done:!!old.done}).then(()=>toast(ed?"Hausaufgabe aktualisiert":"Hausaufgabe gespeichert")).catch(fail)};

/* ---------- Abmelden mit Rückfrage ---------- */
A.logout=()=>open(()=>sheet(`<div style="text-align:center"><div style="font-size:2.8rem">🚪</div><h2 style="margin:6px 0">Möchtest du dich wirklich abmelden?</h2><p class="sub" style="margin-bottom:18px;line-height:1.5">Deine Daten bleiben gespeichert. Du kannst dich jederzeit wieder anmelden.</p><div class="row"><button class="btn" style="background:var(--glass-2);box-shadow:none" data-a="close">Abbrechen</button><button class="btn d" data-a="dologout">Ja, abmelden</button></div></div>`));
A.dologout=()=>{if(mode==="legacy"){localStorage.removeItem(LS);if(off)off();showLogin()}else signOut(auth)};

/* ---------- Push-Erinnerungen (lokal) ---------- */
const PK="marc5us_push",PDEF={on:false,lead:1,time:"17:00",mat:true,tests:true,testDays:[14,7,3,1],bad:true,badMin:4,badChance:50,motiv:false,motivTime:"08:00",qOn:false,qFrom:"21:00",qTo:"07:00",wd:[0,1,2,3,4,5,6]},pset=()=>({...PDEF,...JSON.parse(localStorage.getItem(PK)||"{}"),...(S.pushSettings||{})});
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").then(r=>swReg=r).catch(()=>{});
addEventListener("beforeinstallprompt",e=>{e.preventDefault();defer=e});
async function notify(t,b){
  if(!("Notification" in window)||Notification.permission!=="granted"){toast(t+" – "+b);return}
  try{if(swReg){await swReg.showNotification(t,{body:b,icon:"icon-192.png",badge:"icon-192.png"});return}new Notification(t,{body:b,icon:"icon-192.png"})}
  catch(e){try{new Notification(t,{body:b})}catch{toast(t+" – "+b)}}}
function compose(s){const out=[],t0=new Date(new Date().toLocaleDateString("sv")),hw=[];
  subs().forEach(([,x])=>L(x.homeworkHistory).forEach(([,h])=>{if(h.done||!/^\d{4}-/.test(h.dueDate||""))return;const d=Math.round((new Date(h.dueDate)-t0)/864e5);
    if(d<=s.lead)hw.push(`${x.short}: ${h.task}${d<0?" (überfällig)":d===0?" (heute)":d===1?" (morgen)":""}`)}));
  if(hw.length)out.push("Hausaufgaben: "+hw.slice(0,5).join(" · "));
  if(s.mat){const tm=DK[(new Date().getDay()+1)%7],m=[];
    if(tm)for(const rr of dayRows(tm)){const x=rr.sub;if(x&&x.materials&&!m.includes(x.short+": "+x.materials))m.push(x.short+": "+x.materials)}
    if(m.length)out.push("Morgen mitnehmen: "+m.join(" · "))}
  return out}
function due(){if(mode==="auth"||localStorage.getItem("marc5us_fcm"))return;const s=pset();if(!("Notification" in window)||Notification.permission!=="granted"||!key||quietNow(s)||!(s.wd||[0,1,2,3,4,5,6]).includes(new Date().getDay()))return;
  const td=new Date().toLocaleDateString("sv"),now=new Date().toTimeString().slice(0,5);
  const dk=["sun","mon","tue","wed","thu","fri","sat"][new Date().getDay()],dc=(s.days||{})[dk]||{},dOn=dc.on??s.on,dT=dc.time||s.time;
  if(dOn&&now>=dT&&localStorage.getItem(PK+"_d")!==key+td){localStorage.setItem(PK+"_d",key+td);const p=compose(s);if(p.length)notify("marc5us Schule 📚",p.join("\n"))}
  if(s.tests)upTests().forEach(t=>{const days=t.days;if(!(days===0||s.testDays.includes(days)))return;const k=PK+"_t_"+t.id+"_"+days;if(localStorage.getItem(k))return;localStorage.setItem(k,"1");const sub=D().subjects[t.subject];notify("📝 Klassenarbeit "+cdTxt(days),sub.name+(t.topic?": "+t.topic:"")+" – "+tip(sub))});
  if(s.bad)subs().forEach(([,x])=>L(x.grades).forEach(([gid,g])=>{if(g.value<s.badMin)return;const age=(Date.now()-new Date(g.date||0).getTime())/864e5;if(!(age<=3))return;const k=PK+"_g_"+gid;if(localStorage.getItem(k))return;localStorage.setItem(k,"1");if(Math.random()*100>=s.badChance)return;notify("Lern kurz für "+x.name,BADM[Math.floor(Math.random()*BADM.length)].replace("{fach}",x.name))}));
  if(s.motiv&&now>=s.motivTime&&localStorage.getItem(PK+"_m")!==key+td){localStorage.setItem(PK+"_m",key+td);notify("marc5us 💪",MOT[Math.floor(Math.random()*MOT.length)])}
}
setInterval(due,30000);document.addEventListener("visibilitychange",due);
function pushS(){const s=pset(),pm="Notification" in window?Notification.permission:"none",
  st={granted:"✅ Erlaubt",denied:"⛔ Blockiert (in den Browser- oder Geräteeinstellungen freigeben)",default:"⏳ Noch nicht erlaubt",none:"❌ Wird von diesem Browser nicht unterstützt"}[pm];
  const ch=(id,on,t,sub="")=>`<label class="li" style="cursor:pointer"><input type="checkbox" id="${id}" ${on?"checked":""}><span><b>${t}</b>${sub?`<br><small class="sub">${sub}</small>`:""}</span></label>`;
  const sel=(id,opts,v)=>`<select id="${id}">${opts.map(([x,t])=>`<option value="${x}" ${v==x?"selected":""}>${t}</option>`).join("")}</select>`;
  const sec=(t,b)=>`<div class="c" style="margin:10px 0;padding:14px"><h3 style="margin:0 0 8px">${t}</h3>${b}</div>`;
  sheet(`<div class="hd"><div><h2>🔔 Erinnerungen</h2><div class="sub">Berechtigung: ${st}</div></div><button class="x" data-a="close">✕</button></div>
  ${sec("📚 Tagesübersicht",ch("pn",s.on,"Tägliche Übersicht","Eine Nachricht pro Tag zur gewählten Uhrzeit")+`<div style="margin:8px 0"><small class="sub">Hausaufgaben erinnern, wenn fällig in …</small>${sel("pl",[[0,"Am selben Tag"],[1,"Spätestens 1 Tag vorher"],[2,"Spätestens 2 Tage vorher"],[3,"Spätestens 3 Tage vorher"],[7,"Spätestens 1 Woche vorher"]],s.lead)}</div><small class="sub">Uhrzeit</small> <input id="pt" type="time" value="${s.time}">`+ch("pm",s.mat,"Abends: was ich morgen mitnehmen muss"))}
  ${sec("🗓 Tagesübersicht pro Wochentag",["Mo","Di","Mi","Do","Fr","Sa","So"].map((n,i)=>{const k=["mon","tue","wed","thu","fri","sat","sun"][i],d=(s.days||{})[k]||{};return `<div class="li" style="cursor:default"><span style="min-width:36px"><b>${n}</b></span><label style="display:flex;gap:6px;align-items:center;margin-left:auto"><input type="checkbox" id="pdo_${k}" ${(d.on??s.on)?"checked":""} style="width:auto"><input type="time" id="pdt_${k}" value="${d.time||s.time}" style="width:auto"></label></div>`}).join("")+'<small class="sub">Gilt für die Tagesübersicht. Ohne Eintrag gelten die Werte oben.</small>')}
  ${sec("📝 Klassenarbeiten",ch("ptst",s.tests,"Lernerinnerungen vor Arbeiten")+`<div class="row" style="margin-top:8px;gap:8px;flex-wrap:wrap">${[14,7,3,1].map(d=>`<label class="chip" style="--c:var(--pr)"><input type="checkbox" id="ptd${d}" ${s.testDays.includes(d)?"checked":""}> ${d} Tage vorher</label>`).join("")}</div><small class="sub">Am Tag der Arbeit kommt immer eine Erinnerung.</small>`)}
  ${sec("📉 Schlechte Noten",ch("pbad",s.bad,"Lernerinnerung nach schlechter Note","Zufällig, für Noten der letzten 3 Tage")+`<div style="margin:8px 0"><small class="sub">Ab welcher Note</small> ${sel("pbm",[[4,"ab 4,0"],[4.5,"ab 4,5"],[5,"ab 5,0"]],s.badMin)}</div><div><small class="sub">Wie oft</small> ${sel("pbc",[[100,"Immer"],[50,"Etwa jede zweite Note"],[20,"Selten"]],s.badChance)}</div>`)}
  ${sec("💪 Motivation",ch("pmot",s.motiv,"Tägliche Motivation von marc5us")+`<div style="margin-top:8px"><small class="sub">Uhrzeit</small> <input id="pmt" type="time" value="${s.motivTime}"></div>`)}
  ${sec("🌙 Ruhezeit",ch("pq",s.qOn,"Keine Nachrichten in dieser Zeit")+`<div class="row" style="margin-top:8px"><input id="pqf" type="time" value="${s.qFrom}"><input id="pqt" type="time" value="${s.qTo}"></div>`)}
  <div class="row" style="margin-top:14px"><button class="btn" data-a="psave">Speichern</button><button class="btn" style="background:var(--glass-2);box-shadow:none" data-a="ptest">Test-Push senden</button></div>
  `)}
A.push=()=>open(pushS);
A.psave=async()=>{const v=i=>$("#"+i);
  localStorage.setItem(PK,JSON.stringify({on:v("pn").checked,lead:+v("pl").value,time:v("pt").value||"17:00",mat:v("pm").checked,tests:v("ptst").checked,testDays:[14,7,3,1].filter(d=>v("ptd"+d).checked),bad:v("pbad").checked,badMin:+v("pbm").value,badChance:+v("pbc").value,motiv:v("pmot").checked,motivTime:v("pmt").value||"08:00",qOn:v("pq").checked,qFrom:v("pqf").value||"21:00",qTo:v("pqt").value||"07:00",days:Object.fromEntries(["mon","tue","wed","thu","fri","sat","sun"].map(k=>[k,{on:v("pdo_"+k).checked,time:v("pdt_"+k).value||"17:00"}])),wd:[...document.querySelectorAll(".wdp:checked")].map(x=>+x.value)}));
  if("Notification" in window&&Notification.permission==="default"&&(v("pn").checked||v("ptst").checked||v("pbad").checked||v("pmot").checked))await Notification.requestPermission();
  syncPush();pushS();toast(Notification.permission==="granted"?"Gespeichert ✅":"Gespeichert – erlaube noch Benachrichtigungen")};
A.ptest=async()=>{if(!("Notification" in window))return toast("Dieser Browser unterstützt keine Benachrichtigungen");
  if(Notification.permission==="default")await Notification.requestPermission();
  if(Notification.permission!=="granted"){pushS();return toast("Benachrichtigungen sind blockiert – bitte in den Einstellungen erlauben")}
  if(mode!=="auth")return toast("Der Test funktioniert nur mit einem angemeldeten Konto");
  await registerPush();
  if(!localStorage.getItem("marc5us_fcm"))return toast("Dieses Gerät ist noch nicht angemeldet. Bitte Speichern drücken und erneut versuchen.");
  await set(ref(db,`users/${key}/pushRequests/t_${Date.now()}`),{ts:Date.now()});
  toast("Test gesendet – kommt in etwa einer Minute auf allen angemeldeten Geräten");
};

/* ---------- App installieren ---------- */
const stp=(n,t,d)=>`<div class="step"><i>${n}</i><div><b>${t}</b><p>${d}</p></div></div>`;
const isIos=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
function pwaS(){const ios=pt==="ios";
  sheet(`<div class="hd"><div><h2>📱 Als App installieren</h2><div class="sub">Vollbild, eigenes Symbol, schneller Start</div></div><button class="x" data-a="close">✕</button></div>
  <div class="tabs" style="margin-bottom:14px"><button class="${ios?"on":""}" data-a="pt" data-id="ios">iPhone / iPad</button><button class="${ios?"":"on"}" data-a="pt" data-id="and">Android</button></div>
  ${ios?stp(1,"Safari öffnen","Öffne diese Seite in <b>Safari</b> und warte, bis sie komplett geladen ist. Seit iOS 16.4 geht es auch in Chrome oder Edge (dort im Menü „Teilen“), am zuverlässigsten ist aber Safari. In einem privaten Tab klappt es nicht.")
  +stp(2,"Teilen-Symbol antippen","Das Symbol ist ein Quadrat mit Pfeil nach oben. Auf dem iPhone sitzt es unten in der Mitte, auf dem iPad oben rechts neben der Adresszeile. Siehst du die Leiste nicht, tippe kurz ganz unten auf den Bildschirmrand oder wische leicht nach unten.")
  +stp(3,"„Zum Home-Bildschirm“ wählen","Wische im Menü nach oben, bis „Zum Home-Bildschirm“ (Quadrat mit Plus) erscheint. Fehlt der Eintrag: ganz unten „Aktionen bearbeiten“ tippen und bei „Zum Home-Bildschirm“ auf das grüne Plus.")
  +stp(4,"Namen wählen und hinzufügen","Gib einen kurzen Namen ein, z. B. „Schule“, und tippe oben rechts auf „Hinzufügen“. Lass „Als Web-App öffnen“ eingeschaltet, falls der Schalter angezeigt wird.")
  +stp(5,"Immer über das neue Symbol starten","Öffne die App ab jetzt vom Home-Bildschirm, nicht mehr über Safari. Nur so läuft sie im Vollbild ohne Adresszeile, und nur so funktionieren Benachrichtigungen.")
  +stp(6,"Einmal neu anmelden","Safari und die installierte App teilen keine Anmeldung. Melde dich in der App einmal an, danach bleibst du angemeldet. Hängt der Google-Login, nimm Benutzername und Passwort.")
  +stp(7,"Benachrichtigungen aktivieren","Voraussetzung: iOS 16.4 oder neuer. Öffne in der App Profil → Push-Erinnerungen → „Speichern“ und erlaube die Mitteilungen. Kommt nichts an: Einstellungen → Mitteilungen → Schule → Mitteilungen erlauben, und prüfe, ob ein Fokus-Modus aktiv ist.")
  +`<div class="warn"><b>Probleme?</b><br>• „Zum Home-Bildschirm“ fehlt: iOS aktualisieren, Safari statt anderer Browser nutzen, privaten Modus beenden.<br>• Weißer Bildschirm: App löschen (Symbol gedrückt halten → App entfernen) und neu hinzufügen.<br>• Aktualisieren: App nach oben wegwischen und neu öffnen.<br>• Entfernen: Symbol gedrückt halten → App entfernen.</div>`
  :(defer?`<button class="btn w" data-a="doinst" style="margin-bottom:12px">⬇️ Jetzt installieren</button>`:"")
  +stp(1,"Chrome öffnen","Nutze <b>Google Chrome</b> in aktueller Version (im Play Store aktualisieren) und öffne diese Seite normal, nicht im Inkognito-Modus. Warte, bis die Seite geladen ist.")
  +stp(2,"Menü öffnen","Tippe oben rechts auf die drei Punkte ⋮. Chrome zeigt manchmal auch von selbst unten ein Banner „App installieren“, das du direkt antippen kannst.")
  +stp(3,"„App installieren“ wählen","Tippe auf „App installieren“ oder „Zum Startbildschirm hinzufügen“ und bestätige mit „Installieren“. Bei „Hinzufügen“ darfst du das Symbol automatisch platzieren lassen.")
  +stp(4,"App starten","Du findest das Symbol auf dem Startbildschirm und in der App-Übersicht. Beim Öffnen läuft die Schule-App im Vollbild wie eine normale App.")
  +stp(5,"Benachrichtigungen erlauben","Öffne Profil → Push-Erinnerungen → „Speichern“ und bestätige die Abfrage (ab Android 13 fragt das System extra). Danach „Test-Push senden“ ausprobieren.")
  +stp(6,"Zuverlässig erinnern lassen","Einstellungen → Apps → Schule → Akku → „Nicht optimieren“ bzw. „Uneingeschränkt“. Sonst legt Android die App schlafen und Erinnerungen kommen verspätet. Prüfe auch „Nicht stören“.")
  +`<div class="warn"><b>Andere Browser:</b><br>• Samsung Internet: Menü ≡ → „Zur Startseite hinzufügen“ → „Startbildschirm“.<br>• Firefox: Menü ⋮ → „Installieren“.<br><b>Probleme?</b><br>• Eintrag fehlt: Seite einmal neu laden, Chrome aktualisieren, nicht im Inkognito-Modus, Seite muss über https laufen.<br>• Aktualisieren: App schließen und neu öffnen.<br>• Entfernen: Symbol gedrückt halten → Deinstallieren.<br><b>Probleme?</b> Kontaktiere den Admin oder nutze Profil → Hilfe → „Problem oder Wunsch melden“.</div>`}`)}
A.pwa=()=>{pt=isIos?"ios":"and";open(pwaS)};
A.pt=id=>{pt=id;pwaS()};
A.doinst=async()=>{if(!defer)return;defer.prompt();await defer.userChoice;defer=null;pwaS()};

/* ---------- Tipps & Analyse ---------- */
const ST=[
[/mathe/i,["Rechne täglich 10–15 Minuten statt kurz vor der Prüfung drei Stunden: Mathe ist Training wie Sport.","Lies jede Aufgabe zweimal, markiere „gegeben“ und „gesucht“ und mach immer eine Skizze. Viele Fehler sind Lesefehler.","Lerne Lösungswege statt Ergebnisse: Schreib zu jeder Aufgabenart eine Musterlösung mit Begründung in ein Merkheft.","Führe ein Fehlerheft mit Aufgabe, deinem Fehler und der richtigen Lösung. Vor der Schulaufgabe arbeitest du nur noch dieses Heft durch."]],
[/deutsch/i,["Lies regelmäßig 15 Minuten, das trainiert Rechtschreibung, Wortschatz und Ausdruck nebenbei.","Schreibe für Aufsätze erst eine Stichpunkt-Gliederung (Einleitung, Hauptteil, Schluss), dann den Text. Das spart Zeit und verhindert Abschweifen.","Lerne Stilmittel mit je einem eigenen Beispielsatz, nicht nur die Definition.","Lass dir von jemandem einen Text diktieren und korrigiere ihn: So findest du deine typischen Fehler (das/dass, Komma, Groß- und Kleinschreibung)."]],
[/engl|franz|latein|span|griech|sprach/i,["Vokabeln in kleinen Portionen: täglich 10 neue Wörter, am nächsten Tag kurz abfragen, nach einer Woche nochmal. Karteikarten oder eine App mit Wiederholungsfunktion nutzen.","Lerne Wörter immer im Satz oder mit Beispiel, nie einzeln. So sitzt auch die Grammatik.","Sprich laut: Lies Texte vor, beschreibe deinen Tag in der Fremdsprache, nutze Filme und Musik mit Untertiteln.","Mach eine Grammatik-Übersicht auf einer Seite (Formen, Ausnahmen, Beispiele) und gehe sie vor jeder Schulaufgabe durch."]],
[/phys|chem|bio/i,["Verstehe zuerst das Prinzip, dann die Formel. Male Skizzen und Kreisläufe, statt nur Text zu lesen.","Schreibe alle Formeln mit Einheiten und einem Beispielwert auf eine Formelkarte und übe das Umstellen.","Bei Biologie und Chemie helfen Eselsbrücken, Lernplakate und das Erklären an einer Person, die das Thema nicht kennt.","Rechne Aufgaben immer mit Einheiten durch. Viele Punkte gehen durch fehlende oder falsche Einheiten verloren."]],
[/gesch|geo|sozial|wirtschaft|^wr$/i,["Baue Zeitstrahlen und Mindmaps, damit du Zusammenhänge statt Einzeldaten lernst.","Lerne W-Fragen zu jedem Thema: Was, Wer, Wann, Warum, Folgen. So bist du auf Transferfragen vorbereitet.","Fasse jede Stunde in drei Sätzen zusammen. Vor der Prüfung hast du dann schon deine Zusammenfassung.","Übe, Quellen und Grafiken zu beschreiben, einzuordnen und zu bewerten. Das wird fast immer abgefragt."]],
[/inform|wirtschaftsinf/i,["Programmieren und Tabellen lernst du nur durchs Tun: täglich kleine Aufgaben selbst lösen statt nur Lösungen lesen.","Wenn ein Fehler auftritt, lies die Fehlermeldung genau und suche gezielt. Das ist die wichtigste Fähigkeit.","Schreibe Befehle, Funktionen und Tastenkürzel auf einen Spickzettel zum Lernen, nicht zum Mogeln."]],
[/musik|kunst/i,["Übe regelmäßig kurz statt selten lang: Musiktheorie und Techniken brauchen Wiederholung.","Sammle Fachbegriffe mit Beispielen, Hörbeispielen oder Bildern.","Praktische Noten verbessern sich durch Mitarbeit und fertiggestellte Arbeiten: gib Projekte pünktlich ab."]],
[/sport/i,["Komm vorbereitet und mit passender Kleidung, das zählt oft schon für die Mitarbeit.","Trainiere deine schwächste Disziplin kurz, aber regelmäßig.","Lerne die Regeln und Theoriethemen wie ein normales Fach, dort holst du leicht Punkte."]],
[/relig|ethik/i,["Hier zählt die Mitarbeit: Bring eigene Gedanken und Beispiele in die Diskussion ein.","Begründe deine Meinung immer mit mindestens einem Argument und einem Beispiel.","Lerne Begriffe, Texte und Personen kompakt auf Karteikarten."]]];
const GEN=["Plane feste Lernzeiten für dieses Fach in der Woche und halte sie wie einen Termin ein.","Frage deine Lehrkraft nach den genauen Prüfungsthemen und nach Beispielaufgaben.","Fasse jede Stunde in drei Sätzen zusammen und wiederhole sie nach einem Tag."];
const TIPS=[
["🧠","Richtig lernen: Methoden, die wirklich wirken",["<b>Aktives Abrufen:</b> Buch zu, Zettel raus, aufschreiben, was du noch weißt, und erst dann nachschauen. Das Nachschauen der Lücken ist der eigentliche Lernmoment und bringt mehr als dreimal Lesen.","<b>Verteiltes Lernen:</b> Lieber fünf Tage je 25 Minuten als einmal zwei Stunden am Vorabend. Wiederhole nach 1, 3, 7 und 14 Tagen, dann wandert der Stoff ins Langzeitgedächtnis.","<b>Pomodoro:</b> 25 Minuten konzentriert, 5 Minuten Pause, nach vier Runden 20 Minuten Pause. Lege das Handy in einen anderen Raum, schon ein sichtbares Handy senkt die Konzentration.","<b>Feynman-Methode:</b> Erkläre das Thema laut in einfachen Worten, als würdest du es einem Zehnjährigen beibringen. Wo du stockst, ist deine Lücke.","<b>Karteikarten mit Leitner-System:</b> Richtig beantwortete Karten wandern ein Fach weiter und kommen seltener, falsche gehen zurück ins erste Fach. Apps wie Anki machen das automatisch.","<b>Alte Schulaufgaben und Übungsaufgaben:</b> Löse sie unter Prüfungsbedingungen (Zeit stoppen, keine Hilfsmittel) und korrigiere danach mit einem Stift in anderer Farbe.","<b>Abwechslung:</b> Wechsle bei langen Lernphasen zwischen zwei Fächern. Das Gehirn merkt sich verschiedene Aufgabentypen besser, wenn sie gemischt geübt werden."]],
["📝","Vor der Schulaufgabe: der Plan für die letzten 14 Tage",["<b>14 bis 10 Tage vorher:</b> Themenliste besorgen (Lehrkraft, Heft, Buch), jedes Thema mit Ampelfarbe bewerten (sicher, unsicher, gar nicht) und die roten Themen zuerst angehen.","<b>9 bis 5 Tage vorher:</b> Pro Tag ein bis zwei rote Themen: Stoff erarbeiten, Zusammenfassung schreiben, direkt 3–5 Übungsaufgaben dazu lösen.","<b>4 bis 2 Tage vorher:</b> Komplette Probe-Schulaufgabe mit Zeitlimit, danach genau auswerten und Fehlerarten notieren. Gelbe Themen nacharbeiten.","<b>Am Tag davor:</b> Nur wiederholen, nichts Neues anfangen. Packe die Tasche (Taschenrechner, Stifte, Geodreieck, Ausweis), esse vernünftig und gehe früh schlafen. Schlaf festigt das Gelernte.","<b>Am Prüfungstag:</b> Überfliege nur deine Merkzettel. Lies in der Prüfung alle Aufgaben zuerst durch, beginne mit der leichtesten und plane am Ende 5 Minuten zur Kontrolle ein.","<b>Danach:</b> Schau dir die korrigierte Arbeit genau an. Jeder verstandene Fehler ist Punktgewinn für die nächste Arbeit. Frage bei Unklarheiten nach."]],
["🙋","Mündliche Note und Mitarbeit verbessern",["Melde dich <b>früh in der Stunde</b>, auch mit kleinen Beiträgen. Mehrere kurze, richtige Beiträge zählen oft mehr als ein langer.","Bereite dich auf die Stunde kurz vor: Überfliege das letzte Thema, damit du schnell einsteigen kannst.","Wenn du dir unsicher bist, stelle eine kluge Frage oder fasse zusammen, was du verstanden hast. Auch das ist Mitarbeit.","Halte Hausaufgaben, Material und Referate zuverlässig ein, das fließt in vielen Fächern in die Note ein.","Bei Ex und Abfragen: Lerne tagesaktuell mit, dann brauchst du keine Extra-Zeit. Wiederhole die letzten zwei Stunden immer abends kurz.","Frage freundlich nach Feedback: „Woran kann ich meine mündliche Note verbessern?“ zeigt Interesse und gibt dir konkrete Ziele."]],
["⏰","Hausaufgaben, Zeitmanagement und Aufschieben",["<b>Feste Zeit:</b> Mache Hausaufgaben immer zur gleichen Uhrzeit und am gleichen Ort. Routine spart Willenskraft.","<b>Eat the frog:</b> Beginne mit dem schwersten oder unangenehmsten Fach, solange du frisch bist.","<b>Zwei-Minuten-Regel:</b> Fang einfach an, nur zwei Minuten. Der Start ist die größte Hürde, danach läuft es meist von allein.","<b>Wochenplanung:</b> Trage Prüfungen und Abgaben ein und plane rückwärts: Was muss bis wann fertig sein? Nutze dafür die Hausaufgaben-Fristen in dieser App.","<b>Handy-Regel:</b> Benachrichtigungen aus, Handy außer Sichtweite. Belohne dich nach der Lernzeit mit etwas, worauf du dich freust.","<b>Größe Aufgaben zerlegen:</b> Aus „Referat“ werden „Thema wählen“, „Quellen suchen“, „Gliederung“, „Folien“, „üben“. Jeder Schritt bekommt ein Datum.","<b>Pufferzeit:</b> Plane nie bis zur letzten Minute. Wenn etwas dazwischenkommt, hast du Luft."]],
["😴","Schlaf, Pausen, Ernährung und Stress",["Teenager brauchen etwa 8–10 Stunden Schlaf. Im Schlaf sortiert das Gehirn das Gelernte, Nachtlernen bringt deshalb oft weniger als frühes Schlafengehen.","Bewege dich täglich mindestens 30 Minuten. Bewegung verbessert Konzentration und Stimmung und baut Stress ab.","Trinke über den Tag verteilt genug Wasser und iss regelmäßig. Ein leerer Magen und zu viel Zucker machen müde und unkonzentriert.","Mache in Pausen etwas ohne Bildschirm: Spaziergang, Dehnen, Musik, frische Luft. Social Media ist keine Erholung für das Gehirn.","Bei Stress hilft die 4-6-Atmung: 4 Sekunden einatmen, 6 Sekunden ausatmen, fünfmal wiederholen. Das beruhigt das Nervensystem.","Plane bewusst freie Zeit mit Freunden und Hobbys ein. Erholung gehört zum Lernen dazu, sie ist keine Zeitverschwendung."]],
["🎯","Prüfungsangst und Blackout in den Griff bekommen",["Aufregung ist normal und kann sogar leistungssteigernd sein. Sage dir: „Mein Körper macht sich bereit.“","Übe unter echten Bedingungen: Zeit stoppen, Handy weg, am Tisch sitzen. Vertraute Situationen machen ruhiger.","Bei einem Blackout: Atme dreimal tief durch, gehe zu einer anderen Aufgabe und komm später zurück. Meist fällt es dir dann wieder ein.","Schreibe vor Beginn auf die Rückseite, was du fürchtest zu vergessen (Formeln, Jahreszahlen), solange es erlaubt ist. Das entlastet den Kopf.","Beginne mit Aufgaben, die du sicher kannst. Erste Erfolgserlebnisse geben Ruhe und Schwung.","Wenn die Angst sehr stark oder dauerhaft ist, sprich mit Eltern, Vertrauenslehrkraft oder Schulpsychologie. Das ist ein Zeichen von Stärke."]],
["🤝","Hilfe holen: Lehrkraft, Lerngruppe, Nachhilfe",["Gehe früh zur Lehrkraft, nicht erst nach der schlechten Note. Frage konkret: „Ich habe Aufgabe 3 so versucht, wo liegt mein Denkfehler?“","Gründe eine Lerngruppe mit 2–4 Leuten. Erklärt euch gegenseitig Themen, denn Erklären ist die beste Wiederholung.","Nutze Schulangebote wie Förderunterricht, Hausaufgabenbetreuung und Schülernachhilfe, oft kostenlos.","Gute Videos und Erklärseiten ergänzen den Unterricht, ersetzen aber nicht das eigene Üben. Schaue nie länger als du anschließend selbst rechnest oder schreibst.","Wenn du in einem Fach mehrere Themen nicht verstehst, hilft eine Lücken-Liste: Wo hat es angefangen? Meist fehlt ein Grundthema aus früheren Jahren."]],
["📈","So berechnet sich dein Notenschnitt in dieser App",["Pro Fach zählen <b>große Nachweise</b> (Schulaufgaben) und <b>kleine Nachweise</b> (Ex, mündlich) getrennt. Beide Durchschnitte werden jeweils nach ihrem Gewicht berechnet und dann gleichwertig zusammengefasst.","Die <b>Gesamtnote</b> ist der Durchschnitt aller Fächer, bei denen das Häkchen „Gesamtnote“ gesetzt ist. Fächer wie Wahlfächer kannst du so ausnehmen.","Mit dem <b>Gewicht</b> bei einer Note kannst du zum Beispiel eine doppelt zählende Prüfung mit 2 eintragen.","Die Rechnung hier ist eine <b>Orientierung</b>. Die Gewichtung der Noten in deiner Schule kann abweichen, die offizielle Zeugnisnote legt die Lehrkraft fest.","Benutze den Notenrechner oben, um zu sehen, welche Note du in der nächsten Schulaufgabe für dein Wunschziel brauchst."]]];
function calc(){const s=D().subjects?.[$("#rs").value],T=parseFloat($("#rt").value),o=$("#rr"),cat=$("#rk")?$("#rk").value:"sa",lbl=cat==="sa"?"GLNW (Schulaufgabe)":"KLNW (kleiner Nachweis)";
  if(!s||!(T>=1&&T<=6)){o.textContent="Wähle ein Fach und eine Wunschnote zwischen 1 und 6.";return}
  const sa=[0,0],kl=[0,0];L(s.grades).forEach(([,g])=>{const w=g.weight||1,k=g.category==="sa"?sa:kl;k[0]+=g.value*w;k[1]+=w});
  const G=cat==="sa"?sa:kl,O=cat==="sa"?kl:sa,Ov=O[1]?O[0]/O[1]:null,need=Ov!==null?2*T-Ov:T,x=(need*(G[1]+1)-G[0]);
  o.innerHTML=x<1?"Mit der nächsten Schulaufgabe ist dieses Ziel rechnerisch nicht mehr erreichbar, selbst eine 1 reicht nicht. Setze dir ein etwas höheres Ziel.":x>6?"Dein Ziel ist schon sicher. Selbst eine 6 in der nächsten Schulaufgabe würde den Schnitt nicht darunter ziehen.":`Du brauchst in der nächsten ${lbl} (Gewicht 1) mindestens eine <b>${x.toFixed(2).replace(".",",")}</b>, um auf <b>${T.toFixed(2).replace(".",",")}</b> zu kommen.`}
document.addEventListener("input",e=>{if(e.target.closest&&e.target.closest("#rc"))calc()});
function tipsV(){
  const R=subs().map(([id,s])=>({id,s,a:avg(s)})).filter(x=>x.a!=null).sort((a,b)=>b.a-a.a),tot=total(),all=[];
  subs().forEach(([,s])=>L(s.grades).forEach(([,g])=>all.push(g)));all.sort((a,b)=>(a.date||"").localeCompare(b.date||""));
  const m=a=>a.length?a.reduce((x,g)=>x+g.value,0)/a.length:null,f=v=>v==null?"–":v.toFixed(2).replace(".",","),sa=m(all.filter(g=>g.category==="sa")),kl=m(all.filter(g=>g.category!=="sa"));
  let trend="Trage mehr Noten ein, dann siehst du hier deinen Trend.";
  if(all.length>=4){const h=Math.floor(all.length/2),d=m(all.slice(h))-m(all.slice(0,h));trend=d<-.15?`🚀 Aufwärtstrend: Deine neueren Noten sind im Schnitt ${f(-d)} besser als die älteren. Bleib bei deinen Methoden!`:d>.15?`📉 Abwärtstrend: Deine neueren Noten sind im Schnitt ${f(d)} schlechter. Jetzt gegensteuern: Fehler analysieren und Lernzeiten festlegen.`:"➡️ Stabile Leistung: Dein Niveau bleibt gleich. Mit gezielter Arbeit an den schwächsten Fächern holst du am meisten heraus."}
  let diff="";if(sa!=null&&kl!=null){const d=sa-kl;diff=d>.5?`Deine Schulaufgaben (${f(sa)}) sind schwächer als deine kleinen Nachweise (${f(kl)}). Übe unter Zeitdruck, mach Probe-Schulaufgaben und lerne früher an.`:d<-.5?`Deine Schulaufgaben (${f(sa)}) sind besser als deine kleinen Nachweise (${f(kl)}). Mehr Mitarbeit und kontinuierliches Lernen heben die mündliche Note schnell an.`:`Schulaufgaben (${f(sa)}) und kleine Nachweise (${f(kl)}) sind ausgeglichen.`}
  const tIds=upTests().map(t=>t.subject),focus=[...new Set(tIds)].map(id=>({s:D().subjects[id],a:avg(D().subjects[id])})).concat(R.filter(x=>x.a>=3&&!tIds.includes(x.id))).slice(0,4),best=R[R.length-1],names=R.slice(0,Math.min(4,R.length)).map(x=>x.s.name);
  const plan=names.length?["Mo","Di","Mi","Do","Fr"].map((d,i)=>`<div class="les" style="--c:var(--pr)"><i>${d}</i><b>${esc(names[i%names.length])} · 25 Min</b><span>+ ${esc(names[(i+1)%names.length])} 15 Min Wdh.${i==4?" · 10 Min Rückblick":""}</span></div>`).join(""):'<div class="sub">Trage Noten ein, dann erstelle ich dir einen Wochenplan.</div>';
  const fo=focus.map(x=>`<details><summary><span>${esc(x.s.name)} ${pill(x.a)}</span></summary><div style="padding:0 16px 8px">${(ST.find(([r])=>r.test(x.s.name))?.[1]||GEN).map(t=>`<div class="tip"><span>${t}</span></div>`).join("")}</div></details>`).join("");
  setTimeout(aiTipsLoad,0);
  return `<div class="hd"><div><h2>Tipps & Analyse</h2><div class="sub">Persönlich aus deinen Noten berechnet</div></div></div><div class="g tipsg">
  <div class="c" id="aiTips"><h3>✨ KI-Tipps für dich</h3><div class="sub">Lade …</div></div>
  <div class="c"><h3>📝 Nächste Arbeit</h3>${upTests().length?upTests().slice(0,3).map(t=>`<div class="tip"><span>${esc(D().subjects[t.subject].name)}${t.topic?" – "+esc(t.topic):""} · ${cdTxt(t.days)}. Konzentriere dich jetzt auf dieses Fach.</span></div><button class="btn" style="margin:4px 0 10px;padding:9px 14px;font-size:.85rem" data-a="testEx" data-id="${t.id}">📝 Übungsblatt zu dieser Arbeit</button>`).join(""):'<div class="sub">Keine Arbeit eingetragen. Trag sie in der Übersicht ein, dann passen sich die Tipps an.</div>'}</div>
  <div class="c"><h3>🏆 Dein Überblick</h3><div class="li"><span>Gesamtnote</span>${pill(tot)}</div><div class="li"><span>Schulaufgaben</span><b>${f(sa)}</b></div><div class="li"><span>Kleine Nachweise</span><b>${f(kl)}</b></div><div class="li"><span>Anzahl Noten</span><b>${all.length}</b></div>${best?`<div class="li"><span>Stärkstes Fach</span><b>${esc(best.s.name)}</b></div><div class="li"><span>Größter Hebel</span><b>${esc(R[0].s.name)}</b></div>`:""}</div>
  <div class="c"><h3>📈 Schnitt je Fach</h3>${subs().map(([id,s])=>{const a=avg(s);if(a==null)return"";const w=Math.max(0,Math.min(100,(6-a)/5*100));return `<div class="li" data-a="sub" data-id="${id}" style="display:block"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><span>${esc(s.name)}</span>${pill(a)}</div><div style="height:8px;border-radius:6px;background:var(--glass-2);overflow:hidden;margin-top:8px;box-shadow:0 0 0 1px var(--ring-s)"><i style="display:block;height:100%;width:${w}%;background:${esc(s.color)};border-radius:6px;box-shadow:inset 0 0 0 1px var(--ring-s)"></i></div></div>`}).join("")||'<div class="sub">Noch keine Noten.</div>'}</div>
  <div class="c"><h3>📊 Trend & Auswertung</h3><div class="tip"><span>${trend}</span></div>${diff?`<div class="tip"><span>${diff}</span></div>`:""}${tot!=null?`<div class="tip"><span>${tot<=2?"Sehr starkes Niveau. Halte deine Routine und sichere die mündliche Note.":tot<=3?"Guter Schnitt mit Luft nach oben. Hole in den Fächern ab 3,0 gezielt Punkte.":"Hier steckt viel Potenzial. Mit festem Lernplan und früher Hilfe verbesserst du dich Schritt für Schritt."}</span></div>`:""}</div>
  <div class="c"><h3>🧮 Notenrechner</h3><div id="rc"><select id="rk" style="margin-bottom:8px"><option value="sa">GLNW (Schulaufgabe)</option><option value="kl">KLNW (kleiner Nachweis)</option></select><select id="rs">${subs().map(([id,s])=>`<option value="${id}">${esc(s.name)}</option>`).join("")}</select><input id="rt" type="number" step="0.1" min="1" max="6" placeholder="Wunschnote, z. B. 2.0"><div id="rr" class="sub" style="line-height:1.5">Wähle ein Fach und eine Wunschnote.</div></div></div>
  <div class="c"><h3>🗓️ Dein Lernplan für diese Woche</h3>${plan}<div class="sub" style="margin-top:8px">Die schwächsten Fächer kommen zuerst. Fester Termin, Handy weg, danach Pause.</div></div></div>
  ${fo?`<h3 style="margin:22px 0 10px;color:var(--tx)">🎯 Gezielte Tipps für deine Fokus-Fächer</h3>${fo}`:""}
  <h3 style="margin:22px 0 10px;color:var(--tx)">📚 Der große Lern-Ratgeber</h3>${TIPS.map(([i,t,a])=>`<details><summary><span>${i} ${t}</span></summary><div style="padding:0 16px 8px">${a.map(x=>`<div class="tip"><span>${x}</span></div>`).join("")}</div></details>`).join("")}`}

document.addEventListener("click",e=>{
  if(e.target.id==="ov")return close();
  const t=e.target.closest("[data-a]");if(t&&A[t.dataset.a])A[t.dataset.a](t.dataset.id,t)});

/* ---------- Detailansicht für jede Karte ---------- */
document.addEventListener("click",e=>{
  const card=e.target.closest&&e.target.closest("main .c");
  if(!card||e.target.closest("button,a,input,select,textarea,summary,label,[data-a]"))return;
  const h=card.querySelector("h3,h2");
  const title=h?h.textContent.trim():"Details";
  const body=card.cloneNode(true);
  const hh=body.querySelector("h3,h2");if(hh)hh.remove();
  open(()=>sheet(hdr(esc(title),"Detailansicht")+'<div class="ana" style="grid-template-columns:1fr;margin-top:6px"><div class="c">'+body.innerHTML+'</div></div>'));
});



/* ---------- Ort & Schule: Vorschläge beim Tippen ---------- */
let ORT_PICK={city:null,school:null};let ORT_RES=[];let ORT_T=null;
const ortAddr=a=>a.city||a.town||a.village||a.municipality||a.county||"";
function ortListHtml(items,kind){return items.length?items.map((x,i)=>`<button class="li" data-a="ortPick" data-id="${kind}|${i}" style="width:100%;text-align:left;margin:4px 0"><span>${esc(x.label)}</span></button>`).join(""):""}
async function ortSuggest(inp){
  const kind=inp.id==="o_city"?"city":"school";const q=inp.value.trim();
  const box=document.getElementById(kind==="city"?"o_city_list":"o_school_list");if(!box)return;
  if(q.length<2){box.innerHTML="";return}
  try{
    const city=kind==="school"?(document.getElementById("o_city")?.value.trim()||""):"";
    const query=kind==="school"?`${q} ${city}`:q;
    const r=await fetch("https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=6&countrycodes=de&accept-language=de&q="+encodeURIComponent(query));
    const j=await r.json();
    let items=j.map(x=>({lat:+x.lat,lon:+x.lon,name:x.name||(x.display_name||"").split(",")[0],addr:x.address||{},label:x.display_name,cls:x.class,type:x.type}));
    if(kind==="city")items=items.filter(x=>["place","boundary","building","highway","amenity","landuse","administrative"].includes(x.cls)||x.addr.city||x.addr.town||x.addr.village).map(x=>({...x,label:[ortAddr(x.addr)||x.name,x.addr.state].filter(Boolean).join(", ")}));
    else items=items.filter(x=>x.cls==="amenity"&&x.type==="school").map(x=>({...x,label:`${x.name} · ${ortAddr(x.addr)}`}));
    ORT_RES=items;box.innerHTML=ortListHtml(items,kind);
  }catch(e){box.innerHTML='<div class="sub">Vorschläge gerade nicht verfügbar.</div>'}
}
document.addEventListener("input",e=>{if(e.target.id==="o_city"||e.target.id==="o_school"){clearTimeout(ORT_T);ORT_T=setTimeout(()=>ortSuggest(e.target),350)}});
A.ortPick=id=>{const[kind,i]=id.split("|");const x=ORT_RES[+i];if(!x)return;
  if(kind==="city"){ORT_PICK.city={lat:x.lat,lon:x.lon,state:x.addr.state||""};$("#o_city").value=ortAddr(x.addr)||x.name;$("#o_city_list").innerHTML=""}
  else{ORT_PICK.school={name:x.name};$("#o_school").value=x.name;$("#o_school_list").innerHTML=""}};
/* ---------- Schulausfall-Prognose (gemeinsames Modul, gleiche Daten wie /ausfall) ---------- */
const AUS_CACHE={};
A.ausRefresh=async()=>{Object.keys(AUS_CACHE).forEach(k=>delete AUS_CACHE[k]);toast("Prognose wird aktualisiert …");try{await loadAusfall();toast("Prognose aktualisiert ✓")}catch(e){toast("Aktualisieren fehlgeschlagen")}};
A.ausPush=async()=>{try{const p=await Notification.requestPermission();toast(p==="granted"?"Benachrichtigungen aktiv 🔔":"Keine Berechtigung erteilt");loadAusfall()}catch(e){fail(e)}};
async function loadAusfall(){
  const box=document.getElementById("ausfall");if(!box)return;
  const o=S.profile?.ort;
  if(!o||!o.lat){box.innerHTML='<div class="sub">Trag deinen Ort ein, dann siehst du hier die Prognose.</div><button class="btn w" style="margin-top:8px" data-a="ortSet">📍 Ort eintragen</button>';return}
  const ck=o.city+"|"+(o.school||"");
  try{
    if(!AUS_CACHE[ck]||Date.now()-AUS_CACHE[ck].t>15*60e3)AUS_CACHE[ck]={t:Date.now(),d:await loadPrognose(db,{...o,bundesland:S.profile?.bundesland||""})};
    renderPrognose(box,o,AUS_CACHE[ck].d,{compact:true});ausAi(box,o,AUS_CACHE[ck].d);
    const card=box.closest(".c");
    if(card&&!card.dataset.goAus){
      card.dataset.goAus="1";card.style.cursor="pointer";
      card.addEventListener("click",e=>{if(e.target.closest("button,a,input,select,textarea"))return;location.href="/ausfall"});
    }
  }catch(e){console.error("Prognose:",e);box.innerHTML='<div class="sub">Prognose gerade nicht erreichbar. Versuch es später nochmal.</div><div class="sub asmall" style="margin-top:6px;opacity:.7;word-break:break-word">Fehler: '+((e&&(e.name+": "+e.message))||"unbekannt")+'</div><button class="btn w" style="margin-top:8px" data-a="ausRefresh">↻ Erneut laden</button>'}
}
/* KI-Zusammenfassung zur Schulausfall-Prognose (einmal am Tag je Stand der Daten) */
function compactPg(d){
  if(!d||!d.days)return null;
  return d.days.map(x=>({tag:x.ds,status:x.cls,grund:x.why,tmin:x.tmin,tmax:x.tmax,niederschlag_mm:Math.round((x.prSum||0)*10)/10,boen_max_kmh:x.windMax!=null?Math.round(x.windMax):null,warnungen:(x.al||[]).map(y=>y.headline_de||y.event_de||""),manuell:(x.mans||[]).map(m=>({status:m.status,titel:m.titel||"",grund:m.grund||"",quelle:m.src}))}));
}
async function ausAi(box,o,d){
  if(!user)return;
  const day=new Date().toLocaleDateString("de-DE");
  const cmp=compactPg(d);const sig=o.city+"|"+(o.school||"")+"|"+JSON.stringify(cmp);
  const host=document.createElement("div");host.className="tip";host.style.marginTop="10px";box.appendChild(host);
  let c=null;try{c=JSON.parse(localStorage.getItem("marc5us_ai_ausfall")||"null")}catch(e){}
  if(c&&c.sig===sig&&c.day===day){host.innerHTML="<span>✨ "+esc(c.text)+"</span>";return}
  host.innerHTML="<span>✨ Zusammenfassung wird erstellt …</span>";
  try{
    const tok=await user.getIdToken();
    const r=await fetch(CHAT_URL,{method:"POST",headers:{"content-type":"application/json",authorization:"Bearer "+tok},
      body:JSON.stringify({mode:"ausfall",context:{...chatContext(),ort:o.city||"",schule:o.school||"",prognose:cmp}})});
    const j=await r.json().catch(()=>({}));
    if(!r.ok||!j.summary)throw new Error(j.error||"");
    localStorage.setItem("marc5us_ai_ausfall",JSON.stringify({sig,day,text:j.summary}));
    host.innerHTML="<span>✨ "+esc(j.summary)+"</span>";
  }catch(e){host.innerHTML='<span class="sub">KI-Zusammenfassung gerade nicht verfügbar</span>'}
}
/* ---------- Zeitraster bearbeiten ---------- */
let gRows=[];
const gRowHtml=(r,i)=>`<div class="gr" data-t="${r.t}" data-n="${r.n??""}" style="display:flex;gap:6px;align-items:center;margin:6px 0"><span style="min-width:64px;font-weight:600">${r.t==="pause"?"Pause":r.n+". Std."}</span>${r.t==="pause"?`<input class="gl" value="${esc(r.l||"Pause")}" style="flex:1;min-width:0">`:'<span style="flex:1"></span>'}<input type="time" class="gs" value="${esc(r.s)}"><input type="time" class="ge" value="${esc(r.e)}"><button class="x" data-a="gdel" data-id="${i}">✕</button></div>`;
const gRender=()=>{$("#grl").innerHTML=gRows.map(gRowHtml).join("")};
const gSnap=()=>{gRows=[...document.querySelectorAll("#grl .gr")].map(el=>({t:el.dataset.t,n:el.dataset.n!==""?Number(el.dataset.n):undefined,s:el.querySelector(".gs").value,e:el.querySelector(".ge").value,l:el.querySelector(".gl")?.value||""}))};
const nextN=()=>Math.max(0,...gRows.filter(r=>r.t==="les").map(r=>r.n||0))+1;
A.grid=()=>{gRows=gridOverride?gridOverride.map(r=>({...r})):gridRows();gridOverride=null;open(()=>sheet(`<div class="hd"><h2>Zeitraster</h2><button class="x" data-a="close">✕</button></div><div class="sub" style="margin-bottom:8px">Beginn und Ende jeder Stunde und Pause. Die Anzeige sortiert nach Uhrzeit.</div><div id="grl">${gRows.map(gRowHtml).join("")}</div><div class="row" style="margin:10px 0"><button class="btn" style="background:var(--glass-2);box-shadow:none" data-a="grow">+ Stunde</button><button class="btn" style="background:var(--glass-2);box-shadow:none" data-a="gpause">+ Pause</button></div><button class="btn w" data-a="gsave">Speichern</button>`))};
A.gmode=id=>{gridMode=id;document.querySelectorAll("#gm .mode").forEach(b=>b.classList.toggle("on",b.dataset.id===id));const g=$("#gpv");if(g)g.hidden=id==="own"};
A.grow=()=>{gSnap();gRows.push({t:"les",n:nextN(),s:"",e:""});gRender()};
A.gpause=()=>{gSnap();gRows.push({t:"pause",s:"",e:"",l:"Pause"});gRender()};
A.gdel=i=>{gSnap();gRows.splice(+i,1);gRender()};
A.gsave=()=>{gSnap();
  if(gRows.some(r=>(r.s&&!r.e)||(r.e&&!r.s)||(r.s&&r.e&&mins(r.s)>=mins(r.e))))return toast("Bitte Beginn und Ende prüfen (Ende nach Beginn)");
  const out=gRows.map(r=>r.t==="pause"?{t:"pause",s:r.s,e:r.e,l:r.l||"Pause"}:{t:"les",n:r.n,s:r.s,e:r.e});
  set(P("grid"),out).then(()=>{close();toast("Zeitraster gespeichert ✅");if(tourAfterGrid){tourAfterGrid=false;setTimeout(startTour,450)}}).catch(fail)};

/* ---------- Benutzername und Passwort ---------- */
const errTxt=x=>x.code==="auth/operation-not-allowed"?"Namensänderung ist für dieses Konto nicht möglich (z. B. Google-Anmeldung).":x.code==="auth/email-already-in-use"?"Benutzername bereits vergeben":["auth/invalid-credential","auth/wrong-password"].includes(x.code)?"Aktuelles Passwort falsch":x.code==="auth/requires-recent-login"?"Bitte melde dich neu an":"Fehler: "+(x.code||x.message);
const reauth=p=>reauthenticateWithCredential(auth.currentUser,EmailAuthProvider.credential(auth.currentUser.email,p));
A.uname=()=>open(()=>sheet(`<div class="hd"><h2>Benutzername ändern</h2><button class="x" data-a="close">✕</button></div><div class="sub" style="margin-bottom:10px">Zur Bestätigung dein aktuelles Passwort eingeben.</div><input id="un_new" placeholder="Neuer Benutzername" autocomplete="username"><input id="un_pw" type="password" placeholder="Aktuelles Passwort" autocomplete="current-password"><button class="btn w" data-a="saveuname">Speichern</button>`));
A.saveuname=async()=>{const n=$("#un_new").value.trim(),p=$("#un_pw").value;
  if(!/^[A-Za-z0-9_.-]{3,20}$/.test(n))return toast("Benutzername: 3–20 Zeichen, nur Buchstaben, Zahlen, _ . -");
  if(mode!=="auth"||!auth.currentUser)return toast("Dieses Konto unterstützt keine Namensänderung");
  const old=S.profile?.username||auth.currentUser.email.split("@")[0],uid=auth.currentUser.uid;
  if(n===old)return toast("Das ist schon dein Benutzername");
  try{
    const t=await get(ref(db,"usernames/"+n));if(t.exists())return toast("Benutzername bereits vergeben");
    await reauth(p);
    await update(ref(db),{[`usernames/${n}`]:{uid,email:auth.currentUser.email},[`usernames/${old}`]:null,
      [`users/${uid}/profile/username`]:n,[`users/${uid}/profile/name`]:n});
    close();toast("Benutzername geändert ✅");
  }catch(x){toast(errTxt(x))}};
A.upass=()=>open(()=>sheet(`<div class="hd"><h2>Passwort ändern</h2><button class="x" data-a="close">✕</button></div><input id="pw_old" type="password" placeholder="Aktuelles Passwort" autocomplete="current-password"><input id="pw_new" type="password" placeholder="Neues Passwort (mind. 6 Zeichen)" autocomplete="new-password"><button class="btn w" data-a="savepass">Speichern</button>`));
A.savepass=async()=>{const o=$("#pw_old").value,n=$("#pw_new").value;
  if(n.length<6)return toast("Passwort: mindestens 6 Zeichen");
  try{
    if(mode==="auth"){await reauth(o);await updatePassword(auth.currentUser,n)}
    else{if(o!==S.pass)return toast("Aktuelles Passwort falsch");await set(ref(db,"users/"+key+"/pass"),n)}
    close();toast("Passwort geändert ✅");
  }catch(x){toast(errTxt(x))}};

/* ---------- Klassenarbeiten ---------- */
const upTests=()=>{const t0=new Date(new Date().toLocaleDateString("sv"));return L(D().tests).map(([id,t])=>({id,...t,days:Math.round((new Date(t.date)-t0)/864e5)})).filter(t=>t.days>=0&&t.subject&&D().subjects?.[t.subject]).sort((a,b)=>a.days-b.days)};
const cdTxt=d=>d===0?"heute":d===1?"morgen":"in "+d+" Tagen";
A.addtest=()=>{if(!subs().length)return toast("Lege zuerst ein Fach an");open(()=>sheet(`<div class="hd"><h2>Klassenarbeit eintragen</h2><button class="x" data-a="close">✕</button></div><select id="tt_s">${subs().map(([id,s])=>`<option value="${id}">${esc(s.name)}</option>`).join("")}</select><input id="tt_d" type="date"><input id="tt_st" placeholder="Stunde, z. B. 3. Stunde"><input id="tt_t" placeholder="Thema (optional), z. B. Bruchrechnen"><label class="sub" style="display:block;margin:6px 0 2px">Wunschnote (optional)</label><select id="tt_w" style="margin-bottom:10px"><option value="">keine Angabe</option>${[1,1.3,1.5,1.7,2,2.3,2.5,2.7,3,3.3,3.5,3.7,4,4.3,4.5,4.7,5,5.3,5.5,5.7,6].map(v=>`<option value="${v}">${v.toFixed(1).replace(".",",")}</option>`).join("")}</select><button class="btn w" data-a="savetest">Speichern</button>`))};
A.saveactual=id=>{const v=Number($("#ta_v").value);if(!v)return;update(P("tests/"+id),{actual:v}).then(()=>{close();toast("Note gespeichert ✅")}).catch(fail)};
A.savetest=()=>{const subject=$("#tt_s").value,date=$("#tt_d").value;if(!date)return toast("Bitte ein Datum wählen");const id="t_"+Date.now();set(P("tests/"+id),{subject,date,topic:$("#tt_t").value.trim(),stunde:($("#tt_st")?.value||"").trim(),wish:$("#tt_w")?.value?Number($("#tt_w").value):null}).then(()=>{close();toast("Klassenarbeit eingetragen 📝")}).catch(fail)};
A.deltest=id=>{if(confirm("Klassenarbeit löschen?"))remove(P("tests/"+id)).catch(fail)};

/* ---------- Texte und Hilfen für Erinnerungen ---------- */
const MOT=["Kleine Schritte jeden Tag schlagen den großen Sprint am Abend davor.","Du musst nicht perfekt sein. Du musst heute nur ein kleines Stück weiterkommen.","Fehler sind Notizen für deinen nächsten Erfolg.","Zehn Minuten Lernen sind besser als gar keine. Fang einfach an.","Der schwierigste Teil ist der Anfang. Danach wird es leichter.","Wer heute übt, muss morgen nicht panisch lernen.","Dein Ziel ist nicht die Eins, sondern dass du weißt, was du kannst.","Konzentration ist wie ein Muskel: Trainiere sie mit kurzen, ruhigen Einheiten.","Pausen gehören zum Lernen. Mach eine, dann kommst du freier zurück.","Jede Aufgabe, die du schaffst, macht die nächste ein bisschen leichter.","Du bist nicht schlechter als andere. Du bist noch am Lernen.","Heute ein bisschen mehr als gestern. Mehr ist nicht nötig. – marc5us","Ein ruhiger Kopf schreibt bessere Arbeiten als ein panischer.","Du musst nicht alles heute schaffen. Ein Schritt reicht.","Wiederholen ist die Abkürzung, die sich wirklich lohnt.","Dein Fortschritt zählt auch dann, wenn du ihn nicht siehst.","Gute Vorbereitung macht den Unterschied, nicht das Glück am Test.","Schon fünf Minuten Wiederholung halten dein Wissen wach.","Lern nicht perfekt, lern regelmäßig.","Fang mit dem an, was dir am wenigsten Lust macht. Der Rest wird leichter.","Du hast schon so viel geschafft. Dieser Tag darf auch ein kleiner Lerntag sein."];
const BADM=["Eine schwache Note ist ein Hinweis, kein Urteil. Lern heute 15 Minuten {fach}.","{fach}: 10 Minuten wiederholen reichen, um dranzubleiben.","Kurz vor dem nächsten Test lohnt sich {fach}. Fang mit dem Schwersten an.","{fach} wirkt gerade schwierig? Eine einzige Aufgabe heute bringt dich weiter.","Eine Note sagt nicht alles über dich. Heute kannst du etwas davon verbessern: {fach}.","Schau dir bei {fach} an, was du schon kannst. Darauf baust du auf.","{fach}: Frag einmal nach, was genau dran ist. Das spart später viel Zeit."];
const tip=sub=>{const arr=(ST.find(([r])=>r.test(sub.name))?.[1])||GEN;return arr[Math.floor(Math.random()*arr.length)].replace(/<[^>]+>/g,"")};
function quietNow(s){if(!s.qOn)return false;const t=new Date().toTimeString().slice(0,5),a=s.qFrom,b=s.qTo;return a<b?t>=a&&t<b:(t>=a||t<b)}
$("#logo").src="/icons/icon-512.png";

/* ---------- Server-Push (Schule) ---------- */
const VAPID="BCGeHHYfM86WoS0f1oVFcoorTGXvGQ32Ju4AA0LuaRJCmshrS5z3oESfnqdnuek5cTWUvZ1pJG1A5bnhbZlFnn8";
let fcmListening=false;
async function syncPush(){
  if(!key)return;
  set(ref(db,`users/${key}/pushSettings`),JSON.parse(localStorage.getItem(PK)||"{}")).catch(()=>{});
  if(mode==="auth")await registerPush();
}
async function registerPush(){
  try{
    if(!user||!("Notification" in window)||Notification.permission!=="granted"||VAPID.startsWith("DEIN")||!(await isSupported())||!swReg)return;
    const m=getMessaging(app);
    const t=await getToken(m,{vapidKey:VAPID,serviceWorkerRegistration:swReg});
    if(!t)return;
    await set(ref(db,`users/${key}/pushTokens/${t.replace(/[^A-Za-z0-9_-]/g,"").slice(-120)}`),{token:t,ts:Date.now()});
    localStorage.setItem("marc5us_fcm","1");
    if(!fcmListening){fcmListening=true;onMessage(m,p=>{const d={...(p.data||{}),...(p.notification||{})};notify(d.title||"marc5us Schule",d.body||"");set(ref(db,`users/${key}/pushTokens/${t.replace(/[^A-Za-z0-9_-]/g,"").slice(-120)}/recv`),Date.now()).catch(()=>{})})}
  }catch(e){console.log("Push-Anmeldung:",e)}
}
if("Notification" in window&&Notification.permission==="granted")setTimeout(registerPush,2500);
// Berechtigungsstatus dieses Geräts melden (bei jedem Öffnen der App)
function reportDevice(){
  try{
    if(!key)return;
    let id=localStorage.getItem("marc5us_dev");
    if(!id){id=Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem("marc5us_dev",id)}
    const perm=("Notification" in window)?Notification.permission:"unsupported";
    set(ref(db,`users/${key}/devices/${id}`),{perm,ts:Date.now(),ua:(navigator.userAgent||"").slice(0,90)}).catch(()=>{});
    set(ref(db,`users/${key}/lastSeen`),Date.now()).catch(()=>{});
  }catch(e){}
}
// zuletzt online: solange die App offen ist, alle 5 Minuten aktualisieren
setInterval(()=>{if(!document.hidden)reportDevice()},5*60e3);
setTimeout(reportDevice,3000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)reportDevice()});

/* ---------- Altes Konto für Push umstellen (aus dem Profil) ---------- */
A.migrate=()=>open(()=>sheet(`<div class="hd"><h2>Konto umstellen</h2><button class="x" data-a="close">✕</button></div><div class="sub" style="margin-bottom:10px;line-height:1.5">Damit Push-Erinnerungen funktionieren, wird dein Konto einmal auf ein richtiges Firebase-Konto umgestellt. Deine Daten bleiben erhalten. Dafür bitte dein aktuelles Passwort eingeben.</div><input id="mg_pw" type="password" placeholder="Aktuelles Passwort" autocomplete="current-password"><button class="btn w" data-a="domigrate">Umstellen</button>`));
A.domigrate=()=>{const p=$("#mg_pw").value;
  if(!p)return toast("Bitte Passwort eingeben");
  if(p!==S.pass)return toast("Aktuelles Passwort falsch");
  if(p.length<6)return toast("Das Passwort muss mindestens 6 Zeichen haben. Bitte zuerst im Profil ändern.");
  close();toast("Konto wird umgestellt…");
  migrateLegacy(key,p,S)};
/* ---------- Update 3.6.12: Darstellung, Kalender, PDF ---------- */
const TYPES=["Klassenarbeit","Zeugnis","Zwischenbericht","Sonstiges"];
const dlDate=d=>d?new Date(d+"T12:00").toLocaleDateString("de-DE",{weekday:"short",day:"2-digit",month:"2-digit",year:"numeric"}):"";
const subName=id=>D().subjects?.[id]?.name||"";
function allCal(){
  const T=Object.entries(D().tests||{}).map(([id,t])=>({src:"test",id,type:"Klassenarbeit",date:t.date,stunde:t.stunde||"",subject:t.subject||"",title:t.topic||""}));
  const E=Object.entries(D().events||{}).map(([id,e])=>({src:"event",id,type:e.type||"Sonstiges",date:e.date,stunde:e.stunde||"",subject:e.subject||"",title:e.title||""}));
  return [...T,...E].sort((a,b)=>(a.date||"").localeCompare(b.date||""));
}
function evForm(ev={}){
  const sOpts='<option value="">– kein Fach –</option>'+subs().map(([id,s])=>`<option value="${id}" ${ev.subject===id?"selected":""}>${esc(s.name)}</option>`).join("");
  const tOpts=TYPES.map(t=>`<option ${ev.type===t?"selected":""}>${t}</option>`).join("");
  return `<div class="hd"><h2>${ev.id?"Eintrag bearbeiten":"Neuer Eintrag"}</h2><button class="x" data-a="close">✕</button></div><input type="hidden" id="ev_id" value="${ev.id||""}"><input type="hidden" id="ev_src" value="${ev.src||""}"><select id="ev_type">${tOpts}</select><select id="ev_s">${sOpts}</select><input id="ev_d" type="date" value="${ev.date||""}"><input id="ev_st" placeholder="Stunde, z. B. 3. Stunde" value="${esc(ev.stunde||"")}"><input id="ev_t" placeholder="Thema / Titel (optional)" value="${esc(ev.title||"")}"><button class="btn w" data-a="saveev">Speichern</button>`;
}
A.calendar=()=>open(()=>sheet(`<div class="hd"><h2>📅 Kalender</h2><button class="x" data-a="close">✕</button></div><div class="row"><button class="btn" data-a="addev">+ Eintrag</button><button class="btn" data-a="xpdf">📄 PDF</button></div><div class="xcal">${allCal().map(e=>`<div class="xev"><b>${esc(e.type)}</b> · ${dlDate(e.date)}${e.stunde?" · "+esc(e.stunde):""}<br><small>${esc(subName(e.subject))}${e.title?" – "+esc(e.title):""}</small><div class="row"><button class="btn" data-a="editev" data-id="${e.src}|${e.id}">✏️ Bearbeiten</button><button class="btn" data-a="delev" data-id="${e.src}|${e.id}">🗑</button></div></div>`).join("")||'<div class="sub">Noch keine Einträge</div>'}</div>`));
A.addev=()=>open(()=>sheet(evForm({})));
A.editev=k=>{const [src,id]=String(k).split("|");const e=allCal().find(x=>x.src===src&&x.id===id);if(e)open(()=>sheet(evForm(e)))};
A.delev=k=>{const [src,id]=String(k).split("|");if(!confirm("Eintrag löschen?"))return;remove(P((src==="test"?"tests/":"events/")+id)).then(()=>{toast("Gelöscht");A.calback()}).catch(fail)};
A.saveev=()=>{
  const id=$("#ev_id").value||("e_"+Date.now()),src=$("#ev_src").value,type=$("#ev_type").value,date=$("#ev_d").value;
  if(!date)return toast("Bitte ein Datum wählen");
  const isTest=type==="Klassenarbeit";
  const st=$("#ev_st").value.trim(),sj=$("#ev_s").value,ti=$("#ev_t").value.trim();
  const data=isTest?{subject:sj,date,topic:ti,stunde:st}:{type,date,subject:sj,title:ti,stunde:st};
  const ops=[];
  if(src&&((src==="test")!==isTest))ops.push(remove(P((src==="test"?"tests/":"events/")+id)));
  ops.push(set(P((isTest?"tests/":"events/")+id),data));
  Promise.all(ops).then(()=>{A.calback();toast("Gespeichert")}).catch(fail);
};
/* ---------- Übungsblatt mit KI ---------- */
const EX_URL="https://marc5us-schule.netlify.app/.netlify/functions/generate-exercises";
let exData=null;
function exShare(blob,name){
  const file=new File([blob],name,{type:"application/pdf"});
  if(navigator.canShare&&navigator.canShare({files:[file]}))return navigator.share({files:[file],title:name.replace(".pdf","")}).catch(()=>{});
  const url=URL.createObjectURL(blob);const a=document.createElement("a");
  a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
}
/* ---------- Schule: Bundesland, Schulart, Klasse (einmalig pro Konto) ---------- */
let SCHUL_ASKED=false;
const SCH_BL=["Baden-Württemberg","Bayern","Berlin","Brandenburg","Bremen","Hamburg","Hessen","Mecklenburg-Vorpommern","Niedersachsen","Nordrhein-Westfalen","Rheinland-Pfalz","Saarland","Sachsen","Sachsen-Anhalt","Schleswig-Holstein","Thüringen"];
const SCH_AR=["Grundschule","Mittelschule","Realschule","Gymnasium","Gesamtschule","Berufsschule","Förderschule","Sonstige"];
const schulSelect=(id,list,cur,ph)=>`<select id="${id}"><option value="">${ph}</option>${list.map(x=>`<option${x===cur?" selected":""}>${x}</option>`).join("")}</select>`;
function schulSheet(first){
  const p=S.profile||{};
  const kl=Array.from({length:13},(_,i)=>String(i+1));
  return hdr(first?"Kurz zu dir":"Schule &amp; Klasse",first?"Einmalig. Damit passen Übungsblätter und die Schulausfall-Prognose zu dir.":"Wird für Übungsblätter und die Prognose genutzt")+`
    <label class="exL">Bundesland</label>${schulSelect("sc_bl",SCH_BL,p.bundesland||"","bitte wählen")}
    <label class="exL">Schulart</label>${schulSelect("sc_ar",SCH_AR,p.schulart||"","bitte wählen")}
    <label class="exL">Klasse</label>${schulSelect("sc_kl",kl,p.klasse||"","bitte wählen")}
    <div class="row" style="margin-top:12px"><button class="btn w" data-a="schulSave">Speichern</button>${first?'<button class="btn w sec" data-a="schulSkip">Später</button>':'<button class="btn w sec" data-a="close">Zurück</button>'}</div>`;
}
function schulPrompt(){
  if(SCHUL_ASKED||!S.profile)return;
  if(window.__tourBusy||document.getElementById("tour")||lock)return;
  const p=S.profile;
  if(p.schulAbgefragt||(p.bundesland&&p.schulart&&p.klasse))return;
  if($("#ov").classList.contains("on"))return;
  SCHUL_ASKED=true;
  open(()=>{});sheet(schulSheet(true));
}
A.schulEdit=()=>{open(()=>{});sheet(schulSheet(false))};
A.schulSave=async()=>{
  const bl=$("#sc_bl").value,ar=$("#sc_ar").value,kl=$("#sc_kl").value;
  if(!bl||!ar||!kl)return toast("Bitte Bundesland, Schulart und Klasse wählen");
  try{await update(ref(db,`users/${key}/profile`),{bundesland:bl,schulart:ar,klasse:kl,schulAbgefragt:true});lock=false;close();toast("Gespeichert ✅")}catch(e){fail(e)}
};
A.schulSkip=async()=>{lock=false;close();try{await update(ref(db,`users/${key}/profile`),{schulAbgefragt:true})}catch(e){}};

/* ---------- Übungsblatt mit KI ---------- */
function exSheet(pre){
  const names=subs().map(([,s])=>s.name).filter(Boolean);
  const sel=pre?.subject||"";
  const opts=names.length?names.map(n=>`<option${n===sel?" selected":""}>${esc(n)}</option>`).join(""):"<option>Allgemein</option>";
  const kl=S.profile?.klasse||"";
  const info=[S.profile?.schulart,kl?"Klasse "+kl:"",S.profile?.bundesland].filter(Boolean).join(" · ");
  open(()=>sheet(hdr("Übungsblatt erstellen","Aufgaben und Lösungen per KI")+`
    <div class="sub" style="margin-bottom:8px">${info?"Passend zu: "+esc(info):"Trag Bundesland, Schulart und Klasse im Profil ein, dann passt das Blatt besser."}</div>
    <label class="exL">Fach</label><select id="exF">${opts}</select>
    <label class="exL">Thema</label><input id="exT" placeholder="z. B. Bruchrechnung" value="${esc(pre?.topic||"")}">
    <label class="exL">Klassenstufe</label><input id="exG" placeholder="z. B. 7" value="${esc(kl)}">
    <label class="exL">Anzahl Aufgaben</label><select id="exN"><option>3</option><option selected>5</option><option>8</option></select>
    <label class="exL">Schwierigkeit</label><select id="exD"><option>leicht</option><option selected>mittel</option><option>schwer</option></select>
    <div id="exS" class="sub" style="margin:12px 0;min-height:1.2em"></div>
    <div class="row" style="margin-top:8px"><button class="btn w" data-a="exGen">Erstellen</button><button class="btn w sec" data-a="close">Zurück</button></div>`));
  if(pre?.auto&&pre.topic)A.exGen();
}
A.exercise=()=>exSheet(null);
A.testEx=id=>{const t=D().tests?.[id];if(!t)return;exSheet({subject:D().subjects?.[t.subject]?.name||"",topic:t.topic||"",auto:true})};
A.exGen=async()=>{
  const v=id=>document.getElementById(id).value.trim();
  const st=document.getElementById("exS");
  const topic=v("exT");
  if(!topic){st.textContent="Bitte ein Thema eingeben.";return}
  if(!user){st.textContent="Bitte zuerst anmelden.";return}
  st.textContent="Aufgaben werden erstellt … das dauert etwa eine Minute.";
  try{
    const tok=await user.getIdToken();
    const r=await fetch(EX_URL,{method:"POST",headers:{"content-type":"application/json",authorization:"Bearer "+tok},
      body:JSON.stringify({subject:v("exF"),topic,grade:v("exG"),count:+v("exN"),level:v("exD"),bundesland:S.profile?.bundesland||"",schulart:S.profile?.schulart||"",klasse:S.profile?.klasse||v("exG")})});
    const j=await r.json().catch(()=>({}));
    if(!r.ok||!j.tasks)throw new Error(j.error||"Fehler beim Erstellen");
    exData={...j,subject:v("exF"),grade:v("exG"),level:v("exD")};markAiUsed();
    open(()=>sheet(hdr(esc(exData.title||topic),esc(exData.subject)+(exData.grade?" · Klasse "+esc(exData.grade):""))+
      exData.tasks.map(t=>`<div class="xev" style="text-align:left;margin-bottom:10px"><b>Aufgabe ${t.nr}</b><br><span>${esc(t.text)}</span></div>`).join("")+
      `<div class="row" style="margin-top:14px"><button class="btn w" data-a="exPdf">PDF mit Lösungen speichern / teilen</button><button class="btn w sec" data-a="exercise">Neues Blatt</button></div>`));
  }catch(e){st.textContent=e.message||"Fehler beim Erstellen."}
};
const EX_LOGO="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAA4QAAADQCAIAAADQ2zgQAACHd0lEQVR42u19d7xcRdn/zDlnb+/9brk1EBKQEghdiPQSQBAUhKD+IERaQEF5BQJSpUlAaYIkSPFVQUHgVVAS8r5CEqQIUkJJbu+9l91zzvz+eMg42b13756Z2XZ3vh8+fEi4u3fOc6Z85ynfBxNCEC8IIRjj8fHxAw44oK2tTdd1kW9TiCV0Xff7/aeffvpTTz1lmqZhGEE/AH+5evXqdevWpaWlWZaljObUwoFA4LLLLvvZz342o4Vt29Y07Ywzzvjb3/6mLMwBTdMsy7rjjjsuueSSGS0MRj700EM//vhjwzBs21ZGY0138cUX33nnnZZlaZqGMRb5QjgLEEKPHHig9vHHAcNAKW9tgpDLtjXbxoLGVZh3E4MQQjTNr2lqYhCEdEIm0tOxCH2E07ShoWH33XdXR2mS4oknnvjOd75jWZau66Ev96ijjnr99dcxxuqawU1JX3nllWOOOSbUwsD4Fy9e/MUXXyhDcSM3N3fr1q2LFy8OsjDQo/7+/vr6+uHhYWWoGXH11VfffffdNhAmAcpEyehTe+5Z8MknYwhpyrgKCgoRkFEDocG0NEPwNowQamhogLs17GjKuMkxAwjRNA0hdMkllxx00EF77LEHe5bD//X7/Y2NjQgh9Vr5LKzrumVZ559//vvvv19SUgL8nj28e3t7Ozs7EUKapim6z2fh0dHRb3/722+99ZZhGJQSUQu3traOjIyoCTwjd9Q07Z577hkaGnrssccIIez85P9mTQsgZGua8kMrKChEQkYRQramSSCj27dvh9MUdp9Q949C4pxArAPbtm1d1ycmJlasWLF582bgQ3Bsw390dXV1d3fDHwkhM4ZBFcJYGPh9Z2fnypUr//znP5umSf1PYOGWlpaxsTGMMawdZWEOCxuG8cEHH1x99dW//OUv2WA9jdvQWwHGOJV3J9u2WYIIlnS5XL/+9a/Hx8effPJJyGQQ5KN45z8KCgoKkW8aEg6/bdu2sRucaZrKuMkCOMvfeeeda6655t5776VnOVwzmpubJycnaYxevVluC7/44ov33XfflVdeSS0Mpz5c5HRdB9sqC3Nb+IEHHvja1752xhlnBAXrP/30U7TTta92p1AEAgGXy/Xf//3fY2Njv//97zMzM6X4RxUUFBQcQYiMwp4FByps93V1dT/+8Y/ZYJlCIgAOmKampjvuuGPGs3zt2rXLli079dRT4SwH9gm5jECVMMZr1qxxu93qrApj4a6urptuuiko4A4mveaaa7761a/uv//+LFv67LPP6NrJzMy85ZZbcnJy1PIJY+HPPvts7dq1bBIzjS9fdNFFS5cu9Xq98Eew4eeff04tXF5efuONN7IRgNTh65C7/MILL2ghAfRAIGAYxksvvbR8+fIXXnghNzd3xvxmBQUFhcQlo5Zl7dixg273Bx100KpVq5RZExOvvfbaHXfcASFL+pf0LL/wwgvff//9yspKelaxVKmgoOD66693uVzKjGHw3nvv/fSnPw0674E2+f3+884775133snIyKBkiKVK1dXVV111lbJhePzpT39au3Yt9SVTnqrren9//3e/+93XXnsNskrgygQXKrDwV77ylYsvvjhlTQdOYm2mbE5w2G/cuPHYY499+eWXS0pKFB9VUFBIDjIKDKa3t7ejo4OeuPX19aZpziazohAvwBvZsmULmqkaCc7y3t7e733ve6+++iqlqixV8nq9GGMV5Qxv4c2bN8943oP7+dNPP129evXjjz9umiac9BBVANTU1FiWRf+XQpg5HAqw8MaNG2+55ZYbbrgBos/j4+PNzc30ZxYsWJCauxMs8HfffZdu1LOZ96233jrqqKP+8pe/eL1exUcVFBSSgIzCptba2jo6OkqjZosWLYKNXpHRhHvThgE+7DBn+d/+9rfbb7/92muvtSyLEML+fF1dnWEY6nwKb2GWXM542K9bt+5rX/vaeeedhxAaGRlpbW2lS2nhwoWQIKHWzoyA8iPwdM7IqGBy/vSnPz3yyCOPPPJIhBBbgQcWTsHdCWbU9PQ0O9nCTNEPP/xw2bJlr776KngW1GxUUFCIAfiT/4LSCsGdVl9fj3bmkiokDoBBhjnI6Vm+Zs2aN954AxylbW1t7EEe/iRL9YXEBIXDWFjTtEsvvRRczs3NzX19ffTn99hjD2XG8HPYtu2GhobZLEx24jvf+U5fX59t29u3bzdNkzqqYQ6nWj4u2KqrqwtExMIvYXDM79ixY9myZR9++KFhGCoYoqCgkNBkFEAjuYSQnJycqqoqpGQpE+80whhPTk62tLSEOY3gILdte8WKFZOTk729vUNDQ9TnDQe5wmymg/zpMFSJvoiRkZEVK1YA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";
const EX_LOGO_RATIO=0.2311;
A.exPdf=async()=>{
  if(!exData)return;
  try{
    const JsPDF=await loadJsPdf();
    const doc=new JsPDF({unit:"mm",format:"a4"});
    const W=210,H=297,M=18,CW=W-2*M,BOTTOM=H-22;
    const RED=[165,0,0],INK=[17,17,17],GREY=[105,105,105],LIGHT=[205,205,205],PALE=[235,235,235];
    const setF=(style,size,color)=>{doc.setFont("helvetica",style||"normal");doc.setFontSize(size);doc.setTextColor(...(color||INK))};
    const wrap=(t,w,size,style)=>{setF(style,size);return doc.splitTextToSize(String(t||""),w)};
    const sub=[exData.subject,exData.grade?"Klasse "+exData.grade:"",exData.level].filter(Boolean).join("  ·  ");
    const today=new Date().toLocaleDateString("de-DE");
    const schoolName=S.profile?.ort?.school||"";
    const cityName=S.profile?.ort?.city||"";
    const ownerName=NAME()||"";

    const firstHeader=()=>{
      doc.setFillColor(...RED);doc.rect(0,0,W,4,"F");
      try{doc.addImage(EX_LOGO,"PNG",M,12,50,50*EX_LOGO_RATIO)}catch(e){}
      setF("bold",11,INK);doc.text(schoolName||" ",M,30);
      setF("normal",9,GREY);doc.text([cityName,ownerName?"Erstellt für "+ownerName:""].filter(Boolean).join("  ·  ")||" ",M,35.5);
      setF("bold",20,INK);doc.text("Übungsblatt",W-M,22,{align:"right"});
      setF("normal",10,GREY);doc.text(sub||" ",W-M,29,{align:"right"});
      setF("normal",9,GREY);doc.text(today,W-M,35,{align:"right"});
      doc.setDrawColor(...LIGHT);doc.setLineWidth(0.3);doc.line(M,46,W-M,46);
      // Felder
      const fy=60;
      [["Name",M,82],["Klasse",M+92,38],["Datum",M+140,W-M-(M+140)]].forEach(([lab,x,w])=>{
        setF("normal",8,GREY);doc.text(lab,x,fy-3);
        doc.setDrawColor(...LIGHT);doc.line(x,fy+2,x+w,fy+2);
      });
      setF("bold",13,INK);
      const tl=wrap(exData.title||"Übungsblatt",CW,13,"bold");
      doc.text(tl,M,fy+14);
      return fy+14+tl.length*6+4;
    };
    const otherHeader=()=>{
      doc.setFillColor(...RED);doc.rect(0,0,W,4,"F");
      setF("bold",10,INK);doc.text(exData.title||"Übungsblatt",M,13);
      setF("normal",9,GREY);doc.text(sub||" ",W-M,13,{align:"right"});
      doc.setDrawColor(...LIGHT);doc.setLineWidth(0.3);doc.line(M,17,W-M,17);
      return 26;
    };
    const footers=()=>{
      const n=doc.internal.getNumberOfPages();
      for(let i=1;i<=n;i++){
        doc.setPage(i);
        doc.setDrawColor(...LIGHT);doc.setLineWidth(0.3);doc.line(M,H-14,W-M,H-14);
        setF("normal",8,GREY);
        doc.text([schoolName,ownerName?"Erstellt für "+ownerName:""].filter(Boolean).join("  ·  ")||"marc5us · Übungsblatt",M,H-9);
        doc.text("Seite "+i+" von "+n,W-M,H-9,{align:"right"});
      }
    };
    const block=(item,y,withLines,accent)=>{
      const tl=wrap(item.text,CW-24,10.5,"normal");
      const lh=5;
      const lines=withLines?(item.text.length<140?3:2):0;
      const boxH=9+tl.length*lh+lines*8+5;
      doc.setFillColor(255,255,255);doc.setDrawColor(...LIGHT);doc.setLineWidth(0.3);
      doc.roundedRect(M,y,CW,boxH,3,3,"S");
      doc.setFillColor(...(accent||RED));doc.circle(M+8,y+8,3.6,"F");
      setF("bold",9,[255,255,255]);doc.text(String(item.nr),M+8,y+9.5,{align:"center"});
      setF("normal",10.5,INK);doc.text(tl,M+16,y+9.5);
      if(withLines){
        const ly=y+9+tl.length*lh+3;
        doc.setDrawColor(...LIGHT);
        for(let k=0;k<lines;k++){doc.line(M+16,ly+k*8,M+CW-6,ly+k*8)}
      }
      return y+boxH+5;
    };

    // Aufgaben
    let y=firstHeader();
    (exData.tasks||[]).forEach(t=>{
      const need=9+wrap(t.text,CW-24,10.5).length*5+(t.text.length<140?3:2)*8+10;
      if(y+need>BOTTOM){doc.addPage();y=otherHeader()}
      y=block(t,y,true);
    });
    // Lösungen
    doc.addPage();y=otherHeader();
    setF("bold",16,RED);doc.text("Lösungen",M,y+4);y+=14;
    (exData.solutions||[]).forEach(t=>{
      const need=9+wrap(t.text,CW-24,10.5).length*5+10;
      if(y+need>BOTTOM){doc.addPage();y=otherHeader()}
      y=block(t,y,false,INK);
    });
    footers();
    exShare(doc.output("blob"),((exData.title||"Uebungsblatt").replace(/[^\w\- äöüÄÖÜß]/g,"")||"Uebungsblatt")+".pdf");
  }catch(e){toast("PDF konnte nicht erstellt werden")}
};
/* ---------- KI-Assistent ---------- */
const CHAT_URL="https://schule-tan-xi.vercel.app/api/chat";
let chatHist=[],chatCount=0;
function chatContext(){
  const faecher=subs().map(([,s])=>({
    fach:s.name,
    kuerzel:s.short||"",
    noten:L(s.grades).map(([,g])=>({note:g.value,art:g.category==="sa"?"Schulaufgabe":"kleiner Nachweis",datum:g.date||"",name:g.name||"",gewicht:g.weight||1}))
      .sort((a,b)=>String(b.datum).localeCompare(String(a.datum))),
    hausaufgaben:L(s.homeworkHistory).map(([,x])=>({aufgabe:x.task,faellig:x.dueDate||"",erledigt:!!x.done}))
  }));
  const klassenarbeiten=L(D().tests).map(([,t])=>({datum:t.date||"",fach:t.subject||"",titel:t.title||""}))
    .sort((a,b)=>String(a.datum).localeCompare(String(b.datum)));
  let stundenplan=[];
  try{stundenplan=DK.map((d,i)=>({tag:(typeof DN!=="undefined"&&DN[i])||d,stunden:gridRows().filter(r=>r.t==="les").map(r=>{const c=cell(d,r.n);return c?{stunde:r.n,fach:D().subjects?.[c.s]?.name||c.s||"",raum:c.r||""}:null}).filter(Boolean)}))}catch(e){}
  const schule=S.profile?.ort?.school||"";
  const ort=S.profile?.ort?.city||"";
  // Kalender: eigene Termine und Ferien/Feiertage des angezeigten Bundeslands
  const kalender=Object.entries(D().events||{}).map(([,e])=>({datum:e.date||"",art:e.type||"Sonstiges",fach:e.subject||"",stunde:e.stunde||"",titel:e.title||""})).sort((a,b)=>String(a.datum).localeCompare(String(b.datum))).slice(0,300);
  let ferienFeiertage=[];
  try{const hm=holMap();ferienFeiertage=Object.entries(hm).filter(([,v])=>v.feier||v.ferien).map(([d,v])=>({datum:d,art:v.feier?"Feiertag":"Ferien",name:v.feier||v.ferien})).slice(0,500)}catch(e){}
  return {heute:new Date().toLocaleDateString("de-DE"),name:S.profile?.name||"",schule,ort,faecher,klassenarbeiten,stundenplan,kalender,ferienFeiertage,profil:{bundesland:S.profile?.bundesland||"",schulart:S.profile?.schulart||"",klasse:S.profile?.klasse||""}};
}
function chatMsg(role,text){
  const d=document.createElement("div");d.className="cm "+(role==="u"?"cu":"ca");d.textContent=text;
  const l=$("#chatL");l.appendChild(d);l.scrollTop=l.scrollHeight;return d;
}
A.chat=()=>{
  let p=$("#chatP");
  if(!p){
    p=document.createElement("div");p.id="chatP";p.className="chatP";
    p.innerHTML='<div class="chatH"><b>marc5us-AI</b><button class="rcX2" data-a="chatClose" aria-label="Schließen">✕</button></div><div id="chatL" class="chatL"></div><div class="chatAtt" id="chatAtt"></div><div class="chatI"><button class="chatBtn" data-a="chatFile" aria-label="Foto anhängen"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg></button><button class="chatBtn" id="chatMic" data-a="chatRec" aria-label="Audio aufnehmen"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg></button><input type="file" id="chatFile" accept="image/*" style="display:none"><textarea id="chatT" rows="1" placeholder="Frag etwas, z. B. Welche Hausaufgaben habe ich?"></textarea><button class="btn" data-a="chatSend">Senden</button></div>';
    document.body.appendChild(p);
    $("#chatT").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();A.chatSend()}});
    $("#chatFile").addEventListener("change",e=>{addAtt(e.target.files[0]);e.target.value=""});
    if(!$("#chatL").childElementCount)chatMsg("a","Hi, ich bin marc5us-AI! Ich kann dir zu deinen Noten, Fächern und Hausaufgaben Fragen beantworten. Was möchtest du wissen?");
  }
  p.style.display="flex";
};
A.chatClose=()=>{const p=$("#chatP");if(p)p.style.display="none"};
let chatAtt=[],chatRecorder=null,chatChunks=[];
function thinkBubble(){
  const d=document.createElement("div");d.className="cm ca think";
  d.innerHTML='<span class="tx"></span><span class="dots"><i></i><i></i><i></i></span>';
  const l=$("#chatL");l.appendChild(d);l.scrollTop=l.scrollHeight;
  const phrases=["marc5us denkt gerade nach","marc5us schaut in deine Noten","marc5us prüft deine Fächer","marc5us liest den Stundenplan","marc5us sucht die Antwort","marc5us sortiert die Infos","marc5us wägt ab","marc5us formuliert alles schön","marc5us checkt die Termine","marc5us fast schon fertig"];
  let pi=0;const tx=d.querySelector(".tx");
  const show=()=>{tx.style.opacity="0";setTimeout(()=>{tx.textContent=phrases[pi%phrases.length];pi++;tx.style.opacity="1"},380)};
  show();const timer=setInterval(show,2600);
  d._stop=()=>clearInterval(timer);
  return d;
}
function readB64(blob){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(",")[1]);r.onerror=rej;r.readAsDataURL(blob)})}
async function toWav(blob){
  const AC=window.AudioContext||window.webkitAudioContext;
  const ctx=new AC();
  const buf=await ctx.decodeAudioData(await blob.arrayBuffer());
  ctx.close&&ctx.close();
  if(buf.duration>90)throw new Error("Audio ist zu lang (max. 90 Sekunden)");
  const rate=16000,len=Math.max(1,Math.ceil(buf.duration*rate));
  const off=new OfflineAudioContext(1,len,rate);
  const src=off.createBufferSource();src.buffer=buf;src.connect(off.destination);src.start();
  const s=(await off.startRendering()).getChannelData(0);
  const v=new DataView(new ArrayBuffer(44+s.length*2));
  const w=(o,t)=>{for(let i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i))};
  w(0,"RIFF");v.setUint32(4,36+s.length*2,true);w(8,"WAVE");w(12,"fmt ");
  v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);
  v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,"data");v.setUint32(40,s.length*2,true);
  for(let i=0;i<s.length;i++){const x=Math.max(-1,Math.min(1,s[i]));v.setInt16(44+i*2,x<0?x*0x8000:x*0x7fff,true)}
  return new Blob([v],{type:"audio/wav"});
}
async function shrinkImg(file){
  const url=URL.createObjectURL(file),img=new Image();
  await new Promise((res,rej)=>{img.onload=res;img.onerror=rej;img.src=url});
  const s=Math.min(1,1280/Math.max(img.width,img.height));
  const c=document.createElement("canvas");c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);
  c.getContext("2d").drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);
  const full=c.toDataURL("image/jpeg",.85);
  return {type:"image",mime:"image/jpeg",name:file.name||"foto.jpg",data:full.split(",")[1],preview:c.toDataURL("image/jpeg",.5)};
}
function renderAtt(){
  const box=$("#chatAtt");if(!box)return;
  box.innerHTML=chatAtt.map((a,i)=>`<span class="attChip">${a.type==="image"?`<img src="${a.preview}" alt="Foto">`:`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg> Audio`}<button data-a="chatDelAtt" data-id="${i}" aria-label="Entfernen">✕</button></span>`).join("");
}
async function addAtt(file){
  if(!file)return;
  if(chatAtt.length>=4)return toast("Maximal 4 Anhänge");
  try{
    if(file.type.startsWith("image/"))chatAtt.push(await shrinkImg(file));
    else if(file.type.startsWith("audio/")){
      const wav=await toWav(file);
      if(wav.size<3000)return toast("Aufnahme ist leer. Bitte Mikrofon prüfen und noch einmal aufnehmen");
      chatAtt.push({type:"audio",mime:"audio/wav",name:"aufnahme.wav",data:await readB64(wav)});
    }else return toast("Bitte ein Foto oder eine Audiodatei wählen");
    renderAtt();
  }catch(e){toast(e.message&&e.message.includes("zu lang")?e.message:"Anhang konnte nicht gelesen werden")}
}
A.chatFile=()=>$("#chatFile").click();
A.chatDelAtt=id=>{chatAtt.splice(+id,1);renderAtt()};
A.chatRec=async()=>{
  const btn=$("#chatMic");
  if(chatRecorder&&chatRecorder.state==="recording"){chatRecorder.stop();return}
  if(!navigator.mediaDevices||!window.MediaRecorder)return toast("Audio-Aufnahme wird auf diesem Gerät nicht unterstützt");
  try{
    const st=await navigator.mediaDevices.getUserMedia({audio:true});
    chatChunks=[];chatRecorder=new MediaRecorder(st);
    chatRecorder.ondataavailable=e=>{if(e.data&&e.data.size)chatChunks.push(e.data)};
    chatRecorder.onstop=async()=>{
      st.getTracks().forEach(t=>t.stop());btn.classList.remove("rec");
      const blob=new Blob(chatChunks,{type:chatRecorder.mimeType||"audio/webm"});
      await addAtt(blob);
    };
    chatRecorder.start();btn.classList.add("rec");
    toast("Aufnahme läuft – tippe erneut zum Stoppen");
  }catch(e){toast("Mikrofon ist nicht erlaubt")}
};
A.chatSend=async()=>{
  const t=$("#chatT"),q=t.value.trim();
  if(!q&&!chatAtt.length)return;
  if(!user){toast("Bitte zuerst anmelden");return}
  if(chatCount>=40){toast("Für heute sind genug Fragen. Morgen geht es weiter!");return}
  chatCount++;
  const atts=chatAtt.map(({type,mime,name,data})=>({type,mime,name,data}));
  const previews=chatAtt.filter(a=>a.type==="image").map(a=>a.preview);
  const hasAudio=chatAtt.some(a=>a.type==="audio");
  t.value="";chatAtt=[];renderAtt();
  const ub=chatMsg("u",q||(hasAudio?"Sprachnachricht":"Anhang"));
  previews.forEach(src=>{const im=document.createElement("img");im.src=src;im.alt="Foto";ub.appendChild(im)});
  if(hasAudio&&q)ub.appendChild(document.createTextNode(" · Sprachnachricht"));
  const wait=thinkBubble();
  const done=()=>{wait._stop&&wait._stop();wait.classList.remove("think")};
  try{
    const tok=await user.getIdToken();
    const r=await fetch(CHAT_URL,{method:"POST",headers:{"content-type":"application/json",authorization:"Bearer "+tok},
      body:JSON.stringify({message:q||(atts.length?"Was siehst oder hörst du in der Anlage? Antworte hilfreich.":""),history:chatHist.slice(-20),context:chatContext(),attachments:atts})});
    const j=await r.json().catch(()=>({}));
    if(!r.ok)throw new Error(j.error||"Fehler beim Antworten");
    done();wait.textContent=j.reply;
    chatHist.push({role:"user",text:q||"[Anhang]"},{role:"assistant",text:j.reply});markAiUsed();
  }catch(e){done();wait.textContent=e.message||"Fehler beim Antworten"}
};
/* ---------- Datenschutz & Nutzungshinweise ---------- */
A.legal=()=>open(()=>sheet(`<div class="hd"><h2>Datenschutz &amp; Nutzungshinweise</h2><button class="x" data-a="close">✕</button></div>
<div class="sub legalTxt">
<b>1. Wer betreibt die App</b><br>
marc5us Schule ist eine private Lern-App für Schülerinnen und Schüler. Sie ist kein offizielles Angebot einer Schule oder Behörde.<br><br><b>Verantwortlicher und Kontakt:</b> Marc Chmelnizki, E-Mail <a href="mailto:info.marc5us@gmail.com">info.marc5us@gmail.com</a>. Anfragen zu Datenschutz, Löschung oder Auskunft bitte an diese Adresse.<br>Die Benachrichtigungen (Push-Nachrichten) werden über <b>GitHub</b> bereitgestellt.<br><br>
<b>2. Welche Daten gespeichert werden</b><br>
Konto (Benutzername oder Google-Anmeldung, E-Mail), Profil- und Schulangaben (Name, Schule, Klasse, Schulart, Bundesland, Ort), Fächer, Noten und Notengewichte, Klassenarbeiten, Hausaufgaben, Stundenplan und Zeitraster, Kalendereinträge, Benachrichtigungseinstellungen, Profilbild, Feedback und Meldungen an den Support. Die App-Daten liegen in <b>Google Firebase</b> (Authentication und Realtime Database, Region u. a. europe-west1).<br><br>
<b>3. Admin-Zugriff</b><br>
Der Betreiber bzw. Admin kann zur Betreuung der App technisch auf gespeicherte Kontodaten zugreifen – dazu können auch Noten, Fächer, Stundenplan, Hausaufgaben und Profilangaben gehören. Der Zugriff dient Support, Missbrauchsprävention und dem Betrieb der App, nicht der Weitergabe an Dritte ohne Rechtsgrundlage. Support-Codes oder von dir freigegebene Zugriffe können den Zugriff gezielt ermöglichen.<br><br>
<b>4. KI-Assistent</b><br>
Stellst du eine Frage, werden deine Frage, der Gesprächsverlauf und die für die Antwort nötigen App-Daten (z. B. Fächer, Noten, Termine, Kalender) an den KI-Dienst <b>Google Gemini</b> übermittelt. Eingesetzt wird ein Gemini-Modell der Google Generative Language API (der genaue Modellname hängt von der Konfiguration des Betreibers ab, z. B. eine Gemini-Flash-Variante). Die Verarbeitung erfolgt nach den Nutzungsbedingungen der Gemini-API. Fotos und Audioaufnahmen schickt die App nur, wenn du sie selbst anhängst. Audio wird dafür auf 16 kHz Mono umgewandelt und ist auf 90 Sekunden begrenzt.<br><br>
<b>5. Schulausfall-Prognose und externe Quellen</b><br>
Für die Prognose werden Schulort (Koordinaten) und optional Bundesland genutzt. Wetter- und Warndaten kommen u. a. vom <b>Deutschen Wetterdienst (DWD)</b> über die API <b>Bright Sky</b> sowie ergänzend von <b>Open-Meteo</b>. Feiertage und Schulferien können über <b>api-feiertage.de</b> und <b>OpenHolidays API</b> sowie aus der eigenen Firebase-Datenbank geladen werden. Orts- und Schulvorschläge nutzen <b>OpenStreetMap Nominatim</b>. Die Prognose ist eine Orientierung. Maßgeblich sind die Angaben deiner Schule und des zuständigen Kultusministeriums (z. B. offizielle Portale wie unterrichtsausfall.bayern.de).<br><br>
<b>6. Weitere Dienste</b><br>
Anmeldung und Datenspeicherung: <b>Firebase Authentication</b> und <b>Firebase Realtime Database</b>. Schriftarten können von <b>Google Fonts</b> geladen werden. Push-Benachrichtigungen können über den Browser bzw. Firebase Cloud Messaging erfolgen, wenn du sie erlaubst.<br><br>
<b>7. Speicherdauer und Löschung</b><br>
Deine Daten bleiben gespeichert, solange dein Konto besteht. Du kannst Einträge in der App selbst ändern oder löschen. Die vollständige Löschung deines Kontos erfolgt auf Anfrage an den Betreiber.<br><br>
<b>8. Deine Rechte</b><br>
Du hast das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung sowie auf Widerspruch. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren.<br><br>
<b>9. Was du nicht tun solltest</b><br>
Gib im Chat keine Passwörter, Ausweis-, Konto- oder Gesundheitsdaten ein. Fotos sollten keine anderen Personen zeigen, außer diese haben zugestimmt.<br><br>
<b>10. Nutzungshinweise</b><br>
Das Konto ist persönlich und darf nicht weitergegeben werden. Fremde Konten dürfen nicht eingesehen oder verändert werden.<br>
Die KI kann sich irren. Prüfe Noten, Termine und Hausaufgaben vor wichtigen Entscheidungen immer im Original.<br>
Die KI hilft beim Lernen, erledigt aber keine Prüfungen und ersetzt keine Lehrkraft. Nutze sie nicht, um Aufgaben zu täuschen, wo dies verboten ist.<br>
Bilderzeugung ist nur für schulische Zwecke gedacht. Bitte erzeuge keine beleidigenden, verletzenden oder rechtswidrigen Inhalte.<br>
Verfügbarkeit und Vollständigkeit der Funktionen werden nicht garantiert. Bei Missbrauch kann der Zugang gesperrt werden.<br><br>
Stand: Dezember 2026
</div>`));
function addLegalFoot(){
  const m=document.querySelector("main");if(!m||m.querySelector(".legalF"))return;
  m.insertAdjacentHTML("beforeend",'<div class="legalF">marc5us Schule · <button data-a="legal">Datenschutz &amp; Nutzungshinweise</button></div>');
}
/* ---------- KI-Tipps zu den Noten ---------- */
async function aiTipsLoad(){
  const box=$("#aiTips");if(!box||!user)return;
  const ctx=chatContext();
  const sig=JSON.stringify(ctx.faecher.map(f=>({f:f.fach,n:f.noten.map(x=>x.note)})));
  const day=new Date().toLocaleDateString("de-DE");
  const head="<h3>✨ KI-Tipps für dich</h3>";
  const render=(tips,hint)=>{box.innerHTML=head+tips.map(t=>`<div class="tip"><span>${esc(t)}</span></div>`).join("")+(hint?`<div class="sub" style="margin-top:8px">${esc(hint)}</div>`:"")};
  let c=null;try{c=JSON.parse(localStorage.getItem("marc5us_ai_tips")||"null")}catch(e){}
  if(c&&c.sig===sig&&c.day===day){render(c.tips,"Wird einmal am Tag neu erstellt, sobald sich deine Noten ändern.");return}
  if(!ctx.faecher.some(f=>f.noten.length)){box.innerHTML=head+'<div class="sub">Trag Noten ein, dann gibt es hier passende Tipps.</div>';return}
  box.innerHTML=head+'<div class="sub">Tipps werden erstellt …</div>';
  try{
    const tok=await user.getIdToken();
    const r=await fetch(CHAT_URL,{method:"POST",headers:{"content-type":"application/json",authorization:"Bearer "+tok},body:JSON.stringify({mode:"tips",context:ctx})});
    const j=await r.json().catch(()=>({}));
    if(!r.ok||!Array.isArray(j.tips))throw new Error(j.error||"Tipps gerade nicht verfügbar");
    localStorage.setItem("marc5us_ai_tips",JSON.stringify({sig,day,tips:j.tips}));
    render(j.tips,"Wird einmal am Tag neu erstellt, sobald sich deine Noten ändern.");
  }catch(e){box.innerHTML=head+'<div class="sub">'+esc(e.message||"Tipps gerade nicht verfügbar")+"</div>"}
}
/* ---------- marc5us-AI Menü ---------- */
const aiUsed=()=>localStorage.getItem("marc5us_ai_used")==="1";
const markAiUsed=()=>{try{localStorage.setItem("marc5us_ai_used","1")}catch(e){}};
A.ai=()=>open(()=>sheet(hdr("marc5us-AI","Was möchtest du tun?")+
  '<div style="display:flex;flex-direction:column;gap:12px;margin-top:6px">'
  +'<button class="aiOpt" data-a="exercise"><b>📝 Übungsblatt erstellen</b><small>Aufgaben und Lösungen als PDF</small></button>'
  +'<button class="aiOpt" data-a="chat"><b>💬 marc5us-AI fragen</b><small>Noten, Fächer und Hausaufgaben abfragen</small></button>'
  +'</div>'));
A.recap=()=>openRecap();
A.recapOpen=()=>{close();openRecap()};
let __jsPdfP=null;
function loadJsPdf(){
  if(window.jspdf)return Promise.resolve(window.jspdf.jsPDF);
  if(!__jsPdfP)__jsPdfP=new Promise((res,rej)=>{const sc=document.createElement("script");sc.src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";sc.onload=()=>res(window.jspdf.jsPDF);sc.onerror=()=>{__jsPdfP=null;rej(new Error("jspdf"))};document.head.appendChild(sc)});
  return __jsPdfP;
}
const xpdfList=()=>allCal().filter(e=>e.type==="Klassenarbeit");
A.xpdf=()=>{
  loadJsPdf().catch(()=>{});
  const items=xpdfList().map(e=>`<div class="xev" style="text-align:left;margin-bottom:10px"><b>${dlDate(e.date)}</b>${e.stunde?" · "+esc(e.stunde):""}<br><span>${esc(subName(e.subject))||"Ohne Fach"}</span>${e.title?`<br><small class="sub">${esc(e.title)}</small>`:""}</div>`).join("")||'<div class="sub">Keine Klassenarbeiten eingetragen</div>';
  open(()=>sheet(hdr("Klassenarbeiten","Als PDF speichern oder teilen")+`<div style="text-align:left">${items}</div><div class="row" style="margin-top:14px"><button class="btn w" data-a="xpdfSave">📄 PDF speichern / teilen</button><button class="btn w sec" data-a="close">← Zurück</button></div>`));
};
const LOGO_RED_SVG="<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<svg id=\"Ebene_1\" data-name=\"Ebene 1\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1749.51 403.93\" xmlns:bx=\"https://boxy-svg.com\" width=\"1749.51px\" height=\"403.93px\"><defs><style>\n      .cls-1 {\n        fill-rule: evenodd;\n        stroke: #000;\n        stroke-linejoin: round;\n        stroke-width: .25px;\n      }\n    </style><bx:export><bx:file format=\"svg\" path=\"Unbetitelt.svg\"/></bx:export></defs><path d=\"M356.18,34.51l-44.84,286.69h-69.54l-25.08-34.38,28.5-183.53h-11.78l-34.2,217.92h-61.94l-25.08-34.38,28.5-183.53h-11.78l-34.2,217.92H25.2L.12,286.81,44.96.12h286.14l25.08,34.39ZM320.46,10.44H52.18L10.38,276.93h52.06L96.26,59.01h60.42l-34.2,217.92h44.46l33.82-217.92h60.42l-34.2,217.92h52.06L320.46,10.44Z\"/><path d=\"M585.32,34.51l-44.46,286.69h-69.92l-25.08-34.38,11.78-74.36h-38l-17.1,108.74h-69.54l-25.08-34.38L352.76.12h207.48l25.08,34.39ZM549.98,10.44h-190l-41.8,266.49h52.06l17.1-109.17h85.88l-16.72,109.17h51.68L549.98,10.44ZM490.32,59.01l-9.5,60.17h-85.88l9.12-60.17h86.26ZM474.74,103.28h-38l-1.14,6.02h38l1.14-6.02Z\"/><path d=\"M814.45,34.51l-27.74,177.94h-15.2v108.74h-69.54l-25.08-34.38v-74.36h-28.12l-17.1,108.74h-69.54l-25.08-34.38L581.89.12h207.48l25.08,34.39ZM779.11,10.44h-190l-41.8,266.49h52.06l17.1-109.17h69.16v109.17h52.06v-109.17h16.72l24.7-157.31ZM719.45,59.01l-9.5,60.17h-85.88l9.12-60.17h86.26ZM703.87,103.28h-38l-1.14,6.02h38l1.14-6.02Z\" style=\"\"/><path d=\"M1018.12,23.39l-10.64,79.89h-112.48l-17.86,114.76h82.08l25.08,34.39-10.64,68.77h-182.4l-25.08-34.38L811.03.12h182.4l24.7,23.27ZM982.78,10.44h-164.54l-41.8,266.49h164.92l7.6-49h-112.86l26.22-168.92h112.86l7.6-48.57Z\"/><path class=\"cls-1\" d=\"M1048.18.12h701.2v58.53h-640.24v61.19h49.25c36.49,2.83,73.07,16.19,98.03,43.86,49.44,54.81,40.75,148.06-10.27,198.81-23.54,23.41-55.23,36.75-87.77,41.29H.12v-55.63h1102.51c20.79.02,41.06.52,61.28-4.91,22.23-5.97,42.1-21.46,52.85-41.89,17.61-33.48,12.52-81.74-18.93-105.28-24.03-17.99-53.38-18.71-82.19-18.64h-67.46V.12Z\" style=\"fill: rgb(165, 0, 0);\"/><g><path d=\"M1541.22,117.78l-40.39,286.02h-188.83l-22.78-34.31,40.74-286.02h63.17l22.79,34.31-25.89,183.1h34.52l30.72-217.41h63.17l22.78,34.31ZM1509.11,93.77h-47.29l-30.72,216.98h-78.36l30.72-216.98h-46.95l-37.97,265.87h172.61l37.97-265.87Z\"/><path d=\"M1749.38,117.78l-9.67,68.61h-125.31l-1.04,6h98.04l22.44,34.31-24.86,177.1h-188.83l-22.78-34.31,9.67-68.61h125.66l.69-5.57h-97.7l-22.78-34.31,25.2-177.53h188.49l22.78,34.31ZM1717.28,93.77h-172.61l-22.44,156.95h125.31l-8.29,60.03h-125.66l-6.9,48.88h172.61l22.44-157.38h-125.31l8.29-60.03h125.66l6.9-48.46Z\"/></g></svg>";
let __logoP=null;
function pdfLogo(){
  if(!__logoP)__logoP=new Promise((res,rej)=>{
    const url=URL.createObjectURL(new Blob([LOGO_RED_SVG],{type:"image/svg+xml"}));
    const img=new Image();
    img.onload=()=>{const c=document.createElement("canvas");c.width=1750*2;c.height=Math.round(1750*2*403.93/1749.51);c.getContext("2d").drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);res(c.toDataURL("image/png"))};
    img.onerror=()=>{URL.revokeObjectURL(url);rej(new Error("logo"))};
    img.src=url;
  });
  return __logoP;
}
async function buildTestsPdf(list,name){
  const JsPDF=await loadJsPdf();
  const doc=new JsPDF({unit:"mm",format:"a4"});
  const W=210,H=297,M=18,maxW=W-2*M;
  const RED=[165,0,0],INK=[17,24,39],MUTED=[110,118,130],LINE=[205,208,214];
  let logo=null;try{logo=await pdfLogo()}catch(e){}
  const top=(first)=>{
    doc.setFillColor(...RED);doc.rect(0,0,W,3,"F");
    if(first){
      if(logo)doc.addImage(logo,"PNG",M,12,46,46*403.93/1749.51);
      doc.setFont("helvetica","bold");doc.setFontSize(22);doc.setTextColor(...INK);
      const title=name?"Klassenarbeiten von "+name:"Klassenarbeiten";
      doc.setFontSize(name?16:22);doc.text(title,W-M,22,{align:"right"});
      doc.setFont("helvetica","normal");doc.setFontSize(9);doc.setTextColor(...MUTED);
      doc.text("Übersicht · Erstellt für "+(NAME()||""),W-M,29,{align:"right"});
      doc.text(new Date().toLocaleDateString("de-DE"),W-M,34,{align:"right"});
      doc.setDrawColor(...LINE);doc.line(M,40,W-M,40);
    }else{
      doc.setFont("helvetica","bold");doc.setFontSize(10);doc.setTextColor(...INK);
      doc.text("Klassenarbeiten",M,14);
      doc.setDrawColor(...LINE);doc.line(M,18,W-M,18);
    }
  };
  top(true);
  let y=50;
  // Kalender: Monate mit Klassenarbeiten, Prüfungstage rot markiert
  const marks={};list.forEach(e=>{if(e.date)marks[String(e.date).slice(0,10)]=true});
  const months=[...new Set(list.filter(e=>e.date).map(e=>String(e.date).slice(0,7)))].sort().slice(0,4);
  const drawMonth=(x,yy,w,ym)=>{
    const [Y,Mo]=ym.split("-").map(Number);const first=new Date(Y,Mo-1,1);const days=new Date(Y,Mo,0).getDate();
    const sd=(first.getDay()+6)%7,cw=w/7,rh=7;
    doc.setFont("helvetica","bold");doc.setFontSize(9);doc.setTextColor(...INK);
    doc.text(first.toLocaleDateString("de-DE",{month:"long",year:"numeric"}),x,yy);
    ["Mo","Di","Mi","Do","Fr","Sa","So"].forEach((d,i)=>{doc.setFont("helvetica","normal");doc.setFontSize(7);doc.setTextColor(...MUTED);doc.text(d,x+i*cw+cw/2,yy+6,{align:"center"})});
    for(let d=1;d<=days;d++){
      const idx=sd+d-1,r=Math.floor(idx/7),c=idx%7,cx=x+c*cw,cy=yy+12+r*rh;
      const key=ym+"-"+String(d).padStart(2,"0");const mk=!!marks[key];
      if(mk){doc.setFillColor(...RED);doc.roundedRect(cx+0.6,cy-4.4,cw-1.2,rh-0.8,1,1,"F");}
      doc.setFont("helvetica",mk?"bold":"normal");doc.setFontSize(7.5);doc.setTextColor(...(mk?[255,255,255]:INK));
      doc.text(String(d),cx+cw/2,cy,{align:"center"});
    }
  };
  if(months.length){
    const half=(maxW-4)/2,rowH=60;
    months.forEach((ym,i)=>{const col=i%2,row=Math.floor(i/2);const x=M+col*(half+4);
      const yy=y+row*rowH;drawMonth(x,yy,half,ym);});
    y+=Math.ceil(months.length/2)*rowH+4;
  }
  if(!list.length){doc.setFontSize(12);doc.setTextColor(...INK);doc.text("Keine Klassenarbeiten eingetragen",M,y+6);}
  y+=0;
  list.forEach((e,idx)=>{
    const head=dlDate(e.date)+(e.stunde?"  ·  "+e.stunde:"");
    const sub=subName(e.subject)||"Ohne Fach";
    doc.setFont("helvetica","normal");doc.setFontSize(10);
    const tl=e.title?doc.splitTextToSize(e.title,maxW-18):[];
    const h=20+tl.length*5+2*9+6;
    if(y+h>H-22){doc.addPage();top(false);y=26;}
    doc.setFillColor(255,255,255);doc.setDrawColor(...LINE);doc.roundedRect(M,y,maxW,h,3,3,"FD");
    doc.setFillColor(...RED);doc.circle(M+8,y+9,3.6,"F");
    doc.setFont("helvetica","bold");doc.setFontSize(9);doc.setTextColor(255,255,255);doc.text(String(idx+1),M+8,y+10.4,{align:"center"});
    doc.setFont("helvetica","bold");doc.setFontSize(12);doc.setTextColor(...INK);doc.text(sub,M+16,y+10);
    doc.setFont("helvetica","normal");doc.setFontSize(10);doc.setTextColor(...MUTED);doc.text(head,M+16,y+16);
    let ty=y+22;
    doc.setTextColor(...INK);tl.forEach(l=>{doc.text(l,M+16,ty);ty+=5});
    const ly=y+h-9;
    doc.setDrawColor(...LINE);doc.line(M+16,ly-9,W-M-6,ly-9);doc.line(M+16,ly,W-M-6,ly);
    y+=h+6;
  });
  const n=doc.internal.getNumberOfPages();
  for(let k=1;k<=n;k++){
    doc.setPage(k);
    doc.setDrawColor(...LINE);doc.line(M,H-16,W-M,H-16);
    doc.setFont("helvetica","normal");doc.setFontSize(8.5);doc.setTextColor(...MUTED);
    doc.text("© marc5us Schule 2026",M,H-10);
    doc.text("Seite "+k+" von "+n,W-M,H-10,{align:"right"});
  }
  return doc.output("blob");
}
function showPdf(blob,name){
  const url=URL.createObjectURL(blob);
  const ov=document.createElement("div");ov.id="pdfV";
  ov.style.cssText="position:fixed;inset:0;z-index:600;display:flex;flex-direction:column;background:var(--bg);color:var(--tx);padding-top:env(safe-area-inset-top,0px)";
  ov.innerHTML='<div style="display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid rgba(127,140,165,.25)"><b style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(name.replace(".pdf",""))+'</b><button id="pdfOpen" class="btn" style="padding:8px 12px">Öffnen</button><button id="pdfShare" class="btn" style="padding:8px 12px">Teilen</button><button id="pdfX" aria-label="Schließen" style="background:none;border:0;color:var(--tx);font-size:28px;line-height:1;cursor:pointer;padding:2px 8px">✕</button></div><iframe id="pdfFrame" src="'+url+'#zoom=page-width" style="flex:1;border:0;width:100%;background:#fff;touch-action:pan-x pan-y pinch-zoom"></iframe>';
  document.body.appendChild(ov);
  const close=()=>{ov.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)};
  ov.querySelector("#pdfX").onclick=close;
  ov.querySelector("#pdfShare").onclick=()=>exShare(blob,name);
  ov.querySelector("#pdfOpen").onclick=()=>{const w=window.open(url,"_blank");if(!w)toast("Bitte Pop-ups erlauben oder Teilen nutzen")};
}
A.xpdfSave=async()=>{
  const nm=(S.profile?.name||"").trim();const fname=nm?`Klassenarbeiten (${nm}).pdf`:"Klassenarbeiten.pdf";
  try{const blob=await buildTestsPdf(xpdfList(),nm);showPdf(blob,fname)}
  catch(err){if(err&&err.name==="AbortError")return;toast("PDF konnte nicht erstellt werden")}
};
A.xtheme=()=>{const oldLight=document.documentElement.dataset.theme==="light";window.xSetTheme(!oldLight);
  open(()=>sheet(`<div class="hd"><div><h2>${oldLight?"🌙 Dark Mode":"☀️ Light Mode"} aktiviert</h2><div class="sub">Neustart der App erforderlich</div></div><button class="x" data-a="close">✕</button></div>
    <div class="sub" style="margin:8px 0 14px;text-align:left">Damit die Änderung wirksam wird, bitte die App einmal schließen und neu öffnen. Im Browser reicht „Seite neu laden“ (F5 am PC, oder den Button unten).</div>
    <div style="display:flex;flex-direction:column;gap:10px">
      <button class="btn w" data-a="appClose">⟳ Seite neu laden</button>
      <button class="btn" data-a="themeUndo" style="background:var(--glass-2);color:var(--tx);box-shadow:none;border:1px solid var(--gbd)">↶ Rückgängig</button>
    </div>`));
  window.__themeOld=oldLight;};
A.appClose=()=>{location.reload()};
A.themeUndo=()=>{window.xSetTheme(!!window.__themeOld);document.querySelector('[data-a="close"]')?.click();toast("Änderung rückgängig gemacht")};
A.xxmas=()=>window.xSetXmas(!document.documentElement.classList.contains("xmas"));

/* ---------- 3.7.0 ---------- */
const svg=p=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const IC={edit:svg('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/>').replace(/22/g,"18"),del:svg('<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>').replace(/22/g,"18"),
nav:{home:'<path d="M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/>',subs:'<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM4 19a2 2 0 012-2h13"/>',plan:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',tips:'<path d="M3 20h18M6 16v-5M12 16V6M18 16v-8"/>',me:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/>'}};
document.querySelectorAll("nav button").forEach(b=>{if(IC.nav[b.dataset.id])b.querySelector("i").innerHTML=svg(IC.nav[b.dataset.id])});
function clean(h){return String(h).replace(/✏\uFE0F?<\/button>/g,IC.edit+"</button>").replace(/🗑\uFE0F?<\/button>/g,IC.del+"</button>").replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{2712}\u{2714}\u{2716}-\u{27BF}\u{FE0F}]\s?/gu,"")}
const _home=home;home=function(){return _home().replace(/<div class="big"><small>(.*?)<\/small>/g,'<small class="hl">$1</small><div class="big">')};

/* Kalender: Monatsansicht */
let cM=new Date(),cS="";
const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const TC={Klassenarbeit:"var(--pr)",Zeugnis:"#d9a441",Zwischenbericht:"#8b6fd6",Sonstiges:"var(--mu)"},evCol=e=>D().subjects?.[e.subject]?.color||TC[e.type]||"var(--pr)";
const HOL_SCHUL={
  BW:[["Osterferien","2026-03-30","2026-04-11"],["Pfingstferien","2026-05-26","2026-06-05"],["Sommerferien","2026-07-30","2026-09-12"],["Herbstferien","2026-10-26","2026-10-30"],["Herbstferien","2026-10-31","2026-10-31"],["Weihnachtsferien","2026-12-23","2027-01-09"],["Osterferien","2027-03-25","2027-03-25"],["Osterferien","2027-03-30","2027-04-03"],["Pfingstferien","2027-05-18","2027-05-29"],["Sommerferien","2027-07-29","2027-09-11"]],
  BY:[["Faschingsferien","2026-02-16","2026-02-20"],["Osterferien","2026-03-30","2026-04-10"],["Pfingstferien","2026-05-26","2026-06-05"],["Sommerferien","2026-08-03","2026-09-14"],["Herbstferien","2026-11-02","2026-11-06"],["Weihnachtsferien","2026-12-24","2027-01-08"],["Faschingsferien","2027-02-08","2027-02-12"],["Osterferien","2027-03-22","2027-04-02"],["Pfingstferien","2027-05-18","2027-05-28"],["Sommerferien","2027-08-02","2027-09-13"]],
  BE:[["Winterferien","2026-02-02","2026-02-07"],["Osterferien","2026-03-30","2026-04-10"],["Pfingstferien","2026-05-15","2026-05-15"],["Pfingstferien","2026-05-26","2026-05-26"],["Sommerferien","2026-07-09","2026-08-22"],["Herbstferien","2026-10-19","2026-10-31"],["Weihnachtsferien","2026-12-23","2027-01-02"],["Winterferien","2027-02-01","2027-02-06"],["Osterferien","2027-03-22","2027-04-02"],["Pfingstferien","2027-05-07","2027-05-07"],["Pfingstferien","2027-05-18","2027-05-19"],["Sommerferien","2027-07-01","2027-08-14"]],
  BB:[["Winterferien","2026-02-02","2026-02-07"],["Osterferien","2026-03-30","2026-04-10"],["Pfingstferien","2026-05-15","2026-05-15"],["Pfingstferien","2026-05-26","2026-05-26"],["Sommerferien","2026-07-09","2026-08-22"],["Herbstferien","2026-10-19","2026-10-30"],["Weihnachtsferien","2026-12-23","2027-01-02"],["Winterferien","2027-02-01","2027-02-06"],["Osterferien","2027-03-22","2027-04-03"],["Pfingstferien","2027-05-07","2027-05-07"],["Pfingstferien","2027-05-18","2027-05-18"],["Sommerferien","2027-07-01","2027-08-14"]],
  HB:[["Winterferien","2026-02-02","2026-02-03"],["Osterferien","2026-03-23","2026-04-07"],["Pfingstferien","2026-05-15","2026-05-15"],["Pfingstferien","2026-05-26","2026-05-26"],["Sommerferien","2026-07-02","2026-08-12"],["Herbstferien","2026-10-12","2026-10-24"],["Weihnachtsferien","2026-12-23","2027-01-09"],["Winterferien","2027-02-01","2027-02-02"],["Osterferien","2027-03-22","2027-04-03"],["Pfingstferien","2027-05-07","2027-05-07"],["Pfingstferien","2027-05-18","2027-05-18"],["Sommerferien","2027-07-08","2027-08-18"]],
  HH:[["Winterferien","2026-01-30","2026-01-30"],["Osterferien","2026-03-02","2026-03-13"],["Pfingstferien","2026-05-11","2026-05-15"],["Sommerferien","2026-07-09","2026-08-19"],["Herbstferien","2026-10-19","2026-10-30"],["Weihnachtsferien","2026-12-21","2027-01-01"],["Winterferien","2027-01-29","2027-01-29"],["Osterferien","2027-03-01","2027-03-12"],["Pfingstferien","2027-05-07","2027-05-14"],["Sommerferien","2027-07-01","2027-08-11"]],
  HE:[["Osterferien","2026-03-30","2026-04-10"],["Sommerferien","2026-06-29","2026-08-07"],["Herbstferien","2026-10-05","2026-10-17"],["Weihnachtsferien","2026-12-23","2027-01-12"],["Osterferien","2027-03-22","2027-04-02"],["Sommerferien","2027-06-28","2027-08-06"]],
  MV:[["Winterferien","2026-02-09","2026-02-20"],["Osterferien","2026-03-30","2026-04-08"],["Pfingstferien","2026-05-15","2026-05-15"],["Pfingstferien","2026-05-22","2026-05-26"],["Sommerferien","2026-07-13","2026-08-22"],["Herbstferien","2026-10-15","2026-10-24"],["Weihnachtsferien","2026-12-21","2027-01-02"],["Winterferien","2027-02-08","2027-02-19"],["Osterferien","2027-03-24","2027-04-02"],["Pfingstferien","2027-05-07","2027-05-07"],["Pfingstferien","2027-05-14","2027-05-18"],["Sommerferien","2027-07-05","2027-08-14"]],
  NI:[["Winterferien","2026-02-02","2026-02-03"],["Osterferien","2026-03-23","2026-04-07"],["Pfingstferien","2026-05-15","2026-05-15"],["Pfingstferien","2026-05-26","2026-05-26"],["Sommerferien","2026-07-02","2026-08-12"],["Herbstferien","2026-10-12","2026-10-24"],["Weihnachtsferien","2026-12-23","2027-01-09"],["Winterferien","2027-02-01","2027-02-02"],["Osterferien","2027-03-22","2027-04-03"],["Pfingstferien","2027-05-07","2027-05-07"],["Pfingstferien","2027-05-18","2027-05-18"],["Sommerferien","2027-07-08","2027-08-18"]],
  NW:[["Osterferien","2026-03-30","2026-04-11"],["Pfingstferien","2026-05-26","2026-05-26"],["Sommerferien","2026-07-20","2026-09-01"],["Herbstferien","2026-10-17","2026-10-31"],["Weihnachtsferien","2026-12-23","2027-01-06"],["Osterferien","2027-03-22","2027-04-03"],["Pfingstferien","2027-05-18","2027-05-18"],["Sommerferien","2027-07-19","2027-08-31"]],
  RP:[["Osterferien","2026-03-30","2026-04-10"],["Sommerferien","2026-06-29","2026-08-07"],["Herbstferien","2026-10-05","2026-10-16"],["Weihnachtsferien","2026-12-23","2027-01-08"],["Osterferien","2027-03-22","2027-04-02"],["Sommerferien","2027-06-28","2027-08-06"]],
  SL:[["Winterferien","2026-02-16","2026-02-20"],["Osterferien","2026-04-07","2026-04-17"],["Sommerferien","2026-06-29","2026-08-07"],["Herbstferien","2026-10-05","2026-10-16"],["Weihnachtsferien","2026-12-21","2026-12-31"],["Winterferien","2027-02-08","2027-02-12"],["Osterferien","2027-03-30","2027-04-09"],["Sommerferien","2027-06-28","2027-08-06"]],
  SN:[["Winterferien","2026-02-09","2026-02-21"],["Osterferien","2026-04-03","2026-04-10"],["Pfingstferien","2026-05-15","2026-05-15"],["Sommerferien","2026-07-04","2026-08-14"],["Herbstferien","2026-10-12","2026-10-24"],["Weihnachtsferien","2026-12-23","2027-01-02"],["Winterferien","2027-02-08","2027-02-19"],["Osterferien","2027-03-26","2027-04-02"],["Pfingstferien","2027-05-07","2027-05-07"],["Pfingstferien","2027-05-15","2027-05-18"],["Sommerferien","2027-07-10","2027-08-20"]],
  ST:[["Winterferien","2026-01-31","2026-02-06"],["Osterferien","2026-03-30","2026-04-04"],["Pfingstferien","2026-05-26","2026-05-29"],["Sommerferien","2026-07-04","2026-08-14"],["Herbstferien","2026-10-19","2026-10-30"],["Weihnachtsferien","2026-12-21","2027-01-02"],["Winterferien","2027-02-01","2027-02-06"],["Osterferien","2027-03-22","2027-03-27"],["Pfingstferien","2027-05-15","2027-05-22"],["Sommerferien","2027-07-10","2027-08-20"]],
  SH:[["Winterferien","2026-02-02","2026-02-03"],["Osterferien","2026-03-26","2026-04-10"],["Pfingstferien","2026-05-15","2026-05-15"],["Sommerferien","2026-07-04","2026-08-15"],["Herbstferien","2026-10-12","2026-10-24"],["Weihnachtsferien","2026-12-21","2027-01-06"],["Winterferien","2027-02-01","2027-02-02"],["Osterferien","2027-03-30","2027-04-10"],["Pfingstferien","2027-05-07","2027-05-07"],["Sommerferien","2027-07-03","2027-08-14"]],
  TH:[["Winterferien","2026-02-16","2026-02-21"],["Osterferien","2026-04-07","2026-04-17"],["Pfingstferien","2026-05-15","2026-05-15"],["Sommerferien","2026-07-04","2026-08-14"],["Herbstferien","2026-10-12","2026-10-24"],["Weihnachtsferien","2026-12-23","2027-01-02"],["Winterferien","2027-02-01","2027-02-06"],["Osterferien","2027-03-22","2027-04-03"],["Pfingstferien","2027-05-07","2027-05-07"],["Sommerferien","2027-07-10","2027-08-20"]]
};

/* ---------- Ferien & Feiertage nach Bundesland (aus dem Profil) ---------- */
const BL_CODE={"Baden-Württemberg":"BW","Bayern":"BY","Berlin":"BE","Brandenburg":"BB","Bremen":"HB","Hamburg":"HH","Hessen":"HE","Mecklenburg-Vorpommern":"MV","Niedersachsen":"NI","Nordrhein-Westfalen":"NW","Rheinland-Pfalz":"RP","Saarland":"SL","Sachsen":"SN","Sachsen-Anhalt":"ST","Schleswig-Holstein":"SH","Thüringen":"TH"};
const FER_STY={Faschingsferien:["#38bdf8",["🎭","🎉"]],Winterferien:["#38bdf8",["❄️","⛷️"]],Osterferien:["#84cc16",["🐣","🌷"]],Pfingstferien:["#a78bfa",["🕊️","🌼"]],Sommerferien:["#f59e0b",["☀️","🌊"]],Herbstferien:["#f97316",["🍂","🍁"]],Weihnachtsferien:["#ef4444",["🎄","❄️"]]};
const FEIER_COL="#f43f5e";
const pdD=s=>{const[y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)};
const addD=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
function easterSun(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;return new Date(y,mo-1,da)}
function feiertage(y,bl){
  const E=easterSun(y),F=[],add=(d,n)=>F.push({date:iso(d),name:n});
  add(new Date(y,0,1),"Neujahr");add(new Date(y,4,1),"Tag der Arbeit");add(new Date(y,9,3),"Tag der Deutschen Einheit");
  add(new Date(y,11,25),"1. Weihnachtstag");add(new Date(y,11,26),"2. Weihnachtstag");
  add(addD(E,-2),"Karfreitag");add(addD(E,1),"Ostermontag");add(addD(E,39),"Christi Himmelfahrt");add(addD(E,50),"Pfingstmontag");
  if(["BW","BY","ST"].includes(bl))add(new Date(y,0,6),"Heilige Drei Könige");
  if(["BW","BY","HE","NW","RP","SL"].includes(bl))add(addD(E,60),"Fronleichnam");
  if(["BW","BY","NW","RP","SL"].includes(bl))add(new Date(y,10,1),"Allerheiligen");
  if(["BY","SL"].includes(bl))add(new Date(y,7,15),"Mariä Himmelfahrt");
  if(["BB","HB","HH","MV","NI","SN","ST","SH","TH"].includes(bl))add(new Date(y,9,31),"Reformationstag");
  if(bl==="BE"||(bl==="MV"&&y>=2023))add(new Date(y,2,8),"Internationaler Frauentag");
  if(bl==="TH")add(new Date(y,8,20),"Weltkindertag");
  if(bl==="SN"){let d=new Date(y,10,22);while(d.getDay()!==3)d=addD(d,-1);add(d,"Buß- und Bettag")}
  return F;
}
let _holK=null,_holM={};
const _apiHol={},_apiBusy={},_apiTried={};
// Feiertage: get.api-feiertage.de  |  Schulferien: openholidaysapi.org  (nur API, keine manuellen Daten)
const getJ=async url=>{const c=new AbortController();const t=setTimeout(()=>c.abort(),12000);try{const r=await fetch(url,{signal:c.signal});if(!r.ok)throw new Error("HTTP "+r.status);return await r.json()}finally{clearTimeout(t)}};
async function fetchHol(bl,yrs){
  const feier={},ferien=[],key=String(bl).toLowerCase(),on=v=>v===1||v==="1"||v===true;
  const st={feier:"",ferien:""};
  // Feiertage: je Jahr einzeln abfragen, Bundesland aus den Flags filtern
  st.feierJahre={};st.feierRaw="";
  for(const yr of yrs){
    try{const j=await getJ(`https://get.api-feiertage.de/?years=${yr}`);
      const raw=j.feiertage??j.FEIERTAGE??{};
      const list=Array.isArray(raw)?raw:Object.values(raw);
      let n=0;
      list.forEach(f=>{if(f&&f.date&&(on(f.all_states)||on(f[key]))){feier[String(f.date).slice(0,10)]=f.fname||"Feiertag";n++}});
      st.feierJahre[yr]=list.length?`${n}`:"leer";
      if(!list.length&&!st.feierRaw)st.feierRaw=JSON.stringify(j).slice(0,140);
    }catch(e){st.feierJahre[yr]="Fehler";st.feierRaw=st.feierRaw||e.message}
  }
  st.feier=Object.values(st.feierJahre).some(v=>v!=="leer"&&v!=="Fehler")?"ok":"leer";
  // Schulferien: je Jahr einzeln (der Zeitraum darf nicht zu lang sein)
  for(const yr of yrs){
    try{const arr=await getJ(`https://openholidaysapi.org/SchoolHolidays?countryIsoCode=DE&subdivisionCode=DE-${bl}&validFrom=${yr}-01-01&validTo=${yr}-12-31&languageIsoCode=DE`);
      (Array.isArray(arr)?arr:[]).forEach(f=>{const nm=(f.name||[]).find(x=>x.language==="DE")||(f.name||[])[0];ferien.push({n:nm?nm.text:"Ferien",a:String(f.startDate).slice(0,10),b:String(f.endDate).slice(0,10)})});
      st.ferien="ok";
    }catch(e){st.ferien=st.ferien||("Fehler: "+e.message)}
  }
  return {feier,ferien,st};
}
async function loadApiHol(bl){
  if(!bl||_apiBusy[bl])return;_apiBusy[bl]=1;
  const y=new Date().getFullYear(),ck="marc5us_hol_"+bl;
  // Zuletzt erfolgreich geladene Daten sofort anzeigen (auch offline / bei API-Ausfall)
  if(!_apiHol[bl]){try{const c=JSON.parse(localStorage.getItem(ck)||"null");if(c&&c.feier&&c.ferien)_apiHol[bl]={feier:c.feier,ferien:c.ferien,st:{...(c.st||{}),cached:true}}}catch(e){}}
  const r=await fetchHol(bl,[y-1,y,y+1,y+2,y+3]);
  console.log("Kalender-Daten",bl,r.st,Object.keys(r.feier).length,r.ferien.length);
  if(Object.keys(r.feier).length||r.ferien.length){
    _apiHol[bl]=r;
    try{localStorage.setItem(ck,JSON.stringify({feier:r.feier,ferien:r.ferien,st:r.st}))}catch(e){}
  }
  _apiBusy[bl]=0;_holK=null;
  if(document.querySelector(".cnav")){document.querySelector('[data-a="close"]')?.click();setTimeout(()=>A.calendar&&A.calendar(),80)}
}
A.holReload=()=>{const bl=BL_CODE[S?.profile?.bundesland]||"";if(!bl)return;delete _apiHol[bl];_apiBusy[bl]=0;_apiTried[bl]=0;_holK=null;loadApiHol(bl)};
function mapFrom(data,opts){
  const m={};
  if(opts.feier)for(const [date,name] of Object.entries(data.feier||{}))(m[date]??={}).feier=name;
  if(opts.ferien)for(const f of data.ferien||[]){for(let d=pdD(f.a),e=pdD(f.b);d<=e;d=addD(d,1)){(m[iso(d)]??={}).ferien=f.n}}
  return m;
}
function holMap(){
  const bl=BL_CODE[S?.profile?.bundesland]||"";
  if(_holK===bl)return _holM;
  const api=_apiHol[bl];
  if(bl&&!api&&!_apiTried[bl]){_apiTried[bl]=1;loadApiHol(bl)}
  _holK=bl;_holM=api?mapFrom(api,{feier:true,ferien:true}):{};
  return _holM;
}
const holOn=d=>holMap()[iso(d)]||{};
function ferienInfo(d){
  const h=holOn(d);if(!h.ferien)return null;
  let s=d,e=d;
  while(holOn(addD(s,-1)).ferien===h.ferien)s=addD(s,-1);
  while(holOn(addD(e,1)).ferien===h.ferien)e=addD(e,1);
  const[c,emo]=FER_STY[h.ferien]||["#f59e0b",["🌞","🌊"]];
  return{name:h.ferien,start:s,end:e,c,emo};
}
function nextSchultag(d){
  let n=addD(d,1);
  for(let i=0;i<400;i++){const h=holOn(n);if(n.getDay()>0&&n.getDay()<6&&!h.ferien&&!h.feier)return n;n=addD(n,1)}
  return null;
}
const dtxt=d=>d.toLocaleDateString("de-DE",{weekday:"long",day:"numeric",month:"long"});
function holHero(hero,heroC){
  const now=new Date(),f=ferienInfo(now),ft=holOn(now).feier;
  if(f){
    const nx=nextSchultag(f.end);
    return `<div class="c hero holHero" style="--c:${f.c};--on:#fff"><div class="holEmo">${f.emo.map(e=>`<span>${e}</span>`).join("")}</div><small>Ferien bis ${esc(dtxt(f.end))}</small><div class="big holTxt">Schöne ${esc(f.name)}!</div><div class="sub" style="color:#fffd">${nx?`Nächster Schultag: ${esc(dtxt(nx))}`:"Bald geht es wieder los"} ✨</div></div>`;
  }
  if(ft){
    const nx=nextSchultag(now);
    return `<div class="c hero holHero" style="--c:${FEIER_COL};--on:#fff"><div class="holEmo"><span>🎉</span></div><small>Heute · Feiertag</small><div class="big holTxt">${esc(ft)}</div><div class="sub" style="color:#fffd">Schönen freien Tag!${nx?` Nächster Schultag: ${esc(dtxt(nx))}`:""}</div></div>`;
  }
  return `<div class="c hero" style="--c:${esc(heroC)};--on:${ink(heroC)};--onL:${heroInk(heroC,"l")};--onD:${heroInk(heroC,"d")}">${hero}</div>`;
}
function holChips(ds){
  if(!ds)return"";
  const h=holOn(pdD(ds));let o="";
  if(h.feier)o+=`<div class="xev" style="--c:${FEIER_COL}"><b>🎉 Feiertag</b><br><small>${esc(h.feier)}</small></div>`;
  if(h.ferien){const f=FER_STY[h.ferien]||["#f59e0b",["🌞"]];o+=`<div class="xev" style="--c:${f[0]}"><b>${f[1][0]} ${esc(h.ferien)}</b><br><small>Schulfrei</small></div>`}
  return o;
}
function holHint(){
  const b=S?.profile?.bundesland;
  const bl=BL_CODE[b]||"";
  const api=_apiHol[bl];
  const stTxt=x=>x==="ok"?"✓":"✗ "+(x||"");
  const info=api?`<br><small style="opacity:.75">Feiertage ${stTxt(api.st.feier)} (${Object.keys(api.feier).length}) · Ferien ${stTxt(api.st.ferien)} (${api.ferien.length})</small><br><button class="btn sec" data-a="holReload" style="margin-top:8px;padding:6px 12px">↻ Neu laden</button>`:(bl?`<br><small style="opacity:.75">Daten werden geladen …</small>`:"");
  // Feiertage des angezeigten Monats als Liste (zur Kontrolle)
  const mo=(typeof cM!=="undefined"&&cM)?cM:new Date();
  const pre=mo.getFullYear()+"-"+String(mo.getMonth()+1).padStart(2,"0");
  const hm=Object.entries(holMap()).filter(([k,v])=>k.startsWith(pre)&&v.feier).sort(([a],[b])=>a<b?-1:1);
  const fl=hm.length?`<br><small style="opacity:.85">Feiertage in diesem Monat: ${hm.map(([k,v])=>k.slice(8)+". "+esc(v.feier)).join(" · ")}</small>`:(api?`<br><small style="opacity:.6">Keine Feiertage in diesem Monat</small>`:"");
  return `<div class="sub" style="margin-top:10px;text-align:center">${b?`Ferien und Feiertage für ${esc(b)}. Änderbar unter Profil → Schule.`:"Wähle dein Bundesland unter Profil → Schule, dann erscheinen Ferien und Feiertage."}${info}${fl}</div>`;
}

function calSheet(){
  const y=cM.getFullYear(),m=cM.getMonth(),off=(new Date(y,m,1).getDay()+6)%7,n=new Date(y,m+1,0).getDate(),ev=allCal(),td=iso(new Date());
  let c="<div></div>".repeat(off);
  for(let d=1;d<=n;d++){const k=iso(new Date(y,m,d)),es=ev.filter(e=>e.date===k);
    const hh=holOn(new Date(y,m,d));c+=`<button class="cd${k===td?" t":""}${k===cS?" s":""}${hh.feier?" feier":hh.ferien?" fer":""}" style="${hh.ferien?"--hc:"+((FER_STY[hh.ferien]||["#f59e0b"])[0]):""}" data-a="calday" data-id="${k}"><span>${d}</span><span class="dots">${es.slice(0,3).map(e=>`<i style="--c:${evCol(e)}"></i>`).join("")}</span></button>`}
  sheet(`<div class="hd"><h2>Kalender</h2><button class="x" data-a="close">✕</button></div>
  <div class="cnav"><button class="x" data-a="calprev">‹</button><b>${cM.toLocaleDateString("de-DE",{month:"long",year:"numeric"})}</b><button class="x" data-a="calnext">›</button></div>
  <div class="mg wk">${["Mo","Di","Mi","Do","Fr","Sa","So"].map(d=>`<small>${d}</small>`).join("")}</div><div class="mg">${c}</div>${holHint()}
  <div class="row" style="margin:16px 0 8px"><b style="flex:1 1 100%;text-align:left">${cS?dlDate(cS):"Tag wählen"}</b><button class="btn" data-a="addev" data-id="${cS}">Eintrag hinzufügen</button><button class="btn sec" data-a="xpdf">PDF</button><button class="btn sec" data-a="holpdf">Ferien-PDF</button></div>
  <div class="xcal">${holChips(cS)}${ev.filter(e=>e.date===cS).map(e=>`<div class="xev" data-a="det" data-id="ev|${e.src}|${e.id}" style="--c:${evCol(e)}"><b>${esc(e.type)}</b>${e.stunde?" · "+esc(e.stunde):""}<br><small>${esc(subName(e.subject))}${e.title?" – "+esc(e.title):""}</small></div>`).join("")||(holChips(cS)?"":'<div class="sub">Keine Einträge an diesem Tag.</div>')}</div>`)}
A.calendar=()=>{cM=new Date();cS=iso(cM);open(calSheet)};A.calback=()=>open(calSheet);
A.calprev=()=>{cM=new Date(cM.getFullYear(),cM.getMonth()-1,1);calSheet()};A.calnext=()=>{cM=new Date(cM.getFullYear(),cM.getMonth()+1,1);calSheet()};
A.calday=k=>{cS=k;calSheet()};A.addev=d=>open(()=>sheet(evForm({date:d||""})));

/* Details */
const kv=(k,v)=>v?`<div class="kv"><span>${k}</span><b>${v}</b></div>`:"";
const hdr=(h,s="")=>`<div class="hd"><div><h2>${h}</h2><div class="sub">${s}</div></div><button class="x" data-a="close">✕</button></div>`;
A.hwtog=id=>{const[s,h]=id.split("|");set(P(`subjects/${s}/homeworkHistory/${h}/done`),!D().subjects[s].homeworkHistory[h].done).catch(fail)};
A.det=id=>{const[t,a,b]=id.split("|");open(()=>{const sj=x=>D().subjects?.[x];
  if(t==="test"||t==="ev"){const src=t==="test"?"test":a,eid=t==="test"?a:b,e=allCal().find(x=>x.src===src&&x.id===eid);if(!e)return close();
    const s=sj(e.subject),d=Math.round((new Date(e.date)-new Date(iso(new Date())))/864e5);
    const isT=e.src==="test";const dif=isT&&e.actual&&e.wish?e.actual-e.wish:null;const tipT=dif==null?"":(dif<=0?"Wunschnote erreicht oder übertroffen. Weiter so.":dif<=1?"Knapp daneben. Wiederhole die Themen kurz vor der nächsten Arbeit.":"Deutlich unter deinem Ziel. Plane für die nächste Arbeit mehrere feste Lerneinheiten ein und frag bei Unklarheiten nach.");const actBox=isT?`<h3 style="margin:14px 0 6px">Ergebnis</h3>`+kv("Wunschnote",e.wish?pill(e.wish):"–")+kv("Tatsächliche Note",e.actual?pill(e.actual):"–")+`<div class="li" style="border:0;display:block"><label class="sub">Note eintragen, sobald du sie hast</label><select id="ta_v" style="margin:6px 0">${[1,1.3,1.5,1.7,2,2.3,2.5,2.7,3,3.3,3.5,3.7,4,4.3,4.5,4.7,5,5.3,5.5,5.7,6].map(v=>`<option value="${v}" ${e.actual===v?"selected":""}>${v.toFixed(1).replace(".",",")}</option>`).join("")}</select><button class="btn w" data-a="saveactual" data-id="${e.id}">Note speichern</button></div>`+(tipT?`<div class="tipL">💡 ${tipT}</div>`:""):"";return sheet(hdr(esc(e.type),esc(s?.name||""))+kv("Datum",dlDate(e.date))+kv("Stunde",esc(e.stunde))+kv("Thema",esc(e.title))+kv("Fachschnitt",s&&avg(s)!=null?pill(avg(s)):"")+kv("Zeitraum",d<0?"vorbei":cdTxt(d))+actBox+`<div class="row" style="margin-top:16px"><button class="btn" data-a="editev" data-id="${e.src}|${e.id}">Bearbeiten</button><button class="btn d" data-a="delev" data-id="${e.src}|${e.id}">Löschen</button></div>`)}
  if(t==="hw"){const s=sj(a),x=s?.homeworkHistory?.[b];if(!x)return close();
    return sheet(hdr(esc(s.name),"Hausaufgabe")+kv("Aufgabe",esc(x.task))+kv("Fällig",x.dueDate?dlDate(x.dueDate):"")+kv("Status",x.done?"Erledigt":"Offen")+`<div class="row" style="margin-top:16px"><button class="btn" data-a="hwEdit" data-id="${a}|${b}">✏️ Bearbeiten</button><button class="btn" data-a="hwtog" data-id="${a}|${b}">${x.done?"Als offen markieren":"Als erledigt markieren"}</button><button class="btn sec" data-a="sub" data-id="${a}">Zum Fach</button></div>`)}
  if(t==="gr"){const s=sj(a),g=s?.grades?.[b];if(!g)return close();
    return sheet(hdr(esc(g.name),esc(s.name))+kv("Note",pill(g.value))+kv("Art",g.category==="sa"?"Schulaufgabe":"Kleiner Nachweis")+kv("Gewicht","×"+(g.weight||1))+kv("Datum",g.date?dlDate(g.date):"")+kv("Fachschnitt",pill(avg(s)))+`<div class="row" style="margin-top:16px"><button class="btn" data-a="grEdit" data-id="${a}|${b}">✏️ Bearbeiten</button><button class="btn d" data-a="grDel" data-id="${a}|${b}">🗑 Löschen</button></div><div class="row" style="margin-top:8px"><button class="btn sec" data-a="sub" data-id="${a}">Zum Fach</button></div>`)}
  if(t==="les"){const c=cell(a,b),s=sj(c?.s),r=gridRows().find(x=>x.t==="les"&&String(x.n)===b),nt=upTests().find(x=>x.subject===c?.s);if(!s)return close();
    return sheet(hdr(esc(s.name),DN[DK.indexOf(a)-1]+", "+b+". Stunde")+kv("Zeit",r?.s?esc(r.s)+"–"+esc(r.e):"")+kv("Raum",esc(c.r||""))+kv("Mitnehmen",esc(s.materials||""))+kv("Fachschnitt",avg(s)!=null?pill(avg(s)):"")+kv("Nächste Arbeit",nt?cdTxt(nt.days):"")+`<div class="row" style="margin-top:16px"><button class="btn" data-a="cell" data-id="${a}_${b}">✏️ Fach &amp; Raum ändern</button><button class="btn sec" data-a="grid">⏱ Zeitraster</button></div><div class="row" style="margin-top:8px"><button class="btn sec" data-a="sub" data-id="${c.s}">Zum Fach</button></div>`)}
  close()})};


/* ---------- Ferien- & Feiertagskalender als PDF (marc5us-Stil) ---------- */
function hex2rgb(h){h=String(h||"#f59e0b").replace("#","");if(h.length===3)h=h.split("").map(c=>c+c).join("");const n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255]}
async function buildHolPdf(year,blName,opts,data){
  const JsPDF=await loadJsPdf();
  const doc=new JsPDF({unit:"mm",format:"a4"});
  const W=210,H=297,M=18,maxW=W-2*M;
  const RED=[165,0,0],INK=[17,24,39],MUTED=[110,118,130],LINE=[205,208,214];
  const bl=blName||"";
  const map=mapFrom(data,opts);
  let logo=null;try{logo=await pdfLogo()}catch(e){}
  doc.setFillColor(...RED);doc.rect(0,0,W,3,"F");
  if(logo)doc.addImage(logo,"PNG",M,12,46,46*403.93/1749.51);
  doc.setFont("helvetica","bold");doc.setFontSize(18);doc.setTextColor(...INK);
  doc.text("Ferien & Feiertage "+year,W-M,20,{align:"right"});
  doc.setFont("helvetica","normal");doc.setFontSize(9);doc.setTextColor(...MUTED);
  doc.text(bl||"Bundesland nicht gewählt",W-M,27,{align:"right"});
  doc.text("Erstellt für "+(NAME()||"")+" · "+new Date().toLocaleDateString("de-DE"),W-M,32,{align:"right"});
  doc.setDrawColor(...LINE);doc.line(M,40,W-M,40);
  const cw=(maxW-8)/3,rh=4.6,y0=46;
  for(let mo=0;mo<12;mo++){
    const x=M+(mo%3)*(cw+4),yy=y0+Math.floor(mo/3)*40;
    const first=new Date(year,mo,1),days=new Date(year,mo+1,0).getDate(),sd=(first.getDay()+6)%7,dw=cw/7;
    doc.setFont("helvetica","bold");doc.setFontSize(9);doc.setTextColor(...INK);
    doc.text(first.toLocaleDateString("de-DE",{month:"long"}),x,yy+4);
    ["Mo","Di","Mi","Do","Fr","Sa","So"].forEach((d,i)=>{doc.setFont("helvetica","normal");doc.setFontSize(5.5);doc.setTextColor(...MUTED);doc.text(d,x+i*dw+dw/2,yy+9,{align:"center"})});
    for(let d=1;d<=days;d++){
      const idx=sd+d-1,r=Math.floor(idx/7),c=idx%7,cx=x+c*dw,cy=yy+13+r*rh;
      const k=year+"-"+String(mo+1).padStart(2,"0")+"-"+String(d).padStart(2,"0");
      const h=map[k]||{};
      let txt=INK;
      if(h.feier||h.ferien){
        doc.setFillColor(...(h.feier?RED:hex2rgb((FER_STY[h.ferien]||[])[0])));
        doc.roundedRect(cx+.4,cy-3.4,dw-.8,rh-.8,.8,.8,"F");txt=[255,255,255];
      }
      doc.setFont("helvetica",(h.feier||h.ferien)?"bold":"normal");doc.setFontSize(6.5);doc.setTextColor(...txt);
      doc.text(String(d),cx+dw/2,cy,{align:"center"});
    }
  }
  const keys=Object.keys(map).filter(k=>k.startsWith(String(year))).sort();
  const items=[];
  keys.forEach(k=>{const h=map[k];
    if(h.feier)items.push({s:k,e:k,name:h.feier,typ:"Feiertag"});
    if(h.ferien){const last=items[items.length-1];
      if(last&&last.typ==="Ferien"&&last.name===h.ferien){const nx=new Date(last.e+"T12:00:00");nx.setDate(nx.getDate()+1);if(nx.toLocaleDateString("sv")===k){last.e=k;return}}
      items.push({s:k,e:k,name:h.ferien,typ:"Ferien"});}
  });
  const fmtR=(s,e)=>{const f=x=>new Date(x+"T12:00:00").toLocaleDateString("de-DE",{day:"2-digit",month:"2-digit",year:"numeric"});return s===e?f(s):f(s)+" – "+f(e)};
  let y=y0+4*40+6;
  doc.setFont("helvetica","bold");doc.setFontSize(11);doc.setTextColor(...INK);doc.text("Termine",M,y);y+=7;
  items.forEach(it=>{
    if(y>H-22){doc.addPage();y=20}
    doc.setFillColor(...(it.typ==="Feiertag"?RED:hex2rgb((FER_STY[it.name]||[])[0])));
    doc.circle(M+1.6,y-1.2,1.6,"F");
    doc.setFont("helvetica","bold");doc.setFontSize(9.5);doc.setTextColor(...INK);doc.text(it.name,M+6,y);
    doc.setFont("helvetica","normal");doc.setFontSize(9);doc.setTextColor(...MUTED);
    doc.text(fmtR(it.s,it.e),M+84,y);doc.text(it.typ,W-M,y,{align:"right"});
    y+=6.5;
  });
  if(!items.length){doc.setFont("helvetica","normal");doc.setFontSize(10);doc.setTextColor(...MUTED);doc.text("Keine Ferien oder Feiertage für dieses Jahr gespeichert.",M,y)}
  const n=doc.internal.getNumberOfPages();
  for(let k=1;k<=n;k++){doc.setPage(k);doc.setDrawColor(...LINE);doc.line(M,H-16,W-M,H-16);
    doc.setFont("helvetica","normal");doc.setFontSize(8.5);doc.setTextColor(...MUTED);
    doc.text("© marc5us Schule 2026",M,H-10);doc.text("Seite "+k+" von "+n,W-M,H-10,{align:"right"});}
  return doc.output("blob");
}
A.holpdf=()=>{
  const y=new Date().getFullYear(),cur=(typeof cM!=="undefined"&&cM)?cM.getFullYear():y;
  const yrs=[];for(let k=y-1;k<=y+3;k++)yrs.push(k);
  const names=Object.keys(BL_CODE),curBl=BL_CODE[S?.profile?.bundesland]||"";
  const inp="width:100%;padding:10px 12px;border-radius:12px;border:1px solid var(--gbd);background:var(--glass-2);color:var(--tx);font:inherit";
  open(()=>sheet(`<div class="hd"><h2>Ferien-PDF</h2><button class="x" data-a="close">✕</button></div>
    <div style="display:grid;gap:12px;text-align:left;margin-top:6px">
      <label class="sub">Jahr<select id="hp_y" style="${inp};margin-top:4px">${yrs.map(k=>`<option value="${k}" ${k===cur?"selected":""}>${k}</option>`).join("")}</select></label>
      <label class="sub">Bundesland<select id="hp_bl" style="${inp};margin-top:4px">${names.map(n=>`<option value="${BL_CODE[n]}" ${BL_CODE[n]===curBl?"selected":""}>${esc(n)}</option>`).join("")}</select></label>
      <div style="display:flex;gap:18px;flex-wrap:wrap"><label><input type="checkbox" id="hp_f" checked> Ferien</label><label><input type="checkbox" id="hp_t" checked> Feiertage</label></div>
    </div>
    <div class="row" style="margin-top:16px"><button class="btn w" data-a="holpdfGo">PDF erstellen</button></div>`));
};
A.holpdfGo=async()=>{
  const yr=Number(document.getElementById("hp_y").value),bl=document.getElementById("hp_bl").value;
  const opts={ferien:document.getElementById("hp_f").checked,feier:document.getElementById("hp_t").checked};
  if(!opts.ferien&&!opts.feier){toast("Bitte Ferien oder Feiertage auswählen");return}
  const blName=Object.keys(BL_CODE).find(n=>BL_CODE[n]===bl)||bl;
  toast("PDF wird erstellt …");
  try{
    const data=await fetchHol(bl,[yr]);
    const blob=await buildHolPdf(yr,blName,opts,data);
    document.querySelector('[data-a="close"]')?.click();
    showPdf(blob,`Ferien & Feiertage ${yr} (${blName}).pdf`);
  }catch(e){toast("PDF konnte nicht erstellt werden")}
};
/* Kalender: mit dem Finger nach links/rechts wischen wechselt den Monat */
let _swX=null,_swY=null;
document.addEventListener("touchstart",e=>{const t=e.target.closest&&e.target.closest("#sh .mg");if(!t){_swX=null;return}_swX=e.touches[0].clientX;_swY=e.touches[0].clientY},{passive:true});
document.addEventListener("touchend",e=>{if(_swX==null)return;const dx=e.changedTouches[0].clientX-_swX,dy=e.changedTouches[0].clientY-_swY;_swX=null;
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5){if(dx<0)A.calnext();else A.calprev()}},{passive:true});

/* Wochentage bei Erinnerungen */
const _pushS=pushS;pushS=function(){_pushS();const w=pset().wd||[0,1,2,3,4,5,6],N=["So","Mo","Di","Mi","Do","Fr","Sa"];
  const h=`<div class="c" style="margin:10px 0;padding:14px"><h3 style="margin:0 0 8px">Wochentage</h3><div class="wdrow">${[1,2,3,4,5,6,0].map(d=>`<label class="wd"><input type="checkbox" class="wdp" value="${d}" ${w.includes(d)?"checked":""}><span>${N[d]}</span></label>`).join("")}</div><small class="sub">Erinnerungen kommen nur an diesen Tagen.</small></div>`;
  $("#sh [data-a=psave]").parentElement.insertAdjacentHTML("beforebegin",h)};

/* Analyse v2: Kennzahlen, Verlauf, Fach-Profil, Trends, Verteilung, Monatsschnitt */
const _tv=tipsV;
const anaFmt=v=>v==null?"–":v.toFixed(2).replace(".",",");
const anaCss='<style>.ana{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:14px;margin-bottom:14px}.ana .kpi{padding:16px;border-radius:22px;text-align:center}.ana .kpi b{display:block;font-size:clamp(1.5rem,6vmin,2.3rem);font-weight:800;letter-spacing:-.03em;line-height:1.1;margin-top:6px;overflow-wrap:anywhere}.ana .kpi small{color:var(--mu);font-size:.8rem;font-weight:600}.ana .wide{grid-column:1/-1}.ana svg{width:100%;height:auto;display:block;overflow:visible}.ana .ax{stroke:var(--gbd);stroke-width:1}.ana text{fill:var(--mu);font-size:11px;font-weight:600}.ana .ln{fill:none;stroke:var(--pr);stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round}.ana .ln.dim{stroke:var(--mu);stroke-width:1.2;stroke-dasharray:4 4;opacity:.7}.ana .dot{cursor:pointer;transform-box:fill-box;transform-origin:center;transition:transform .2s}.ana .dot:hover{transform:scale(1.5)}.ana .trend{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;margin-bottom:6px;background:var(--glass-2);cursor:pointer;text-align:left;min-width:0}.ana .trend>span:first-child{min-width:0;overflow-wrap:anywhere}.ana .up{color:#22c55e;font-weight:800;white-space:nowrap}.ana .down{color:#ef4444;font-weight:800;white-space:nowrap}.ana .tip{text-align:left;line-height:1.5;padding:12px 14px;border-radius:16px;background:var(--glass-2)}.ana .bars{display:flex;align-items:flex-end;gap:8px;height:160px;padding-top:6px}.ana .bars>div{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%}.ana .bars i{display:block;width:100%;border-radius:12px 12px 6px 6px;min-height:4px;background:linear-gradient(180deg,#6fb6ff,#2f7bff);box-shadow:0 0 18px rgba(59,130,246,.4);transition:height .8s var(--e)}.ana .bars b{font-size:.85rem;margin-top:4px}.ana .bars small{color:var(--mu);font-size:.72rem;white-space:nowrap}</style>';
const anaX='<style>.ana .prog{height:10px;border-radius:99px;background:var(--glass-2);overflow:hidden;margin:12px 0 8px;cursor:pointer}.ana .prog i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#6fb6ff,#2f7bff)}.ana .row2{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 2px;border-bottom:1px solid var(--gbd);cursor:pointer;text-align:left;min-width:0}.ana .row2{flex-wrap:wrap;row-gap:4px}.ana .row2>span:first-child{min-width:0;overflow-wrap:anywhere;flex:1 1 7rem;writing-mode:horizontal-tb}.ana .row2>span:last-child{flex:0 1 auto;text-align:right;white-space:normal;margin-left:auto}.ana .row2 .sub{text-align:right}.ana .row2:last-child{border-bottom:0}.ana .hbar{display:grid;grid-template-columns:minmax(80px,max-content) 1fr auto;gap:12px;align-items:center;padding:8px 0;cursor:pointer}.ana .hbar>div{min-width:0}.ana .hbar i{display:block;height:10px;border-radius:99px;background:var(--c);opacity:.9}.ana .tipL{padding:12px 14px;border-radius:16px;background:var(--glass-2);margin-bottom:8px;line-height:1.5;text-align:left}.ana .kpi{cursor:pointer}.ana .bars>div{cursor:pointer}</style>';
const ana=()=>{
  const rows=subs().map(([id,s])=>({id,s,a:avg(s)}));
  const all=[];subs().forEach(([sid,s])=>L(s.grades).forEach(([gid,g])=>all.push({sid,gid,g,s})));
  all.sort((a,b)=>(a.g.date||"").localeCompare(b.g.date||""));
  if(!all.length)return anaCss+'<div class="c"><h3>📊 Analyse</h3><div class="sub">Trage Noten ein, dann siehst du hier Verlauf, Stärken, Trends und Tipps.</div></div>';
  const rated=rows.filter(r=>r.a!=null).sort((a,b)=>a.a-b.a);
  const tot=rated.filter(r=>r.s.inTotal!==false);
  const total=tot.length?tot.reduce((x,r)=>x+r.a,0)/tot.length:null;
  const best=rated[0],worst=rated[rated.length-1];
  const GOAL=Number(S.profile?.goal)||2;const gS=GOAL.toFixed(1).replace(".",",");
  const per=rated.map(r=>{const g=L(r.s.grades).slice().sort((a,b)=>(a[1].date||"").localeCompare(b[1].date||"")).map(x=>x[1].value);const n=g.length,S=g.reduce((x,y)=>x+y,0),mean=S/n;const sd=n>1?Math.sqrt(g.reduce((x,y)=>x+(y-mean)*(y-mean),0)/n):0;const last=g[n-1];const prev=n>1?(S-last)/(n-1):null;return{...r,n,sd,last,d:prev==null?null:prev-last,need:((r.s.goal)||GOAL)*(n+1)-S}});
  const hrs={};Object.values(D().timetable||{}).forEach(row=>Object.values(row||{}).forEach(c=>{if(c&&c.s)hrs[c.s]=(hrs[c.s]||0)+1}));
  const hrsMax=Math.max(1,...Object.values(hrs));
  const hw=[];subs().forEach(([sid,s])=>Object.entries(s.homeworkHistory||{}).forEach(([hid,h])=>hw.push({sid,hid,h})));
  const hwDone=hw.filter(x=>x.h.done).length;
  // Verlauf
  const W=320,H=170,n=all.length;
  const X=i=>30+(n>1?i*(W-44)/(n-1):(W-44)/2),Y=v=>10+(v-1)*(H-34)/5;
  let run=0;const pts=all.map((e,i)=>{run+=e.g.value;return{x:X(i),y:Y(e.g.value),ya:Y(run/(i+1)),e}});
  const grid=[1,2,3,4,5,6].map(v=>`<line class="ax" x1="28" x2="${W-6}" y1="${Y(v)}" y2="${Y(v)}"/><text x="6" y="${Y(v)+4}">${v}</text>`).join("");
  const runLine=pts.map(p=>p.x+","+p.ya).join(" ");
  const area=`<polygon points="${X(0)},${Y(6)} ${runLine} ${X(n-1)},${Y(6)}" fill="url(#anaG)"/>`;
  const line=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Notenverlauf"><defs><linearGradient id="anaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa9ff" stop-opacity=".45"/><stop offset="1" stop-color="#5aa9ff" stop-opacity="0"/></linearGradient></defs>${grid}${area}<polyline class="ln dim" points="${pts.map(p=>p.x+","+p.y).join(" ")}"/><polyline class="ln" points="${runLine}"/>${pts.map(p=>`<circle class="dot" data-a="det" data-id="gr|${p.e.sid}|${p.e.gid}" cx="${p.x}" cy="${p.y}" r="5" style="fill:${col(p.e.g.value)};stroke:var(--ring);stroke-width:1.2"><title>${esc(p.e.s.name)}: ${anaFmt(p.e.g.value)}</title></circle>`).join("")}</svg><div class="sub">Punkte: einzelne Noten (antippbar). Linie: laufender Durchschnitt.</div>`;
  // Fach-Profil
  const R=rated.slice(0,8),m=R.length,cx=160,cy=134,rad=88;
  const ang=i=>-Math.PI/2+i*2*Math.PI/m;
  const P=(i,v)=>{const k=(6-v)/5*rad;return[cx+Math.cos(ang(i))*k,cy+Math.sin(ang(i))*k]};
  const rings=[1,2,3,4,5].map(v=>`<circle cx="${cx}" cy="${cy}" r="${(6-v)/5*rad}" fill="none" stroke="var(--grid)"/>`).join("");
  const spokes=R.map((r,i)=>{const[x,y]=P(i,1);const lx=cx+Math.cos(ang(i))*(rad+20),ly=cy+Math.sin(ang(i))*(rad+20);return `<line class="ax" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/><text x="${lx}" y="${ly+4}" text-anchor="middle">${esc(r.s.short||r.s.name.slice(0,4))}</text>`}).join("");
  const poly=R.map((r,i)=>P(i,r.a).join(",")).join(" ");
  const radar=m>=3?`<svg viewBox="0 0 320 272" role="img" aria-label="Fach-Profil">${rings}${spokes}<polygon points="${poly}" style="fill:rgba(90,169,255,.28)" stroke="#5aa9ff" stroke-width="2"/>${R.map((r,i)=>{const[x,y]=P(i,r.a);return `<circle cx="${x}" cy="${y}" r="4.5" data-a="sub" data-id="${r.id}" style="fill:${esc(r.s.color)};stroke:var(--ring);stroke-width:1.5;cursor:pointer"/>`}).join("")}</svg><div class="sub">Je weiter außen, desto besser der Schnitt.</div>`:'<div class="sub">Ab 3 Fächern mit Noten siehst du hier dein Fach-Profil.</div>';
  // Ranking und Trends
  const bars=rated.map(r=>`<div class="row2" data-a="sub" data-id="${r.id}"><span style="display:flex;align-items:center;gap:8px;min-width:0"><i style="width:10px;height:10px;border-radius:50%;background:${esc(r.s.color)};flex:none;box-shadow:0 0 0 1px var(--ring)"></i>${esc(r.s.name)}</span>${pill(r.a)}</div>`).join("")||'<div class="sub">Noch keine Noten.</div>';
  const trendHtml=per.filter(p=>p.d!=null).map(p=>{const up=p.d>0.05,dn=p.d<-0.05;return `<div class="row2" data-a="sub" data-id="${p.id}"><span>${esc(p.s.name)}</span><span class="${up?"up":dn?"down":""}">${up?"▲ besser um "+anaFmt(p.d):dn?"▼ schlechter um "+anaFmt(-p.d):"● stabil"} · zuletzt ${anaFmt(p.last)}</span></div>`}).join("")||'<div class="sub">Für Trends braucht ein Fach mindestens 2 Noten.</div>';
  // Tipps (aus deinen Daten)
  const tips=[];
  if(worst&&worst.a>=3.5)tips.push(`${esc(worst.s.name)} liegt im Schnitt bei ${anaFmt(worst.a)}. Eine feste Wiederholung pro Woche bringt hier am meisten.`);
  per.filter(p=>p.n>1&&p.sd>=1).slice(0,2).forEach(p=>tips.push(`Deine Noten in ${esc(p.s.name)} schwanken stark (Streuung ${anaFmt(p.sd)}). Kurze, regelmäßige Übungen helfen, die Ergebnisse zu stabilisieren.`));
  per.filter(p=>p.d!=null&&p.d<-0.5).forEach(p=>tips.push(`In ${esc(p.s.name)} ist deine letzte Note deutlich schlechter als dein bisheriger Schnitt. Lohnt sich ein Blick auf die letzte Arbeit.`));
  per.filter(p=>p.d!=null&&p.d>0.5).slice(0,2).forEach(p=>tips.push(`${esc(p.s.name)} entwickelt sich gut: deine letzte Note ist besser als dein bisheriger Schnitt.`));
  if(hw.length&&hwDone<hw.length)tips.push(`${hw.length-hwDone} Hausaufgaben sind noch offen. Erledigte Aufgaben schaffen Platz zum Lernen.`);
  if(!tips.length)tips.push('Dein Stand ist ruhig und stabil. Weiter so.');
  const tipHtml=tips.map(t=>`<div class="tipL">💡 ${t}</div>`).join("");
  // Notenziel 2,0
  const goal=per.map(p=>{const gsP=((p.s.goal)||GOAL).toFixed(1).replace(".",",");const t=p.need>=6?`Ziel ${gsP} mit jeder Note sicher`:p.need>=1?`Nächste Note max. ${anaFmt(p.need)} für ${gsP}`:`Ziel ${gsP} nicht mehr erreichbar`;return `<div class="row2" data-a="sub" data-id="${p.id}"><span>${esc(p.s.name)}</span><span class="sub">${t}</span></div>`}).join("")||'<div class="sub">Noch keine Noten.</div>';
  // Stunden pro Fach
  const hoursHtml=subs().filter(([id])=>hrs[id]).sort((a,b)=>hrs[b[0]]-hrs[a[0]]).map(([id,s])=>`<div class="hbar" data-a="sub" data-id="${id}" style="--c:${esc(s.color)}"><span>${esc(s.name)}</span><div><i style="width:${hrs[id]/hrsMax*100}%"></i></div><b>${hrs[id]}</b></div>`).join("")||'<div class="sub">Trage deinen Stundenplan ein, dann siehst du hier, in welchen Fächern du die meisten Stunden hast.</div>';
  // Hausaufgaben
  const hwHtml=hw.length?`<div data-a="anaDet" data-id="hw"><div class="prog"><i style="width:${hwDone/hw.length*100}%"></i></div><div class="sub">${hwDone} von ${hw.length} erledigt · antippen für Liste</div></div>`:'<div class="sub">Keine Hausaufgaben eingetragen.</div>';
  // Verteilung
  const cnt=[0,0,0,0,0,0];all.forEach(e=>cnt[Math.min(5,Math.max(0,Math.round(e.g.value)-1))]++);const mx=Math.max(...cnt,1);
  const dist=`<div class="bars">${cnt.map((c,i)=>`<div data-a="anaDet" data-id="val|${i+1}"><i style="height:${c/mx*100}%;background:${col(i+1)};box-shadow:none"></i><b>${c}</b><small>Note ${i+1}</small></div>`).join("")}</div>`;
  // Monatsschnitt
  const M={};all.forEach(e=>{const k=(e.g.date||"").slice(0,7);if(!k)return;(M[k]=M[k]||[]).push(e.g.value)});
  const months=Object.keys(M).sort().slice(-8);
  const mavg=months.map(k=>M[k].reduce((x,y)=>x+y,0)/M[k].length);
  const monthly=months.length?`<div class="bars">${months.map((k,i)=>`<div data-a="anaDet" data-id="month|${k}"><i style="height:${(6-mavg[i])/5*100}%;background:${col(mavg[i])};box-shadow:none"></i><b>${anaFmt(mavg[i])}</b><small>${k.slice(5)}.${k.slice(2,4)}</small></div>`).join("")}</div><div class="sub">Kleiner Balken = schlechter Schnitt. Antippen für die Noten des Monats.</div>`:'<div class="sub">Mit Datum eingetragene Noten erscheinen hier.</div>';
  // KPI und Karten
  const kpi=(t,v,extra="",act="")=>`<div class="c kpi" ${act}><small>${t}</small><b>${v}</b>${extra}</div>`;
  const card=(t,b,w=false)=>`<div class="c${w?" wide":""}"><h3>${t}</h3>${b}</div>`;
  return anaCss+anaX+`<div class="ana">`
    +kpi("Gesamtschnitt",total!=null?pill(total):"–","",'data-a="anaDet" data-id="total"')
    +kpi("Noten insgesamt",all.length,"",'data-a="anaDet" data-id="all"')
    +kpi("Stärkstes Fach",best?esc(best.s.name):"–",best?`<small>${anaFmt(best.a)}</small>`:"",best?`data-a="anaDet" data-id="sub|${best.id}"`:"")
    +kpi("Schwächstes Fach",worst?esc(worst.s.name):"–",worst?`<small>${anaFmt(worst.a)}</small>`:"",worst?`data-a="anaDet" data-id="sub|${worst.id}"`:"")
    +card("📈 Notenverlauf",line,true)
    +card("🕸 Fach-Profil",radar)
    +card("🏆 Fach-Ranking",bars)
    +card("📉 Trends",trendHtml)
    +card("🎯 Tipps aus deinen Daten",tipHtml,true)
    +card("🔢 Notenverteilung",dist)
    +card("🗓 Monatsschnitt",monthly,true)
    +card(`🎯 Notenziel ${gS} <small class="sub">(ohne Gewichtung)</small>`,goal)
    +card("⏱ Stunden pro Fach",hoursHtml)
    +card("📚 Hausaufgaben",hwHtml)
    +`</div>`;
};
A.anaDet=id=>{const[t,v]=String(id).split("|");
  if(t==="sub"){A.sub(v);return}
  const list=[];subs().forEach(([sid,s])=>L(s.grades).forEach(([gid,g])=>list.push({sid,gid,g,s})));
  const gl=(arr,title,subT)=>open(()=>sheet(hdr(title,subT)+(arr.length?arr.map(e=>`<div class="li" data-a="det" data-id="gr|${e.sid}|${e.gid}"><span>${esc(e.s.name)} <small class="sub">${esc(e.g.name||"")} · ${e.g.date?dlDate(e.g.date):""}</small></span>${pill(e.g.value)}</div>`).join(""):'<div class="sub">Keine Noten.</div>')));
  if(t==="month"){const f=list.filter(e=>(e.g.date||"").slice(0,7)===v);const m=f.length?f.reduce((x,e)=>x+e.g.value,0)/f.length:null;gl(f,"Monat "+v.slice(5)+"."+v.slice(0,4),f.length+" Noten · Schnitt "+anaFmt(m));return}
  if(t==="val"){const f=list.filter(e=>Math.round(e.g.value)===+v);gl(f,"Noten mit "+v,f.length+" Stück");return}
  if(t==="all"){const f=list.slice().sort((a,b)=>(b.g.date||"").localeCompare(a.g.date||""));gl(f,"Alle Noten",f.length+" insgesamt");return}
  if(t==="total"){const rr=subs().map(([id,s])=>({id,s,a:avg(s)})).filter(r=>r.a!=null);open(()=>sheet(hdr("Gesamtschnitt","Fächer mit Schnitt")+rr.map(r=>`<div class="li" data-a="sub" data-id="${r.id}"><span>${esc(r.s.name)} <small class="sub">${r.s.inTotal===false?"nicht in Gesamtnote":"in Gesamtnote"}</small></span>${pill(r.a)}</div>`).join("")));return}
  if(t==="hw"){const rr=[];subs().forEach(([sid,s])=>Object.entries(s.homeworkHistory||{}).forEach(([hid,h])=>rr.push({sid,hid,s,h})));open(()=>sheet(hdr("Hausaufgaben",rr.filter(x=>!x.h.done).length+" offen")+rr.map(x=>`<div class="li" data-a="det" data-id="hw|${x.sid}|${x.hid}"><span>${esc(x.s.name)} <small class="sub">${esc(x.h.task||"")}</small></span><small class="sub">${x.h.done?"✓ erledigt":esc(x.h.dueDate?dlDate(x.h.dueDate):"offen")}</small></div>`).join("")||'<div class="sub">Keine Hausaufgaben.</div>'))}
};
let TIPS_SEL="";
function tipArchOpts(){const ar=S.archiv||{};const o=[];Object.keys(ar).sort().reverse().forEach(y=>["hj1","hj2","gesamt"].forEach(h=>{if(ar[y]&&ar[y][h])o.push([y+"|"+h,y.replace("-","/")+" · "+(h==="hj1"?"1. Halbjahr":h==="hj2"?"2. Halbjahr":"Ganzes Schuljahr")])}));return o}
function tipSelHtml(){return `<div class="c" style="margin-bottom:12px"><h3>Zeitraum</h3><select id="tipSel">${[["","Aktuell"],...tipArchOpts()].map(([v,l])=>`<option value="${esc(v)}" ${v===TIPS_SEL?"selected":""}>${esc(l)}</option>`).join("")}</select></div>`}
function archTips(){const [y,h]=TIPS_SEL.split("|");const d=S.archiv?.[y]?.[h];
  if(!d)return tipSelHtml()+'<div class="c"><div class="sub">Für diesen Zeitraum gibt es keine Einträge.</div></div>';
  const subjects={};(d.subjects||[]).forEach((x,i)=>{const grades={};(x.grades||[]).forEach((g,j)=>{grades["a"+j]={name:x.name,value:g.v,weight:g.w||1,date:g.d||""}});subjects["s"+i]={name:x.name,grades,inTotal:true}});
  const real=S.content;
  let body;
  S.content={...(real||{}),subjects,timetable:{}};
  try{body=ana()}finally{S.content=real}
  return `<div class="hd"><div><h2>Tipps & Analyse</h2><div class="sub">Auswertung ${esc(y.replace("-","/"))}</div></div></div>${tipSelHtml()}${body}<div class="c" id="aiTips" style="margin-top:14px"><h3>✨ KI-Tipps für diesen Zeitraum</h3><div class="sub">Lade …</div></div>`}
async function aiTipsArch(){const box=$("#aiTips");if(!box||!user)return;const [y,h]=TIPS_SEL.split("|");const d=S.archiv?.[y]?.[h];if(!d)return;
  const ctx={...chatContext(),faecher:(d.subjects||[]).map(x=>({fach:x.name,noten:(x.grades||[]).map(g=>({note:g.v,gewicht:g.w||1,datum:g.d||""}))}))};
  try{const tok=await user.getIdToken();const r=await fetch(CHAT_URL,{method:"POST",headers:{"content-type":"application/json",authorization:"Bearer "+tok},body:JSON.stringify({mode:"tips",context:ctx})});const j=await r.json().catch(()=>({}));if(!r.ok||!Array.isArray(j.tips))throw new Error(j.error||"Tipps gerade nicht verfügbar");box.innerHTML='<h3>✨ KI-Tipps für diesen Zeitraum</h3>'+j.tips.map(t=>`<div class="tip"><span>${esc(t)}</span></div>`).join("")}
  catch(e){box.innerHTML='<h3>✨ KI-Tipps für diesen Zeitraum</h3><div class="sub">'+esc(e.message||"Nicht verfügbar")+'</div>'}}
document.addEventListener("change",e=>{if(e.target&&e.target.id==="tipSel"){TIPS_SEL=e.target.value;render()}});
tipsV=function(){if(TIPS_SEL){setTimeout(aiTipsArch,0);return archTips()}return tipSelHtml()+ana()+_tv()};

/* ---- Bearbeiten und Löschen aus den Detailansichten ---- */
A.grEdit=id=>{const[sid,g]=id.split("|");close();A.sub(sid);setTimeout(()=>A.eg(g),150)};
A.grDel=id=>{const[sid,g]=id.split("|");if(!confirm("Note löschen?"))return;remove(P(`subjects/${sid}/grades/${g}`)).then(()=>{close();toast("Note gelöscht")}).catch(fail)};
A.hwEdit=id=>{const[sid,h]=id.split("|");close();A.sub(sid);setTimeout(()=>A.eh(h),150)};

/* ---- Profilbild setzen, bearbeiten, löschen ---- */
const savePhoto=async d=>{try{await update(ref(db,`users/${key}/profile`),{photo:d});toast(d?"Profilbild gespeichert 📷":"Profilbild entfernt")}catch(e){fail(e)}};
A.photo=()=>{const f=document.createElement("input");f.type="file";f.accept="image/*";f.onchange=()=>{const file=f.files&&f.files[0];if(!file)return;const url=URL.createObjectURL(file),img=new Image();img.onload=()=>{const N=256,c=document.createElement("canvas");c.width=c.height=N;const x=c.getContext("2d"),k=Math.max(N/img.width,N/img.height);x.drawImage(img,(N-img.width*k)/2,(N-img.height*k)/2,img.width*k,img.height*k);URL.revokeObjectURL(url);savePhoto(c.toDataURL("image/jpeg",.85))};img.src=url};f.click()};
A.photoDel=()=>savePhoto("");
A.pfoto=()=>{const b=document.getElementById("pfotobox");if(b)b.style.display=b.style.display==="none"?"block":"none"};


/* ---------- Ort eintragen (Startseite) ---------- */
A.ortSet=()=>{ORT_PICK={city:null,school:null};open(()=>sheet(hdr("📍 Orts- & Schuleinstellungen","Wird gespeichert und automatisch genutzt")+`<input id="o_city" placeholder="Stadt, z. B. Nürnberg" autocomplete="off" value="${esc(S.profile?.ort?.city||"")}"><div id="o_city_list"></div><input id="o_school" placeholder="Schule, z. B. Gymnasium Fürth" autocomplete="off" value="${esc(S.profile?.ort?.school||"")}" style="margin-top:8px"><div id="o_school_list"></div><div class="sub" style="margin:8px 0 12px">Stadt wählen, dann Schule suchen.</div><label class="exL">Bundesland</label>${schulSelect("sc_bl",SCH_BL,S.profile?.bundesland||"","bitte wählen")}<label class="exL">Schulart</label>${schulSelect("sc_ar",SCH_AR,S.profile?.schulart||"","bitte wählen")}<label class="exL">Klasse</label>${schulSelect("sc_kl",Array.from({length:13},(_,i)=>String(i+1)),S.profile?.klasse||"","bitte wählen")}<div class="row" style="margin-top:12px"><button class="btn w" data-a="ortSave">Speichern</button><button class="btn w" data-a="geoOrt" style="background:var(--glass-2);color:var(--tx);box-shadow:none">📍 Aktueller Standort</button></div>`))};
A.geoOrt=()=>{
  if(!navigator.geolocation)return toast("Standort ist auf diesem Gerät nicht verfügbar");
  navigator.geolocation.getCurrentPosition(async pos=>{
    try{
      const {latitude:lat,longitude:lon}=pos.coords;
      const r=await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&addressdetails=1&accept-language=de&lat=${lat}&lon=${lon}`);
      const j=await r.json();const a=j.address||{};
      const city=a.city||a.town||a.village||a.municipality||"";
      ORT_PICK.city={lat,lon,state:a.state||""};
      $("#o_city").value=city||`${lat.toFixed(4)}, ${lon.toFixed(4)}`;
      $("#o_city_list").innerHTML="";
    }catch(e){toast("Standort konnte nicht zugeordnet werden")}
  },()=>toast("Standort nicht erlaubt oder nicht verfügbar"),{enableHighAccuracy:false,timeout:10000,maximumAge:600000});
};
A.ortSave=async()=>{const city=$("#o_city").value.trim();if(!city)return toast("Bitte eine Stadt angeben");try{let c=ORT_PICK.city;if(!c){const r=await fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=de&q="+encodeURIComponent(city));const j=await r.json();if(!j[0])return toast("Ort nicht gefunden");c={lat:+j[0].lat,lon:+j[0].lon,state:""}}const schoolName=$("#o_school").value.trim();await update(ref(db,`users/${key}/profile`),{ort:{city,school:schoolName,lat:c.lat,lon:c.lon,state:c.state||""},bundesland:$("#sc_bl")?.value||"",schulart:$("#sc_ar")?.value||"",klasse:$("#sc_kl")?.value||"",schulAbgefragt:true});Object.keys(AUS_CACHE).forEach(k=>delete AUS_CACHE[k]);ORT_PICK={city:null,school:null};toast("Ort gespeichert 📍");close();loadAusfall()}catch(e){fail(e)}};

/* ---------- Zähler für neue Antworten und Hinweise am Profil ---------- */
let CUR=null,HINTS={},MELS={},MEL_SUB={};
const renderBadge=n=>{
  const b=document.querySelector('nav button[data-id="me"]');if(!b)return;
  let el=b.querySelector('.nbadge');
  if(!n){if(el)el.remove();return}
  if(!el){el=document.createElement('b');el.className='nbadge';b.appendChild(el)}
  el.textContent=n>9?'9+':String(n);
};
const msgCount=()=>{
  const seen=+(localStorage.getItem('marc5us_seen_'+CUR)||0);
  const hint=Object.values(HINTS).filter(h=>h&&!h.gelesen).length;
  const mel=Object.values(MELS).filter(m=>m&&m.antwort&&(m.antwortAm||0)>seen).length;
  return hint+mel;
};
const BADGE_OFF=[];
function startBadge(uid){
  CUR=uid;
  BADGE_OFF.push(onValue(ref(db,`users/${uid}/hinweise`),s=>{HINTS=s.val()||{};renderBadge(msgCount())}));
  BADGE_OFF.push(onValue(ref(db,`users/${uid}/meldungen`),s=>{
    const ids=Object.keys(s.val()||{});
    Object.keys(MEL_SUB).forEach(id=>{if(!ids.includes(id)){MEL_SUB[id]();delete MEL_SUB[id];delete MELS[id]}});
    ids.forEach(id=>{if(MEL_SUB[id])return;MEL_SUB[id]=onValue(ref(db,`meldungen/${id}`),x=>{if(x.exists())MELS[id]=x.val();else delete MELS[id];renderBadge(msgCount())})});
    renderBadge(msgCount());
  }));
}
onAuthStateChanged(auth,u=>{if(u)startBadge(u.uid);else{BADGE_OFF.splice(0).forEach(f=>{try{f()}catch(e){}});Object.keys(MEL_SUB).forEach(id=>{try{MEL_SUB[id]()}catch(e){}delete MEL_SUB[id]});CUR=null;HINTS={};MELS={};renderBadge(0)}});
/* ---------- Kunden-Meldungen und Nachrichten vom Admin ---------- */
Object.assign(A,{
  support:()=>open(()=>{const sa=S.supportAccess;const valid=!!(sa&&sa.expiresAt>Date.now());
    const KEY='<svg viewBox="-60 146 2400 2400" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path transform="rotate(45 1140 1346)" fill="currentColor" stroke="currentColor" stroke-width="90" stroke-linejoin="round" d="M 1277.28125 486.21875 C 1278.609375 587.820312 1197.328125 671.269531 1095.730469 672.601562 C 994.132812 673.941406 910.6875 592.660156 909.351562 491.058594 C 908.015625 389.460938 989.296875 306.011719 1090.898438 304.679688 C 1192.5 303.339844 1275.941406 384.621094 1277.28125 486.21875 M 1259.058594 486.460938 C 1257.859375 394.921875 1182.679688 321.691406 1091.140625 322.890625 C 999.597656 324.089844 926.363281 399.28125 927.566406 490.820312 C 928.769531 582.359375 1003.949219 655.589844 1095.488281 654.390625 C 1187.03125 653.191406 1260.269531 578 1259.058594 486.460938 Z M 1403.769531 1048.050781 C 1397.140625 1053.308594 1390.371094 1058.390625 1383.449219 1063.300781 L 1380.421875 1087.449219 L 1380.421875 1087.460938 C 1380.410156 1087.460938 1380.390625 1087.46875 1380.378906 1087.480469 L 1371.109375 1160.800781 L 1297.71875 1183.960938 C 1293.878906 1185.171875 1291.289062 1188.761719 1291.359375 1192.78125 L 1307.199219 2267.457031 L 1185.25 2356.183594 L 1168.328125 2368.496094 C 1167.960938 2368.21875 1167.578125 2367.9375 1167.199219 2367.660156 L 1167.460938 2388.855469 C 1167.789062 2388.882812 1168.109375 2388.894531 1168.421875 2388.890625 C 1170.261719 2388.867188 1172.101562 2388.285156 1173.660156 2387.148438 L 1185.550781 2378.5 L 1321.730469 2279.40625 C 1324.128906 2277.664062 1325.519531 2274.867188 1325.480469 2271.910156 L 1309.671875 1199.289062 L 1382.148438 1176.421875 C 1385.539062 1175.351562 1387.988281 1172.410156 1388.441406 1168.878906 L 1400.558594 1073.429688 L 1400.539062 1073.429688 L 1403.789062 1048.050781 Z M 1162.960938 1353.050781 C 1157.941406 1353.109375 1153.910156 1357.25 1153.980469 1362.269531 L 1167.460938 2388.855469 L 1167.199219 2367.660156 C 1167.578125 2367.9375 1167.960938 2368.21875 1168.328125 2368.496094 L 1185.25 2356.183594 L 1172.191406 1362.039062 C 1172.128906 1357 1168 1352.980469 1162.960938 1353.050781 Z M 874.550781 1086.929688 L 874.902344 1108.039062 L 876.941406 1229.941406 C 877.007812 1233.960938 879.703125 1237.460938 883.578125 1238.550781 L 936.179688 1253.371094 L 944.859375 1321.019531 C 945.109375 1322.96875 945.984375 1324.789062 947.351562 1326.199219 C 978.179688 1358.011719 1005.089844 1386.390625 1008.691406 1412.390625 C 1012.171875 1437.519531 993.777344 1462.699219 971.285156 1492.339844 C 969.183594 1495.109375 968.839844 1498.839844 970.40625 1501.941406 C 983.785156 1528.5 995.4375 1552.140625 994.527344 1574.46875 C 993.617188 1596.765625 980.113281 1619.015625 964.628906 1644.023438 C 962.671875 1647.183594 962.832031 1651.214844 965.03125 1654.210938 C 992.644531 1691.792969 1017.171875 1725.78125 1018.820312 1752.988281 C 1020.378906 1778.828125 1000.839844 1800.367188 976.820312 1825.835938 C 974.144531 1828.671875 973.570312 1832.894531 975.390625 1836.339844 C 992.808594 1869.3125 1008.199219 1899.007812 1008.171875 1921.320312 C 1008.140625 1942.25 994.128906 1957.824219 976.550781 1976.605469 C 973.632812 1979.726562 973.273438 1984.457031 975.691406 1987.980469 L 975.824219 1988.171875 C 1001.511719 2025.589844 1024.539062 2059.753906 1026.03125 2090.097656 C 1027.5 2119.878906 1008.089844 2147.652344 985.691406 2178.945312 C 983.535156 2181.957031 983.417969 2185.972656 985.394531 2189.109375 L 985.613281 2189.453125 C 1011.558594 2230.601562 1038.03125 2272.589844 1067.761719 2305.769531 C 1097.679688 2339.15625 1130.710938 2363.425781 1162.898438 2387.117188 C 1164.269531 2388.125 1165.851562 2388.703125 1167.460938 2388.851562 L 1167.191406 2367.660156 C 1137.128906 2345.480469 1107.898438 2323.265625 1081.328125 2293.613281 C 1053.929688 2263.035156 1029.171875 2224.355469 1004.070312 2184.578125 C 1024.390625 2156.121094 1045.960938 2124.496094 1044.230469 2089.203125 C 1042.519531 2054.519531 1018.21875 2017.796875 994.851562 1983.707031 C 1010.089844 1967.246094 1026.339844 1947.757812 1026.390625 1921.351562 C 1026.429688 1895.128906 1010.148438 1863.183594 994.546875 1833.601562 C 1015.769531 1811.027344 1038.988281 1784.808594 1037 1751.886719 C 1035.050781 1719.574219 1008.441406 1682.535156 983.359375 1648.390625 C 997.203125 1625.945312 1011.660156 1601.207031 1012.730469 1575.210938 C 1013.800781 1549.078125 1001.269531 1522.78125 989.234375 1498.839844 C 1009.210938 1472.480469 1031.210938 1442.230469 1026.730469 1409.890625 C 1022.230469 1377.378906 990.902344 1344.949219 962.554688 1315.710938 L 953.480469 1245.078125 C 953.015625 1241.460938 950.429688 1238.460938 946.914062 1237.46875 L 895.039062 1222.859375 L 893.28125 1117.640625 C 893.277344 1117.640625 893.273438 1117.640625 893.273438 1117.640625 L 893.28125 1117.640625 L 892.9375 1097.03125 C 886.738281 1093.800781 880.605469 1090.429688 874.558594 1086.929688 Z M 1104.160156 187.910156 C 833.4375 191.46875 616.859375 413.808594 620.414062 684.53125 C 622.820312 867.53125 725.191406 1025.789062 874.902344 1108.039062 L 874.628906 1091.621094 L 874.550781 1086.929688 C 735.378906 1006.398438 640.894531 856.761719 638.628906 684.289062 C 635.207031 423.628906 843.738281 209.550781 1104.398438 206.128906 C 1365.058594 202.699219 1579.140625 411.230469 1582.570312 671.890625 C 1584.558594 824.011719 1514.378906 960.269531 1403.769531 1048.050781 L 1400.539062 1073.429688 C 1523.769531 982.890625 1602.941406 836.210938 1600.78125 671.660156 C 1597.21875 400.929688 1374.878906 184.359375 1104.160156 187.910156 Z M 1104.160156 187.910156 "/></svg>';
    const COPY='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>';
    sheet(`<div class="hd"><div style="display:flex;align-items:center;gap:10px;justify-content:flex-start"><span style="width:38px;height:38px;border-radius:13px;display:grid;place-items:center;background:var(--glass-2);color:var(--pr);flex:none">${KEY}</span><h2 style="font-size:1.25rem">Support-Zugriff</h2></div><button class="x" data-a="close">✕</button></div>
    <div class="sub" style="margin:8px 0 14px;text-align:left">${valid?"Teile unserem Support diesen Zugriffscode mit, damit er sich in deinem Konto einloggen kann.":"Mit einem Zugriffscode kann sich unser Support in deinem Konto einloggen, um dir bei Problemen direkt zu helfen. Du kannst die Freigabe jederzeit beenden."}</div>
    ${valid?`<div class="p" style="background:rgba(34,197,94,.16);color:#15803d;font-size:.8rem;font-weight:700">Aktiv bis ${new Date(sa.expiresAt).toLocaleString("de-DE")} Uhr</div>
    <div style="display:flex;align-items:stretch;margin:14px 0;border:1px solid var(--gbd);border-radius:16px;background:var(--glass-2);overflow:hidden">
      <span style="flex:1;display:grid;place-items:center;font-weight:800;font-size:1.3rem;letter-spacing:.1em;padding:14px 10px;user-select:all">${esc(sa.code)}</span>
      <button class="x" data-a="supCopy" aria-label="Code kopieren" style="border-left:1px solid var(--gbd);border-radius:0;padding:0 16px;display:grid;place-items:center;color:var(--tx)">${COPY}</button>
    </div>
    <div style="display:flex;flex-direction:column;gap:10px">
      <button class="btn" data-a="supExt" style="background:var(--glass-2);color:var(--tx);box-shadow:none;border:1px solid var(--gbd)">+ Um 24 Stunden verlängern</button>
      <button class="btn d" data-a="supDel">✕ Freigabe beenden</button>
    </div>`:`<div style="display:flex;justify-content:flex-end;margin-top:14px"><button class="btn" data-a="supNew" style="background:var(--glass-2);color:var(--tx);box-shadow:none;border:1px solid var(--gbd)">+ Zugriffscode erstellen</button></div>`}
    <div class="sub asmall" id="supMsg" style="margin-top:8px">${valid?"":"Der Code gilt 24 Stunden und kann jederzeit beendet werden."}</div>`)}),
  supCopy:()=>{const c=S.supportAccess?.code;if(!c)return;const b=document.querySelector('[data-a="supCopy"]');const ICON=b?b.innerHTML:"";const OK='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';navigator.clipboard?.writeText(c).then(()=>{if(b){b.innerHTML=OK;setTimeout(()=>{b.innerHTML=ICON},1000)}}).catch(()=>toast("Kopieren fehlgeschlagen"))},
  supNew:async()=>{const uid=auth.currentUser.uid;const exp=Date.now()+864e5;
    try{let code=null;
      for(let i=0;i<5&&!code;i++){const a=new Uint32Array(1);crypto.getRandomValues(a);const c=String(a[0]%1e8).padStart(8,"0");
        try{await set(ref(db,`support/${c}`),{uid,expiresAt:exp});code=c}catch(e){}}
      if(!code)throw new Error("Kein freier Code");
      await set(ref(db,`users/${uid}/supportAccess`),{code,expiresAt:exp});
      A.support();
    }catch(e){$("#supMsg").textContent="Fehler beim Erstellen. Bitte erneut versuchen."}},
  supExt:async()=>{const uid=auth.currentUser.uid;const sa=S.supportAccess;if(!sa)return;const exp=sa.expiresAt+864e5;
    try{await update(ref(db,`support/${sa.code}`),{expiresAt:exp});await update(ref(db,`users/${uid}/supportAccess`),{expiresAt:exp});A.support()}
    catch(e){$("#supMsg").textContent="Verlängern fehlgeschlagen."}},
  supDel:async()=>{const uid=auth.currentUser.uid;const sa=S.supportAccess;if(!sa)return;
    try{await remove(ref(db,`support/${sa.code}`));await remove(ref(db,`users/${uid}/supportAccess`));A.support()}
    catch(e){$("#supMsg").textContent="Entfernen fehlgeschlagen."}},
  archiv:()=>open(()=>{const ar=S.archiv||{};const years=Object.keys(ar).sort().reverse();
    if(!years.length){sheet(`<div class="hd"><h2>Archiv</h2><button class="x" data-a="close">✕</button></div><div class="sub">Hier erscheinen abgeschlossene Halbjahre und Schuljahre, damit du langfristige Entwicklungen sehen kannst.</div>`);return}
    sheet(`<div class="hd"><h2>Archiv</h2><button class="x" data-a="close">✕</button></div>
      <div class="mset"><span class="mlab">Schuljahr</span><select id="arY">${years.map(y=>`<option value="${y}">${y.replace("-","/")}</option>`).join("")}</select></div>
      <div class="mset"><span class="mlab">Zeitraum</span><select id="arH"><option value="hj1">1. Halbjahr</option><option value="hj2">2. Halbjahr</option><option value="gesamt">Ganzes Schuljahr</option></select></div>
      <div id="arOut" style="margin-top:10px"></div>`);
    const r=()=>{const d=(S.archiv?.[$("#arY").value])?.[$("#arH").value];
      $("#arOut").innerHTML=d?d.subjects.map(x=>`<div class="mset"><span class="mlab">${esc(x.name)}</span><b>${x.avg!=null?x.avg.toFixed(2).replace(".",","):"–"}</b></div>`).join(""):'<div class="sub">Für diesen Zeitraum gibt es keine Einträge.</div>'};
    $("#arY").onchange=r;$("#arH").onchange=r;r();}),
  eggs:()=>open(()=>{const all=Object.keys(EGGS);sheet(`<div class="hd"><h2 id="eggTitle">Abzeichen</h2><button class="x" data-a="close">✕</button></div><div class="sub asmall">${eggCount()} von ${EGG_TOTAL} gefunden · Manche Dinge findet man nur, wenn man genau hinschaut.</div><div class="eggGrid">${all.map(k=>{const e=EGGS[k],ok=eggHave(k);return `<div class="eggTile ${ok?"ok":""}"><div class="eggI">${ok?e.ic:"?"}</div><b>${ok?e.name:"???"}</b><small>${ok?e.desc:"Hinweis: "+e.hint}</small></div>`}).join("")}</div><div id="eggPad" hidden style="margin-top:14px;padding:14px;border-radius:18px;background:rgba(255,255,255,.06);text-align:center"><div class="sub asmall" style="margin-bottom:8px">Geheimer Code</div><div style="display:grid;grid-template-columns:repeat(3,56px);gap:8px;justify-content:center"><span></span><button class="btn" data-egg="ArrowUp">↑</button><span></span><button class="btn" data-egg="ArrowLeft">←</button><button class="btn" data-egg="ArrowDown">↓</button><button class="btn" data-egg="ArrowRight">→</button></div><div id="eggPadS" style="min-height:22px;margin-top:8px;letter-spacing:.2em"></div></div>`)}),
  meld:()=>open(()=>sheet(`<div class="hd"><h2>Problem oder Wunsch</h2><button class="x" data-a="close">✕</button></div><div class="sub" style="margin-bottom:10px">Was funktioniert nicht, was fehlt, oder wie geht etwas? Der Admin sieht deine Meldung und antwortet dir hier in der App.</div><select id="mk" style="width:100%;margin-bottom:8px"><option>Problem</option><option>Frage</option><option>Wunsch</option></select><textarea id="mt" placeholder="Beschreibe es so genau wie möglich" style="width:100%;min-height:120px"></textarea><button class="btn w" style="margin-top:10px" data-a="meldSend">Senden</button>`)),
  meldSend:async()=>{
    const text=($("#mt")?.value||"").trim();
    if(text.length<3)return toast("Bitte beschreibe kurz, worum es geht");
    try{
      const kategorie=$("#mk").value;
      const r=await push(ref(db,"meldungen"),{uid:user.uid,name:S.profile?.name||"",email:user?.email||"",kategorie,text,status:"neu",am:Date.now()});
      await set(ref(db,`users/${key}/meldungen/${r.key}`),{am:Date.now(),kategorie});
      close();toast("Gesendet. Die Antwort siehst du hier in der App.");
    }catch(e){fail(e)}
  },
  hinw:async()=>{
    let hint=[],mel=[];
    try{const h=(await get(ref(db,`users/${key}/hinweise`))).val()||{};hint=Object.entries(h).sort((a,b)=>(b[1].am||0)-(a[1].am||0))}catch(e){}
    try{
      const m=(await get(ref(db,`users/${key}/meldungen`))).val()||{};
      for(const id of Object.keys(m)){const s=await get(ref(db,`meldungen/${id}`));if(s.exists())mel.push([id,s.val()])}
      mel.sort((a,b)=>(b[1].am||0)-(a[1].am||0));
    }catch(e){}
    const box=x=>`<div style="padding:12px;border-radius:14px;background:var(--glass-2);margin-bottom:8px">${x}</div>`;
    open(()=>sheet(`<div class="hd"><h2>Nachrichten</h2><button class="x" data-a="close">✕</button></div>
      <h3>Hinweise vom Admin</h3>${hint.length?hint.map(([,x])=>box(`<div class="sub">${new Date(x.am).toLocaleDateString("de-DE")}</div><div style="margin-top:4px;line-height:1.5">${x.titel?`<b>${esc(x.titel)}</b><br>`:""}${esc(x.text)}</div>`)).join(""):'<div class="sub">Keine Hinweise.</div>'}
      <h3 style="margin-top:14px">Deine Meldungen</h3>${mel.length?mel.map(([,m])=>box(`<b>${esc(m.kategorie||"Meldung")}</b> <span class="sub">· ${esc(m.status||"neu")}</span><div style="margin-top:4px;line-height:1.5">${esc(m.text||"")}</div>${m.antwort?`<div style="margin-top:8px;padding:10px;border-radius:12px;background:var(--glass-2)"><b>Antwort:</b> ${esc(m.antwort)}</div>`:""}`)).join(""):'<div class="sub">Keine Meldungen.</div>'}`));
    for(const [id,x] of hint){if(!x.gelesen)update(ref(db,`users/${key}/hinweise/${id}`),{gelesen:true,gelesenAm:Date.now()}).catch(()=>{})}
    if(CUR)localStorage.setItem('marc5us_seen_'+CUR,String(Date.now()));renderBadge(msgCount());
  }
});
</script>
<script>
function mixHex(a,b,t){const p=h=>{h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');return[0,2,4].map(i=>parseInt(h.substr(i,2),16))};const A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')}
function inkHex(h){const m=/^#?([0-9a-f]{6})$/i.exec(h||'');if(!m)return'#0b1f3a';const n=parseInt(m[1],16),r=n>>16&255,g=n>>8&255,b=n&255;return(0.299*r+0.587*g+0.114*b)>150?'#0b1f3a':'#fff'}
function heroInk(c,m){if(!/^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(c||''))return m==='d'?'#eef4ff':'#0b1f3a';return inkHex(m==='d'?mixHex(c,'#131c33',.3):mixHex(c,'#ffffff',.28))}
(function(){
  const r=document.documentElement;
  // Ränder und Browser-Leiste folgen immer dem aktuellen Design
  const syncChrome=()=>{try{const bg=getComputedStyle(r).getPropertyValue('--bg').trim()||'#050914';r.style.backgroundColor=bg;if(document.body)document.body.style.backgroundColor=bg;const m=document.querySelector('meta[name=theme-color]');if(m)m.content=bg}catch(e){}};
  window.syncChrome=syncChrome;
  r.classList.remove('xmas');try{localStorage.setItem('marc5us_xmas','0')}catch(e){}
  r.dataset.theme=localStorage.getItem('theme')==='dark'?'dark':'light';syncChrome();
  window.xSetTheme=function(light){r.dataset.theme=light?'light':'dark';syncChrome();
    try{localStorage.setItem('theme',light?'light':'dark')}catch(e){}
    const el=document.getElementById('xl_t');if(el)el.textContent=light?'Light Mode':'Dark Mode';};
  window.xSetXmas=function(on){on=!!on;r.classList.toggle('xmas',on);r.dataset.xmas=on?'on':'off';
    try{localStorage.setItem('marc5us_xmas',on?'1':'0')}catch(e){}
    if(on)fillSnow();
    const el=document.getElementById('xl_x');if(el)el.textContent=on?'an':'aus';};
function fillSnow() {
            const box = document.getElementById('xmas-snow');
            if (!box || box.childElementCount) return;
            const NS = 'http://www.w3.org/2000/svg';
            for (let i = 0; i < 58; i++) {
                const f = document.createElement('span');
                const depth = Math.random();
                f.className = 'flake' + (depth < 0.3 ? ' soft' : '');
                const size = depth < 0.3 ? 8 + Math.random() * 6 : 3 + Math.random() * 4;
                f.style.left = (Math.random() * 100) + '%';
                f.style.width = f.style.height = size + 'px';
                f.style.animationDuration = (depth < 0.3 ? 16 + Math.random() * 10 : 8 + Math.random() * 10) + 's, ' + (3 + Math.random() * 3) + 's';
                f.style.animationDelay = (-Math.random() * 20) + 's, ' + (-Math.random() * 5) + 's';
                f.style.opacity = (0.45 + Math.random() * 0.55).toFixed(2);
                box.appendChild(f);
            }
            for (let i = 0; i < 12; i++) {
                const svg = document.createElementNS(NS, 'svg');
                svg.setAttribute('class', 'flake sf');
                svg.setAttribute('viewBox', '-10 -10 20 20');
                const use = document.createElementNS(NS, 'use');
                use.setAttribute('href', '#xmas-flake');
                svg.appendChild(use);
                svg.style.left = (Math.random() * 100) + '%';
                const size = 10 + Math.random() * 12;
                svg.style.width = svg.style.height = size + 'px';
                svg.style.animationDuration = (14 + Math.random() * 10) + 's, ' + (5 + Math.random() * 4) + 's, ' + (4 + Math.random() * 3) + 's';
                svg.style.animationDelay = (-Math.random() * 20) + 's, ' + (-Math.random() * 5) + 's, 0s';
                box.appendChild(svg);
            }
            for (let i = 0; i < 10; i++) {
                const sp = document.createElement('span');
                sp.className = 'xsparkle';
                sp.style.left = (4 + Math.random() * 92) + '%';
                sp.style.top = (6 + Math.random() * 84) + '%';
                sp.style.animationDelay = (-Math.random() * 3) + 's';
                box.appendChild(sp);
            }
        }
        
  if(localStorage.getItem('marc5us_xmas')==='1'){r.classList.add('xmas');r.dataset.xmas='on';fillSnow();}
})();
</script>

<script>
(()=>{
 const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}};
 document.addEventListener('pointerdown',e=>{const t=e.target;if(t&&t.closest&&t.closest('button,[data-a],summary,.chip,label.li'))buzz()},{capture:true,passive:true});

 const EYE='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',EYEOFF='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M3 3l18 18"/></svg>';
 const wrapPw=()=>document.querySelectorAll('input[type=password]:not([data-eye])').forEach(inp=>{
   inp.dataset.eye='1';
   const w=document.createElement('div');w.className='pwW';
   inp.parentNode.insertBefore(w,inp);w.appendChild(inp);
   const b=document.createElement('button');b.type='button';b.className='eye';b.setAttribute('aria-label','Passwort anzeigen');b.innerHTML=EYE;
   b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const hide=inp.type==='password';inp.type=hide?'text':'password';b.innerHTML=hide?EYEOFF:EYE;b.setAttribute('aria-label',hide?'Passwort ausblenden':'Passwort anzeigen')});
   w.appendChild(b);
 });
 new MutationObserver(wrapPw).observe(document.body,{childList:true,subtree:true});
 wrapPw();

 const nav=document.querySelector('nav');
 if(false){
   nav.style.touchAction='pan-y';
   const thumb=document.createElement('span');thumb.className='navThumb';nav.prepend(thumb);
   const btns=()=>[...nav.querySelectorAll('button')];
   let geo=[],st=null,raf=0,px=0,lastX=0,lastT=0,vel=0;
   const measure=()=>{const p=nav.getBoundingClientRect(),cl=nav.clientLeft;geo=btns().map(b=>{const r=b.getBoundingClientRect();return{x:r.left-p.left-cl,w:r.width}});if(geo[0])thumb.style.width=geo[0].w+'px'};
   let curX=0;const setX=(x,spring)=>{curX=x;thumb.style.transition=spring?'':'none';thumb.style.transform='translate3d('+x+'px,0,0)'};
   const placeOn=()=>{if(st)return;measure();if(!geo.length)return;const i=Math.max(0,btns().findIndex(b=>b.classList.contains('on')));if(geo[i])setX(geo[i].x,true)};
   const frame=()=>{raf=0;const sq=Math.max(0.96,Math.min(1.05,1+vel*0.1));thumb.style.transition='none';thumb.style.transform='translate3d('+px+'px,0,0) scaleX('+sq.toFixed(3)+')'};
   nav.addEventListener('pointerdown',e=>{
     const b0=e.target.closest('button')||null;
     measure();if(!geo.length)return;
     const bi0=btns().indexOf(b0);const baseX=(bi0>=0&&geo[bi0])?geo[bi0].x:curX;setX(baseX,false);st={id:e.pointerId,x0:e.clientX,start:b0,base:baseX,moved:false};
     lastX=e.clientX;lastT=performance.now();vel=0;
   },{passive:true});
   nav.addEventListener('pointermove',e=>{
     if(!st||e.pointerId!==st.id)return;
     const dx=e.clientX-st.x0;
     if(!st.moved){if(Math.abs(dx)<4)return;st.moved=true;try{nav.setPointerCapture(e.pointerId)}catch(_){}}
     const now=performance.now();vel=(e.clientX-lastX)/Math.max(1,now-lastT);lastX=e.clientX;lastT=now;
     const first=geo[0].x,last=geo[geo.length-1].x;
     let x=st.base+dx;
     if(x<first)x=first-(first-x)*0.35;
     if(x>last)x=last+(x-last)*0.35;
     px=x;
     if(!raf)raf=requestAnimationFrame(frame);
   },{passive:true});
   const finish=e=>{
     if(!st||e.pointerId!==st.id)return;
     const s=st;st=null;
     if(raf){cancelAnimationFrame(raf);raf=0}
     if(!s.moved){placeOn();return}
     try{nav.releasePointerCapture(e.pointerId)}catch(_){}
     measure();
     let bi=0,bd=Infinity;geo.forEach((g,k)=>{const d=Math.abs(g.x-px);if(d<bd){bd=d;bi=k}});
     const target=btns()[bi];
     setX(geo[bi].x,true);
     if(target&&target!==s.start)requestAnimationFrame(()=>requestAnimationFrame(()=>target.click()));
   };
   nav.addEventListener('pointerup',finish);
   nav.addEventListener('pointercancel',finish);
   new MutationObserver(placeOn).observe(nav,{subtree:true,attributes:true,attributeFilter:['class']});
   new ResizeObserver(placeOn).observe(nav);
   addEventListener('resize',placeOn);
   addEventListener('load',placeOn);
   setTimeout(placeOn,50);setTimeout(placeOn,400);
 }
})();
</script>
<script>
(function(){
  const cur=document.querySelector('meta[name="build"]')?.content;
  let busy=false;
  async function check(){
    if(busy||!cur)return;busy=true;
    try{
      const t=await fetch('/index.html',{cache:'no-store'}).then(r=>r.text());
      const m=/<meta name="build" content="([^"]+)"/.exec(t);
      if(m&&m[1]!==cur){location.reload();return}
    }catch(e){}
    busy=false;
  }
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')check()});
  addEventListener('pageshow',check);
  addEventListener('focus',check);
  setInterval(check,5*60e3);
  setTimeout(check,3000);
})();
</script>
<script>
(()=>{const cr=document.getElementById('copyR'),m=document.getElementById('main');if(!cr||!m)return;
 const place=()=>{if(cr.parentNode!==m)m.appendChild(cr)};
 new MutationObserver(place).observe(m,{childList:true});place();
})();
</script>
<script id="fgContrast">
/* Lesbarkeit: Schrift passt sich dem Hintergrund an (Kästchen, Buttons, Kalender, Wochentage) */
(()=>{
  const lum=rgb=>{const m=rgb.match(/\d+(\.\d+)?/g);if(!m||m.length<3)return null;const c=m.slice(0,3).map(v=>{v=Number(v)/255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]};
  const alphaOf=c=>{const m=c.match(/[\d.]+/g);return m&&m.length>3?Number(m[3]):1};
  const effBg=el=>{let e=el;while(e&&e.nodeType===1){const c=getComputedStyle(e).backgroundColor;if(c&&c!=="transparent"&&alphaOf(c)>0.5)return c;e=e.parentElement}return "rgb(5, 9, 20)"};
  const hasText=el=>[...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
  const setFg=(el,fg)=>{if(el.style.getPropertyValue("color")!==fg){el.style.setProperty("color",fg,"important");el.style.setProperty("-webkit-text-fill-color",fg,"important");el.querySelectorAll("*").forEach(c=>{c.style.setProperty("color",fg,"important");c.style.setProperty("-webkit-text-fill-color",fg,"important")})}el.dataset.fx="1"};
  const clearFg=el=>{if(el.dataset.fx){el.style.removeProperty("color");el.style.removeProperty("-webkit-text-fill-color");delete el.dataset.fx}};
  const fixText=el=>{
    if(!hasText(el))return;
    if(document.documentElement.dataset.theme==="light"&&el.closest(".sh")&&!el.closest(".bd,.cell,.hero,.subchips")){clearFg(el);return}
    const tl=lum(getComputedStyle(el).color),bl=lum(effBg(el));
    if(tl==null||bl==null)return;
    if(bl<0.25&&tl<0.3)setFg(el,"#eef4ff");
    else if(bl>0.6&&tl>0.7)setFg(el,"#0b1f3a");
    else clearFg(el);
  };
  const fixBadge=el=>{const t=(el.textContent||"").trim();if(!t||t.length>3)return;const cs=getComputedStyle(el);const bg=cs.backgroundColor;if(!bg||bg==="transparent"||alphaOf(bg)<0.5)return;const L=lum(bg);if(L==null)return;setFg(el,L>0.45?"#0b1f3a":"#ffffff")};
  let raf=0;
  const run=()=>{raf=0;document.querySelectorAll("body *").forEach(el=>{if(el.closest(".bd,.cell,.subchips"))return;fixBadge(el);fixText(el)})};
  const sched=()=>{if(!raf)raf=requestAnimationFrame(run)};
  new MutationObserver(sched).observe(document.body,{childList:true,subtree:true,characterData:true});
  new MutationObserver(sched).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
  run();
})();
</script>
<script id="liquidNav">
(()=>{
const nav=document.querySelector('nav');if(!nav)return;
const drop=nav.querySelector('.navThumb');if(!drop)return;
const tabs=[...nav.querySelectorAll('button')];
let cx=0,tx=0,vx=0,cw=0,tw=0,drag=false,pid=null,sx=0,sl=0,raf=0;
const onIdx=()=>{const i=tabs.findIndex(b=>b.classList.contains('on'));return i<0?0:i};
const pick=i=>{const el=tabs[i];if(!el||!el.offsetWidth)return;tabs.forEach((t,k)=>t.classList.toggle('on',k===i));tx=el.offsetLeft;tw=el.offsetWidth};
const nearest=x=>{let b=0,bd=Infinity;tabs.forEach((t,i)=>{const m=t.offsetLeft+t.offsetWidth/2,d=Math.abs(x-m);if(d<bd){bd=d;b=i}});return b};
const frame=()=>{raf=0;const prev=cx;
  if(drag){cx+=(tx-cx)*.38;cw+=(tw-cw)*.22}
  else{vx=(vx+(tx-cx)*.14)*.74;cx+=vx;cw+=(tw-cw)*.18}
  const sp=cx-prev,st=Math.min(Math.abs(sp)*.012,.22),boost=drag?.08:0;
  drop.style.width=cw.toFixed(2)+'px';
  drop.style.transform='translate3d('+cx.toFixed(2)+'px,0,0) scale('+(1+st+boost).toFixed(3)+','+(1-st*.45+boost).toFixed(3)+')';
  const still=!drag&&Math.abs(tx-cx)<.1&&Math.abs(vx)<.05&&Math.abs(tw-cw)<.1;
  if(!still)raf=requestAnimationFrame(frame);
};
const kick=()=>{if(!raf)raf=requestAnimationFrame(frame)};

nav.addEventListener('pointerdown',e=>{if(e.button>0)return;pid=e.pointerId;sx=e.clientX;sl=cx;drag=false;vx=0});
nav.addEventListener('pointermove',e=>{
  if(pid!==e.pointerId)return;
  const dx=e.clientX-sx;
  if(!drag){if(Math.abs(dx)<6)return;drag=true;drop.classList.add('is-dragging');try{nav.setPointerCapture(pid)}catch(_){}}
  const max=Math.max(6,nav.clientWidth-cw-6);
  tx=Math.max(6,Math.min(sl+dx,max));
  const i=nearest(tx+cw/2);
  tabs.forEach((t,k)=>t.classList.toggle('on',k===i));
  tw=tabs[i].offsetWidth;
  kick();
});
const end=e=>{
  if(pid!==e.pointerId)return;pid=null;
  if(drag){
    drag=false;drop.classList.remove('is-dragging');
    const i=nearest(cx+cw/2),cur=onIdx();
    pick(i);kick();
    if(i!==cur)tabs[i].click();
  }else{
    const b=e.target.closest?e.target.closest('nav button'):null;
    if(b){pick(tabs.indexOf(b));kick()}
  }
};
nav.addEventListener('pointerup',end);
nav.addEventListener('pointercancel',end);

// Tab wird im Code gewechselt -> Tropfen folgt
new MutationObserver(()=>{if(drag||pid)return;const i=onIdx();if(tabs[i]&&tabs[i].offsetWidth){tx=tabs[i].offsetLeft;tw=tabs[i].offsetWidth;kick()}})
  .observe(nav,{subtree:true,attributes:true,attributeFilter:['class']});
// Nach dem Login sichtbar geworden -> sofort korrekt positionieren
new ResizeObserver(()=>{if(drag||pid)return;const i=onIdx();if(!tabs[i]||!tabs[i].offsetWidth)return;tx=cx=tabs[i].offsetLeft;tw=cw=tabs[i].offsetWidth;vx=0;kick()}).observe(nav);
kick();
})();
</script>
</body>
</html>
