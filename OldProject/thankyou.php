<!DOCTYPE html>
<html lang="en">
<head>
  <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-5T9VFDDT"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Thank You</title>
<link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;1,600&display=swap" rel="stylesheet">
<style>
:root{
  --color-white:#ffffff;
  --brand:#D4AF37; --brand2:#F2D675; --text:#ffffff; --muted:#f2f4f7;
  --veil:rgba(247,251,255,.70); --card:rgba(241,247,253,.93); --cardb:rgba(212,175,55,.24);
  --sky1:#bcd8ef; --sky2:#f1f7fc; --hill:#8fb08a; --ground1:#a9c995; --ground2:#7ea56d; --tree:#4f7d48; --tree2:#6a9660;
  --road:#cfc8ba; --plotA:rgba(255,255,255,.10); --plotB:rgba(40,90,30,.10); --line:rgba(255,255,255,.75);
  box-sizing:border-box;
  padding-top:env(safe-area-inset-top,0px); padding-bottom:env(safe-area-inset-bottom,0px);
}
@media (prefers-color-scheme: dark){
  :root:not([data-theme="light"]){
    --brand:#D4AF37; --brand2:#F2D675; --text:#ffffff; --muted:#f2f4f7;
    --veil:rgba(14,16,26,.70); --card:rgba(20,39,62,.88); --cardb:rgba(212,175,55,.30);
    --sky1:#16213a; --sky2:#34415f; --hill:#26402f; --ground1:#2f4a35; --ground2:#213629; --tree:#1f3a27; --tree2:#2a4a32;
    --road:#4a4a52; --line:rgba(255,255,255,.22);
  }
}
:root[data-theme="dark"]{
  --brand:#D4AF37; --brand2:#F2D675; --text:#ffffff; --muted:#f2f4f7;
  --veil:rgba(14,16,26,.70); --card:rgba(20,39,62,.88); --cardb:rgba(212,175,55,.30);
  --sky1:#16213a; --sky2:#34415f; --hill:#26402f; --ground1:#2f4a35; --ground2:#213629; --tree:#1f3a27; --tree2:#2a4a32;
  --road:#4a4a52; --line:rgba(255,255,255,.22);
}
*,*::before,*::after{box-sizing:border-box}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
html,body{height:100%;margin:0}
body{font-family:Lora,Georgia,"Times New Roman",serif;color:var(--text);background:var(--sky2);overflow:hidden}

/* Background */
.bg{position:fixed;inset:0;z-index:0;overflow:hidden}
.bg>svg,.bg>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:zoom 30s ease-in-out infinite alternate;transform-origin:50% 75%}
@keyframes zoom{to{transform:scale(1.08)}}
.veil{position:fixed;inset:0;z-index:1;pointer-events:none;
  background:linear-gradient(180deg,rgba(10,35,65,.48) 0%,rgba(10,35,65,.42) 55%,rgba(10,35,65,.34) 100%)}
.glow{position:fixed;z-index:1;width:40vmax;height:40vmax;border-radius:50%;filter:blur(70px);pointer-events:none;background:rgba(212,175,55,.12);top:-14vmax;right:-8vmax;animation:float 14s ease-in-out infinite alternate}
@keyframes float{to{transform:translate(-10vmax,8vmax)}}

/* One-screen layout */
.page{position:relative;z-index:2;height:100vh;height:100dvh;display:flex;flex-direction:column}
header{flex:none;display:flex;justify-content:space-between;align-items:center;gap:14px;width:min(1200px,100%);margin:0 auto;
  padding:clamp(10px,2.4vh,28px) clamp(16px,4vw,40px);opacity:0;animation:fadeDown .9s ease .1s forwards}
.logo{display:block;height:clamp(60px,8vh,72px);width:auto;max-width:55vw; border-radius: 10px;}
.enq{position:relative;overflow:hidden;display:inline-flex;align-items:center;gap:10px;text-decoration:none;color:#fff;background:#173f73;
  padding:clamp(10px,1.8vh,15px) clamp(16px,3vw,28px);font-weight:600;letter-spacing:.06em;font-size:clamp(.78rem,2.2vw,.95rem);
  box-shadow:0 12px 28px -10px rgba(212,175,55,.55);transition:transform .25s,box-shadow .25s;white-space:nowrap}
.enq svg{width:17px;height:17px;animation:ring 2.4s ease-in-out 1.6s infinite;transform-origin:50% 50%}
@keyframes ring{0%,60%,100%{transform:rotate(0)}10%,30%,50%{transform:rotate(-14deg)}20%,40%{transform:rotate(14deg)}}
.enq::after{content:"";position:absolute;top:0;left:-80%;width:50%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.45),transparent);transform:skewX(-20deg);animation:sweep 3.5s ease-in-out 2s infinite}
@keyframes sweep{0%{left:-80%}60%,100%{left:140%}}
.enq:hover{transform:translateY(-3px)}
a:focus-visible{outline:2px solid var(--brand);outline-offset:4px}

main{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;
  padding:0 clamp(14px,4vw,40px) clamp(10px,2vh,24px)}
.badge{width:clamp(52px,10vh,88px);height:clamp(52px,10vh,88px);border-radius:50%;background:rgba(212,175,55,.20);display:grid;place-items:center;position:relative;
  opacity:0;transform:scale(.5);animation:pop .8s cubic-bezier(.2,1.4,.3,1) .35s forwards}
.badge::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid var(--brand);opacity:0;animation:ping 2.6s ease-out 1.4s infinite}
@keyframes ping{0%{transform:scale(1);opacity:.6}100%{transform:scale(1.6);opacity:0}}
@keyframes pop{to{opacity:1;transform:scale(1)}}
.badge svg{width:46%;height:46%}
.tick{fill:none;stroke:var(--brand);stroke-width:3;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:30;stroke-dashoffset:30;animation:draw .6s ease 1s forwards}
@keyframes draw{to{stroke-dashoffset:0}}
h1{color:#ffffff;text-shadow:0 2px 10px rgba(0,0,0,.35);font-weight:500;font-size:clamp(2.2rem,8vh,4.4rem);line-height:1.1;margin:clamp(8px,2vh,22px) 0 clamp(8px,1.6vh,16px);opacity:0;animation:fadeUp .9s ease .7s forwards}
h1 em{font-weight:600;background:linear-gradient(100deg,var(--brand) 30%,var(--brand2) 50%,var(--brand) 70%);background-size:250% 100%;
  -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:shine 5s ease-in-out 2s infinite}
@keyframes shine{0%,100%{background-position:100% 0}50%{background-position:0 0}}
p.msg{max-width:50ch;margin:0 auto clamp(12px,3.2vh,32px);color:#ffffff;text-shadow:0 2px 8px rgba(0,0,0,.65);font-size:clamp(.88rem,2.4vh,1.2rem);line-height:1.65;opacity:0;animation:fadeUp .9s ease .85s forwards}

.cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(10px,2.4vw,26px);width:min(780px,100%)}
.card{background:rgba(15,39,62,.94);border:1px solid rgba(212,175,55,.45);padding:clamp(12px,3.4vh,34px) clamp(8px,2vw,20px);box-shadow:0 18px 40px -22px rgba(60,10,20,.35);
  backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);transition:transform .35s,box-shadow .35s;opacity:0;animation:fadeUp .9s ease forwards}
.card:nth-child(1){animation-delay:1.05s}.card:nth-child(2){animation-delay:1.25s}
.card:hover{transform:translateY(-6px);box-shadow:0 28px 50px -20px rgba(212,175,55,.35)}
.card svg.ic{width:clamp(26px,5vh,40px);height:clamp(26px,5vh,40px);stroke:var(--brand);fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;margin-bottom:clamp(6px,1.8vh,16px);transition:transform .4s}
.card:hover svg.ic{transform:scale(1.15) rotate(-6deg)}
.card h2{font-weight:400;font-size:clamp(.78rem,2.3vh,1.2rem);letter-spacing:.06em;text-transform:uppercase;margin:0 0 clamp(4px,1vh,8px)}
.card p{margin:0 0 clamp(8px,2vh,18px);color:#f4f6f8;font-size:clamp(.72rem,1.9vh,.95rem)}
.link{display:inline-block;color:var(--brand);text-decoration:none;font-weight:600;font-size:clamp(.66rem,1.7vh,.8rem);letter-spacing:.1em;text-transform:uppercase;padding-bottom:3px;border-bottom:1px solid var(--brand);transition:letter-spacing .3s}
.link:hover{letter-spacing:.16em}
.back{display:inline-flex;align-items:center;gap:8px;margin-top:clamp(8px,2.4vh,26px);color:var(--brand);text-decoration:none;font-size:clamp(.88rem,2vh,1.05rem);opacity:0;animation:fadeUp .9s ease 1.5s forwards}
.back svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.8;transition:transform .3s}
.back:hover svg{transform:translateX(-6px)}
@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}
@keyframes fadeDown{from{opacity:0;transform:translateY(-16px)}to{opacity:1;transform:none}}

@media (max-width:560px){.enq{padding:11px 14px;gap:8px;font-size:.78rem}.logo{max-width:48vw}}
@media (max-width:330px){.enq .t{display:none}}
/* Very short screens (e.g. landscape phones): allow a safety scroll */
@media (max-height:480px){body{overflow-y:auto}.page{height:auto;min-height:100dvh}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-delay:0s!important;animation-iteration-count:1!important}}

/* Walkthrough video popup (vertical YouTube Short) */
.vpop{position:fixed;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;padding:clamp(56px,8vh,80px) 16px 20px;
  background:rgba(6,16,30,.78);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);opacity:0;visibility:hidden;transition:opacity .35s ease,visibility 0s .35s}
.vpop.open{opacity:1;visibility:visible;transition:opacity .35s ease}
.vbox{position:relative;height:min(820px,calc(100dvh - 140px));aspect-ratio:9/16;max-width:100%;transform:scale(.94);transition:transform .45s cubic-bezier(.2,.7,.2,1)}
.vpop.open .vbox{transform:none}
.vbox iframe{position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:14px;background:#000;box-shadow:0 30px 80px rgba(0,0,0,.6),0 0 0 1px rgba(212,175,55,.5)}
.vclose{position:absolute;top:-52px;right:0;width:42px;height:42px;border-radius:50%;border:1px solid rgba(212,175,55,.7);background:rgba(255,255,255,.08);color:#fff;
  cursor:pointer;display:grid;place-items:center;transition:background .3s,color .3s,transform .4s}
.vclose svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round}
.vclose:hover{background:var(--brand);color:#0f273e;transform:rotate(90deg)}
.vyt{position:absolute;left:0;right:0;bottom:-30px;text-align:center;color:rgba(255,255,255,.75);font-size:.78rem;text-decoration:none}
.vyt:hover{color:var(--brand)}
@media (max-width:480px){.vbox{height:auto;width:min(100%,calc((100dvh - 140px) * 9 / 16))}}
</style>
</head>
<body>

<!-- BACKGROUND: premium residential plot image -->
<div class="bg" aria-hidden="true">
  <img src="Golden Hour Premium Residential Plot.png" alt="">
</div>
<div class="veil"></div><div class="glow"></div>

<div class="page">
  <header>
    <!-- YOUR LOGO: replace the src below -->
    <a href="#" aria-label="Home"><img class="logo" alt="Your Logo" src="https://www.gsquarehousing.com/wp-content/webp-express/webp-images/uploads/2023/03/sevenhills-props-logo-1.jpg.webp"></a>
    <!-- CALL NOW: replace +910000000000 with your sales number -->
    <a class="enq" href="tel:+919962078003" aria-label="Call now">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>
      <span class="t">9962078003</span>
    </a>
  </header>

  <main>
    <div class="badge"><svg viewBox="0 0 24 24"><path class="tick" d="M4 12.5 9.5 18 20 6.5"/></svg></div>
    <h1>Thank <em>You!</em></h1>
    <p class="msg">Your inquiry has been successfully received. Our property advisor will get in touch with you shortly to assist with your journey to a premium plot of land.</p>
    <div class="cards">
      <div class="card">
        <svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z"/></svg>
        <h2>Walkthrough</h2><p>Experience the real layout.</p><a class="link" href="https://www.youtube.com/shorts/P2gcAc6h2SE" data-video="P2gcAc6h2SE" aria-haspopup="dialog">Watch Now</a>
      </div>
      <div class="card">
        <svg class="ic" viewBox="0 0 24 24"><path d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5"/><path d="M4 15v3a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-3"/></svg>
        <h2>Download Brochure</h2><p>Get all the details instantly.</p><a class="link" href="#">Download PDF</a>
      </div>
    </div>
    <a class="back" href="#"><svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m0 0 6-6m-6 6 6 6"/></svg>Back to Home</a>
  </main>
</div>

<!-- Walkthrough video popup -->
<div class="vpop" id="vpop" role="dialog" aria-modal="true" aria-label="Walkthrough video" aria-hidden="true">
  <div class="vbox">
    <button class="vclose" type="button" aria-label="Close video"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    <iframe id="vframe" title="G Square Seven Hills City walkthrough" src="about:blank" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    <a class="vyt" href="https://www.youtube.com/shorts/P2gcAc6h2SE" target="_blank" rel="noopener">Video not loading? Open on YouTube ↗</a>
  </div>
</div>
<script>
(function(){
  var pop=document.getElementById('vpop'),fr=document.getElementById('vframe'),btn=pop.querySelector('.vclose'),last=null;
  function open(id){last=document.activeElement;fr.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&playsinline=1&rel=0&modestbranding=1';
    pop.classList.add('open');pop.setAttribute('aria-hidden','false');setTimeout(function(){btn.focus()},50)}
  function close(){pop.classList.remove('open');pop.setAttribute('aria-hidden','true');fr.src='about:blank';if(last)last.focus()}
  document.querySelectorAll('[data-video]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();open(a.getAttribute('data-video'))})});
  btn.addEventListener('click',close);
  pop.addEventListener('click',function(e){if(e.target===pop)close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&pop.classList.contains('open'))close()});
})();
</script>

<script>
(function(){
  var VX=800,VY=432,H=900;
  function px(bx,y){return VX+(bx-VX)*(y-VY)/(H-VY)}
  // Plot parcels either side of the road
  var rows=[],y=VY,st=10;while(y<H){rows.push(y);y+=st;st*=1.34}rows.push(H+60);
  var L=[340,120,-100,-320,-540,-760],R=[1260,1480,1700,1920,2140,2360],s='';
  function side(cols){for(var c=0;c<cols.length-1;c++)for(var r=0;r<rows.length-1;r++){
    var y0=rows[r],y1=rows[r+1],a=cols[c],b=cols[c+1];
    var pts=px(a,y0)+','+y0+' '+px(b,y0)+','+y0+' '+px(b,y1)+','+y1+' '+px(a,y1)+','+y1;
    s+='<polygon points="'+pts+'" fill="'+(((r+c)%2)?'var(--plotA)':'var(--plotB)')+'" stroke="var(--line)" stroke-width="1.6"/>'}}
  side(L);side(R);
  var pe=document.getElementById('parcels');if(pe)pe.innerHTML=s;
  // Palms + round trees along avenue and edges
  function palm(x,y,k){var h=95*k,o='<path d="M'+x+' '+y+' q'+(6*k)+' '+(-h/2)+' '+(2*k)+' '+(-h)+'" stroke="#6b5a45" stroke-width="'+(5*k)+'" fill="none" stroke-linecap="round"/>';
    var tx=x+2*k,ty=y-h;for(var a=-70;a<=250;a+=40)o+='<ellipse cx="'+tx+'" cy="'+ty+'" rx="'+(32*k)+'" ry="'+(6*k)+'" transform="rotate('+a+' '+tx+' '+ty+') translate('+(28*k)+' 0)" fill="var(--tree)"/>';return o}
  function round(x,y,k){return '<rect x="'+(x-3*k)+'" y="'+(y-30*k)+'" width="'+(6*k)+'" height="'+(30*k)+'" fill="#5b4636"/><circle cx="'+x+'" cy="'+(y-42*k)+'" r="'+(26*k)+'" fill="var(--tree2)"/><circle cx="'+(x-10*k)+'" cy="'+(y-36*k)+'" r="'+(18*k)+'" fill="var(--tree)"/>'}
  var t='',ys=[448,470,505,555,625,720,850];
  ys.forEach(function(yy,i){var k=.35+(yy-VY)/(H-VY)*1.5;
    t+=palm(px(300,yy)+4,yy,k)+palm(px(1300,yy)-4,yy,k)});
  [[40,520,1.1],[170,500,.9],[1430,505,1],[1560,525,1.2],[560,452,.5],[1040,452,.5],[620,446,.4],[980,446,.4]].forEach(function(a){t+=round(a[0],a[1],a[2])});
  var te=document.getElementById('trees');if(te)te.innerHTML=t;
})();
</script>
</body>
</html>