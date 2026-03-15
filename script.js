'use strict';

/* ═══════════════════════════════════════════
   AQUILA Coffee — script.js
   All interactions, canvas, cart & payment
═══════════════════════════════════════════ */

/* ── Loader */
  window.addEventListener('load',()=>setTimeout(()=>document.getElementById('loader').classList.add('gone'),1700));

  /* ── Cursor */
  const cur=document.getElementById('cursor');
  document.addEventListener('mousemove',e=>{cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px';});
  document.querySelectorAll('a,button,.mi,.oc,.rs').forEach(el=>{
    el.addEventListener('mouseenter',()=>cur.classList.add('big'));
    el.addEventListener('mouseleave',()=>cur.classList.remove('big'));
  });
  document.addEventListener('mouseleave',()=>cur.style.opacity='0');
  document.addEventListener('mouseenter',()=>cur.style.opacity='1');

  /* ── Hero canvas */
  (function(){
    const c=document.getElementById('heroCanvas');
    if(!c)return;
    const ctx=c.getContext('2d');
    function resize(){c.width=c.offsetWidth;c.height=c.offsetHeight;}
    resize();window.addEventListener('resize',resize);
    const pts=Array.from({length:75},()=>({x:Math.random()*c.width,y:Math.random()*c.height,vy:-(Math.random()*.35+.08),vx:(Math.random()-.5)*.12,r:Math.random()*1.3+.3,a:Math.random()*.45+.08,t:Math.random()*Math.PI*2,ts:Math.random()*.018+.004}));
    function loop(){
      ctx.clearRect(0,0,c.width,c.height);
      const g=ctx.createRadialGradient(c.width*.66,c.height*.5,0,c.width*.66,c.height*.5,c.width*.58);
      g.addColorStop(0,'rgba(30,18,6,.48)');g.addColorStop(1,'rgba(8,8,8,0)');
      ctx.fillStyle=g;ctx.fillRect(0,0,c.width,c.height);
      for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
        const dx=pts[i].x-pts[j].x,dy=pts[i].y-pts[j].y,d=Math.sqrt(dx*dx+dy*dy);
        if(d<95){ctx.beginPath();ctx.moveTo(pts[i].x,pts[i].y);ctx.lineTo(pts[j].x,pts[j].y);ctx.strokeStyle=`rgba(200,155,70,${.034*(1-d/95)})`;ctx.lineWidth=.5;ctx.stroke();}
      }
      pts.forEach(p=>{
        p.x+=p.vx+Math.sin(p.t)*.1;p.y+=p.vy;p.t+=p.ts;
        if(p.y<-8){p.y=c.height+8;p.x=Math.random()*c.width;}
        ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fillStyle=`rgba(200,155,70,${p.a*(0.7+0.3*Math.sin(p.t))})`;ctx.fill();
      });
      requestAnimationFrame(loop);
    }
    loop();
  })();

  /* ── Cup canvas */
  (function(){
    const c=document.getElementById('cupCanvas');
    if(!c)return;
    const ctx=c.getContext('2d'),W=c.width,H=c.height;
    const steam=Array.from({length:16},()=>({x:W/2+(Math.random()-.5)*55,y:H*.35-Math.random()*36,vy:-(Math.random()*.7+.28),vx:(Math.random()-.5)*.28,r:Math.random()*5+2,a:Math.random()*.22+.05,life:Math.random()}));
    function rs(p){p.x=W/2+(Math.random()-.5)*55;p.y=H*.35;p.vy=-(Math.random()*.7+.28);p.vx=(Math.random()-.5)*.28;p.r=Math.random()*5+2;p.a=Math.random()*.22+.05;p.life=0;}
    function drawCup(){
      const cx=W/2,cy=H/2+18;
      const gw=ctx.createRadialGradient(cx,cy-18,0,cx,cy-18,175);
      gw.addColorStop(0,'rgba(200,135,35,.07)');gw.addColorStop(1,'rgba(8,8,8,0)');
      ctx.fillStyle=gw;ctx.fillRect(0,0,W,H);
      ctx.beginPath();ctx.ellipse(cx,cy+92,86,13,0,0,Math.PI*2);ctx.fillStyle='#181008';ctx.fill();ctx.strokeStyle='rgba(200,150,65,.28)';ctx.lineWidth=1;ctx.stroke();
      const bg=ctx.createLinearGradient(cx-66,0,cx+66,0);
      bg.addColorStop(0,'#0d0703');bg.addColorStop(.3,'#1c1106');bg.addColorStop(.7,'#150d05');bg.addColorStop(1,'#090503');
      ctx.beginPath();ctx.moveTo(cx-66,cy-52);ctx.bezierCurveTo(cx-66,cy-52,cx-76,cy+58,cx-46,cy+80);ctx.lineTo(cx+46,cy+80);ctx.bezierCurveTo(cx+76,cy+58,cx+66,cy-52,cx+66,cy-52);ctx.closePath();ctx.fillStyle=bg;ctx.fill();ctx.strokeStyle='rgba(200,150,65,.22)';ctx.lineWidth=1;ctx.stroke();
      const sg=ctx.createRadialGradient(cx-18,cy-60,0,cx,cy-52,66);
      sg.addColorStop(0,'#382010');sg.addColorStop(.5,'#1c0e06');sg.addColorStop(1,'#0d0602');
      ctx.beginPath();ctx.ellipse(cx,cy-52,66,13,0,0,Math.PI*2);ctx.fillStyle=sg;ctx.fill();ctx.strokeStyle='rgba(200,150,65,.18)';ctx.lineWidth=1;ctx.stroke();
      ctx.save();ctx.beginPath();ctx.ellipse(cx,cy-52,63,12,0,0,Math.PI*2);ctx.clip();
      ctx.beginPath();ctx.arc(cx,cy-52,20,0,Math.PI*2);ctx.strokeStyle='rgba(215,175,95,.16)';ctx.lineWidth=7;ctx.stroke();
      ctx.beginPath();ctx.moveTo(cx,cy-70);ctx.bezierCurveTo(cx+9,cy-62,cx+9,cy-44,cx,cy-37);ctx.bezierCurveTo(cx-9,cy-44,cx-9,cy-62,cx,cy-70);ctx.strokeStyle='rgba(215,175,95,.22)';ctx.lineWidth=1.8;ctx.stroke();ctx.restore();
      ctx.beginPath();ctx.ellipse(cx,cy-52,66,13,0,0,Math.PI*2);ctx.strokeStyle='rgba(200,150,65,.38)';ctx.lineWidth=1.4;ctx.stroke();
      ctx.beginPath();ctx.moveTo(cx+66,cy-18);ctx.bezierCurveTo(cx+105,cy-18,cx+105,cy+52,cx+66,cy+52);ctx.strokeStyle='rgba(200,150,65,.28)';ctx.lineWidth=9;ctx.lineCap='round';ctx.stroke();ctx.strokeStyle='#0d0703';ctx.lineWidth=5;ctx.stroke();
      ctx.beginPath();ctx.ellipse(cx,cy-57,68,14,0,0,Math.PI*2);ctx.fillStyle='#181008';ctx.fill();ctx.strokeStyle='rgba(200,150,65,.32)';ctx.lineWidth=1.2;ctx.stroke();
    }
    function loop(){
      ctx.clearRect(0,0,W,H);drawCup();
      steam.forEach(p=>{
        p.x+=p.vx+Math.sin(p.life*3)*.18;p.y+=p.vy;p.life+=.006;p.r+=.04;
        const alpha=p.a*(1-p.life)*(p.life<.2?p.life/.2:1);
        if(alpha<=0||p.life>=1){rs(p);return;}
        ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=`rgba(200,150,85,${alpha})`;ctx.fill();
      });
      requestAnimationFrame(loop);
    }
    loop();
  })();

  /* ── Scroll reveal */
  const ro=new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');ro.unobserve(e.target);}});
  },{threshold:.1,rootMargin:'0px 0px -50px 0px'});
  document.querySelectorAll('[data-r]').forEach(el=>ro.observe(el));

  /* ── Nav scroll */
  const navEl=document.getElementById('nav');
  window.addEventListener('scroll',()=>navEl.classList.toggle('scrolled',window.scrollY>60),{passive:true});

  /* ── Mobile menu */
  const ham=document.getElementById('hamburger'),mob=document.getElementById('mobMenu');
  let mobOpen=false;
  function toggleMob(){
    mobOpen=!mobOpen;mob.classList.toggle('open',mobOpen);document.body.style.overflow=mobOpen?'hidden':'';
    const s=ham.querySelectorAll('span');
    s[0].style.transform=mobOpen?'translateY(7px) rotate(45deg)':'';
    s[1].style.transform=mobOpen?'translateY(-7px) rotate(-45deg)':'';
  }
  ham.addEventListener('click',toggleMob);
  mob.querySelectorAll('a:not(#mobReserve)').forEach(a=>a.addEventListener('click',()=>{if(mobOpen)toggleMob();}));

  /* ── Menu Data + SVG drink illustrations */
  const menuData=[
    {idx:'01',name:'Obsidian Espresso',tag:'Hot · Espresso',desc:'Nine bars, slow extraction. Thick crema, dark chocolate, whisper of dried fruit.',price:'₦2,500',pNum:2500,origin:'Ethiopia · Dark',cat:'hot',
     svg:`<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="240" fill="#0d0a06"/><ellipse cx="160" cy="195" rx="75" ry="10" fill="#1a1008" stroke="rgba(200,150,65,.3)" stroke-width="1"/><path d="M100 110 C100 110 92 168 115 185 L205 185 C228 168 220 110 220 110 Z" fill="#120c04" stroke="rgba(200,150,65,.25)" stroke-width="1"/><ellipse cx="160" cy="110" rx="60" ry="12" fill="#2a1a08" stroke="rgba(200,150,65,.4)" stroke-width="1.2"/><ellipse cx="160" cy="107" rx="58" ry="11" fill="#1e1106"/><path d="M130 107 Q160 100 190 107" fill="none" stroke="rgba(220,175,90,.3)" stroke-width="6"/><path d="M220 135 Q248 130 248 155 Q248 175 220 175" fill="none" stroke="rgba(200,150,65,.35)" stroke-width="8" stroke-linecap="round"/><path d="M220 135 Q242 130 242 155 Q242 175 220 175" fill="none" stroke="#0d0a06" stroke-width="5"/><text x="160" y="225" text-anchor="middle" font-family="'DM Mono',monospace" font-size="9" letter-spacing="4" fill="rgba(200,150,65,.35)">ESPRESSO</text></svg>`},
    {idx:'02',name:'Pour Over',tag:'Hot · Filter',desc:'Four-minute pour, ground to order. Clean, transparent. Honors the terroir.',price:'₦3,200',pNum:3200,origin:'Colombia · Medium',cat:'hot',
     svg:`<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="240" fill="#0d0a06"/><path d="M110 55 L150 130 L170 130 L210 55 Z" fill="#181008" stroke="rgba(200,150,65,.3)" stroke-width="1"/><rect x="148" y="130" width="24" height="60" fill="#120c04" stroke="rgba(200,150,65,.2)" stroke-width="1"/><ellipse cx="160" cy="195" rx="50" ry="9" fill="#1a1008" stroke="rgba(200,150,65,.3)" stroke-width="1"/><path d="M145 190 C145 190 138 155 148 134 L172 134 C182 155 175 190 175 190 Z" fill="#150f06"/><ellipse cx="160" cy="190" rx="30" ry="6" fill="#1e1408" stroke="rgba(200,150,65,.25)" stroke-width="1"/><line x1="160" y1="55" x2="160" y2="30" stroke="rgba(200,150,65,.2)" stroke-width="1"/><ellipse cx="160" cy="27" rx="14" ry="5" fill="#1a1008" stroke="rgba(200,150,65,.25)" stroke-width="1"/><path d="M148 80 Q160 75 172 80" fill="none" stroke="rgba(200,150,65,.15)" stroke-width="1"/><text x="160" y="225" text-anchor="middle" font-family="'DM Mono',monospace" font-size="9" letter-spacing="4" fill="rgba(200,150,65,.35)">POUR OVER</text></svg>`},
    {idx:'03',name:'Flat White',tag:'Hot · Milk',desc:'Microfoam stretched to velvet. Two ristrettos, precisely tempered. Absolute.',price:'₦3,000',pNum:3000,origin:'Kenya · Medium',cat:'hot',
     svg:`<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="240" fill="#0d0a06"/><ellipse cx="160" cy="195" rx="78" ry="11" fill="#181008" stroke="rgba(200,150,65,.28)" stroke-width="1"/><path d="M95 115 C93 150 105 182 130 190 L190 190 C215 182 227 150 225 115 Z" fill="#120c04" stroke="rgba(200,150,65,.22)" stroke-width="1"/><ellipse cx="160" cy="115" rx="65" ry="13" fill="#251808" stroke="rgba(200,150,65,.38)" stroke-width="1.2"/><ellipse cx="160" cy="112" rx="62" ry="11" fill="#e8d8b8" opacity=".06"/><path d="M135 112 Q155 106 175 112 Q165 118 155 115 Q145 118 135 112 Z" fill="rgba(220,195,140,.12)"/><path d="M225 140 Q255 138 255 160 Q255 180 225 180" fill="none" stroke="rgba(200,150,65,.32)" stroke-width="9" stroke-linecap="round"/><path d="M225 140 Q249 138 249 160 Q249 180 225 180" fill="none" stroke="#0d0a06" stroke-width="6"/><text x="160" y="225" text-anchor="middle" font-family="'DM Mono',monospace" font-size="9" letter-spacing="4" fill="rgba(200,150,65,.35)">FLAT WHITE</text></svg>`},
    {idx:'04',name:'Cold Brew Vault',tag:'Cold · Immersion',desc:'24-hour steep. Silk-smooth, zero bitterness. Infinite depth.',price:'₦3,800',pNum:3800,origin:'Brazil · Dark',cat:'cold',
     svg:`<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="240" fill="#060810"/><rect x="105" y="40" width="110" height="160" rx="8" fill="#080c14" stroke="rgba(100,160,220,.18)" stroke-width="1"/><rect x="110" y="45" width="100" height="150" rx="6" fill="#0a1020"/><rect x="110" y="125" width="100" height="70" rx="0" fill="#0e1828" rx="0"/><path d="M110 125 Q160 118 210 125" fill="#1a2a1a" opacity=".4"/><rect x="110" y="125" width="100" height="4" fill="rgba(80,140,200,.12)"/><line x1="128" y1="70" x2="128" y2="110" stroke="rgba(100,160,220,.15)" stroke-width="1"/><line x1="145" y1="60" x2="145" y2="115" stroke="rgba(100,160,220,.1)" stroke-width="1"/><rect x="150" y="28" width="20" height="14" rx="3" fill="#0d1220" stroke="rgba(100,160,220,.2)" stroke-width="1"/><rect x="155" y="22" width="10" height="8" rx="2" fill="#0a0e18" stroke="rgba(100,160,220,.15)" stroke-width="1"/><circle cx="195" cy="70" r="3" fill="rgba(100,160,220,.4)"/><circle cx="188" cy="90" r="2" fill="rgba(100,160,220,.3)"/><text x="160" y="225" text-anchor="middle" font-family="'DM Mono',monospace" font-size="9" letter-spacing="4" fill="rgba(100,160,220,.4)">COLD BREW</text></svg>`},
    {idx:'05',name:'Nitro Cascade',tag:'Cold · Nitrogen',desc:'On tap, nitrogen-charged. Cascading pour, creamy head.',price:'₦4,200',pNum:4200,origin:'Guatemala · Dark',cat:'cold',
     svg:`<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="240" fill="#060810"/><rect x="120" y="35" width="80" height="170" rx="4" fill="#08090e" stroke="rgba(200,150,65,.22)" stroke-width="1"/><rect x="125" y="40" width="70" height="160" rx="2" fill="#0c0e16"/><rect x="125" y="40" width="70" height="28" fill="#e8dfc8" opacity=".07" rx="2"/><path d="M125 68 Q160 62 195 68" fill="#1a1608" opacity=".6"/><rect x="125" y="68" width="70" height="132" rx="0" fill="#0e1020"/><circle cx="138" cy="90" r="2" fill="rgba(200,150,65,.2)"/><circle cx="145" cy="110" r="1.5" fill="rgba(200,150,65,.15)"/><circle cx="135" cy="130" r="2" fill="rgba(200,150,65,.18)"/><circle cx="150" cy="150" r="1.5" fill="rgba(200,150,65,.12)"/><circle cx="180" cy="100" r="1.5" fill="rgba(200,150,65,.15)"/><circle cx="175" cy="125" r="2" fill="rgba(200,150,65,.18)"/><circle cx="183" cy="155" r="1.5" fill="rgba(200,150,65,.12)"/><text x="160" y="225" text-anchor="middle" font-family="'DM Mono',monospace" font-size="9" letter-spacing="4" fill="rgba(200,150,65,.35)">NITRO</text></svg>`},
    {idx:'06',name:'Midnight Iced',tag:'Cold · Espresso',desc:'Double ristretto over a single ice sphere. Evolves as it melts.',price:'₦3,500',pNum:3500,origin:'Kenya · Medium',cat:'cold',
     svg:`<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="240" fill="#060810"/><path d="M115 50 L105 190 L215 190 L205 50 Z" fill="#08090e" stroke="rgba(100,160,220,.2)" stroke-width="1"/><path d="M116 52 L107 175 L213 175 L204 52 Z" fill="#0c0e18"/><circle cx="160" cy="130" r="45" fill="#0e1520" stroke="rgba(100,160,220,.15)" stroke-width="1"/><circle cx="160" cy="130" r="43" fill="none" stroke="rgba(140,190,230,.08)" stroke-width="1"/><path d="M120 130 Q160 120 200 130" fill="none" stroke="rgba(100,160,220,.18)" stroke-width="1"/><rect x="155" y="40" width="10" height="14" fill="rgba(100,160,220,.3)" rx="1"/><line x1="109" y1="80" x2="205" y2="80" stroke="rgba(100,160,220,.1)" stroke-width="1"/><text x="160" y="225" text-anchor="middle" font-family="'DM Mono',monospace" font-size="9" letter-spacing="4" fill="rgba(100,160,220,.4)">ICED</text></svg>`},
    {idx:'07',name:'Geisha Pour',tag:'Rare · Filter',desc:'Panama Geisha. Jasmine, peach, luminous mouthfeel. 6 cups daily.',price:'₦7,500',pNum:7500,origin:'Panama · Light',cat:'rare',
     svg:`<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="240" fill="#0a0a08"/><path d="M110 55 L148 130 L172 130 L210 55 Z" fill="#16140c" stroke="rgba(220,195,130,.3)" stroke-width="1"/><rect x="146" y="130" width="28" height="55" fill="#120f08" stroke="rgba(220,195,130,.2)" stroke-width="1"/><ellipse cx="160" cy="190" rx="52" ry="9" fill="#1a1808" stroke="rgba(220,195,130,.3)" stroke-width="1"/><path d="M146 134 L148 185 L172 185 L174 134 Z" fill="#1a1608" opacity=".7"/><ellipse cx="160" cy="185" rx="30" ry="6" fill="#201e10" stroke="rgba(220,195,130,.25)" stroke-width="1"/><circle cx="128" cy="80" r="8" fill="rgba(220,195,130,.06)" stroke="rgba(220,195,130,.2)" stroke-width=".5"/><circle cx="192" cy="72" r="6" fill="rgba(220,195,130,.05)" stroke="rgba(220,195,130,.18)" stroke-width=".5"/><circle cx="175" cy="90" r="4" fill="rgba(220,195,130,.06)" stroke="rgba(220,195,130,.15)" stroke-width=".5"/><text x="160" y="225" text-anchor="middle" font-family="'DM Mono',monospace" font-size="9" letter-spacing="4" fill="rgba(220,195,130,.4)">GEISHA</text></svg>`},
    {idx:'08',name:'Yemen Mocha Ibrik',tag:'Rare · Ibrik',desc:'Traditional copper ibrik. Cardamom-kissed. Unchanged for centuries.',price:'₦6,000',pNum:6000,origin:'Yemen · Medium-Dark',cat:'rare',
     svg:`<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="240" fill="#0a0806"/><path d="M130 160 Q125 100 140 80 Q160 65 180 80 Q195 100 190 160 Z" fill="#1c1008" stroke="rgba(200,150,65,.35)" stroke-width="1"/><ellipse cx="160" cy="162" rx="33" ry="8" fill="#241408" stroke="rgba(200,150,65,.3)" stroke-width="1"/><path d="M155 78 Q160 55 165 45 Q170 38 172 45 Q170 55 165 78 Z" fill="#1c1008" stroke="rgba(200,150,65,.3)" stroke-width="1"/><ellipse cx="165" cy="43" rx="8" ry="5" fill="#241a08" stroke="rgba(200,150,65,.3)" stroke-width="1"/><path d="M190 110 Q218 105 218 128 Q218 148 190 148" fill="none" stroke="rgba(200,150,65,.4)" stroke-width="7" stroke-linecap="round"/><path d="M130 125 Q115 125 115 130 Q115 135 130 135" fill="none" stroke="rgba(200,150,65,.3)" stroke-width="5" stroke-linecap="round"/><ellipse cx="160" cy="88" rx="18" ry="5" fill="#2a1808" stroke="rgba(200,150,65,.25)" stroke-width="1"/><text x="160" y="225" text-anchor="middle" font-family="'DM Mono',monospace" font-size="9" letter-spacing="4" fill="rgba(200,150,65,.35)">IBRIK</text></svg>`},
    {idx:'09',name:'Black Honey Reserve',tag:'Rare · Filter',desc:'El Salvador. Black honey process. The most labor-intensive method. Fridays only.',price:'₦8,500',pNum:8500,origin:'El Salvador · Light',cat:'rare',
     svg:`<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="240" fill="#0a0806"/><path d="M115 55 L152 132 L168 132 L205 55 Z" fill="#1a1208" stroke="rgba(180,140,80,.3)" stroke-width="1"/><rect x="150" y="132" width="20" height="52" fill="#140e06" stroke="rgba(180,140,80,.2)" stroke-width="1"/><ellipse cx="160" cy="188" rx="42" ry="8" fill="#1e1608" stroke="rgba(180,140,80,.28)" stroke-width="1"/><path d="M150 136 L152 184 L168 184 L170 136 Z" fill="#1c1608" opacity=".8"/><path d="M140 75 Q148 68 156 75 Q148 82 140 75 Z" fill="rgba(180,140,80,.12)"/><path d="M164 68 Q172 62 178 68 Q172 74 164 68 Z" fill="rgba(180,140,80,.1)"/><path d="M152 88 Q158 83 163 88 Q158 93 152 88 Z" fill="rgba(180,140,80,.1)"/><text x="160" y="225" text-anchor="middle" font-family="'DM Mono',monospace" font-size="9" letter-spacing="4" fill="rgba(180,140,80,.35)">BLACK HONEY</text></svg>`},
  ];

  /* ── Render Menu Cards — FIX 2 */
  const mgrid=document.getElementById('menuGrid');
  mgrid.innerHTML=menuData.map(d=>`
    <div class="mi" data-cat="${d.cat}" data-idx="${d.idx}">
      <div class="mi-img">${d.svg}</div>
      <div class="mi-body">
        <div class="mi-idx">${d.idx}</div>
        <div class="mi-name">${d.name}</div>
        <div class="mi-tag">${d.tag}</div>
        <div class="mi-desc">${d.desc}</div>
        <div class="mi-foot">
          <div class="mi-price">${d.price}</div>
          <button class="mi-order" data-idx="${d.idx}">+ Add to Order</button>
        </div>
      </div>
    </div>`).join('');

  // entrance animation
  document.querySelectorAll('.mi').forEach((el,i)=>{
    el.style.opacity='0';el.style.transform='translateY(18px)';
    setTimeout(()=>{el.style.transition='opacity .55s ease,transform .55s ease,background .35s';el.style.opacity='1';el.style.transform='';},i*70+300);
  });

  /* ── Filter buttons */
  document.querySelectorAll('.fb').forEach(btn=>{
    btn.addEventListener('click',()=>{
      document.querySelectorAll('.fb').forEach(b=>b.classList.remove('on'));btn.classList.add('on');
      const f=btn.dataset.f;let vi=0;
      document.querySelectorAll('.mi').forEach(item=>{
        const match=f==='all'||item.dataset.cat===f;
        if(!match){item.style.opacity='0';item.style.transform='translateY(10px)';setTimeout(()=>item.classList.add('hide'),260);}
        else{item.classList.remove('hide');const delay=vi++*55;setTimeout(()=>{item.style.transition=`opacity .45s ease ${delay}ms,transform .45s ease ${delay}ms,background .35s`;requestAnimationFrame(()=>{item.style.opacity='1';item.style.transform='';});},50);}
      });
    });
  });

  /* ── Cart / Order System */
  let cart={};

  function getItemByIdx(idx){return menuData.find(d=>d.idx===idx);}

  /* Update nav badge */
  function updateNavBadge(){
    const badge=document.getElementById('navCartBadge');
    const total=Object.values(cart).reduce((s,q)=>s+q,0);
    badge.textContent=total;
    if(total>0){
      badge.classList.add('show');
      badge.classList.remove('bump');
      void badge.offsetWidth; // reflow to restart animation
      badge.classList.add('bump');
    } else {
      badge.classList.remove('show');
    }
  }

  /* Toast */
  let toastTimer;
  function showToast(name){
    const toast=document.getElementById('toast');
    document.getElementById('toastName').textContent=name;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer=setTimeout(()=>toast.classList.remove('show'),2800);
  }

  function renderCart(){
    const itemsEl=document.getElementById('cartItems');
    const emptyEl=document.getElementById('cartEmpty');
    const totalEl=document.getElementById('cartTotal');
    const keys=Object.keys(cart).filter(k=>cart[k]>0);
    if(keys.length===0){
      itemsEl.innerHTML='';
      if(emptyEl)emptyEl.style.display='block';
      totalEl.textContent='₦0';
      updateNavBadge();
      return;
    }
    if(emptyEl)emptyEl.style.display='none';
    let total=0;
    itemsEl.innerHTML=keys.map(idx=>{
      const item=getItemByIdx(idx);
      const qty=cart[idx];
      total+=item.pNum*qty;
      return `<div class="oi">
        <div class="oi-name">${item.name}</div>
        <div class="oi-price">${item.price}</div>
        <div class="oi-qty">
          <button class="qty-btn" data-action="dec" data-idx="${idx}">−</button>
          <span class="qty-num">${qty}</span>
          <button class="qty-btn" data-action="inc" data-idx="${idx}">+</button>
        </div>
        <button class="oi-remove" data-idx="${idx}">✕</button>
      </div>`;
    }).join('');
    totalEl.textContent='₦'+total.toLocaleString();
    updateNavBadge();
  }

  function addToCart(idx){
    cart[idx]=(cart[idx]||0)+1;
    renderCart();
    renderQuickAdd();
    const item=getItemByIdx(idx);
    if(item) showToast(item.name);
    // flash add button
    document.querySelectorAll(`.mi-order[data-idx="${idx}"]`).forEach(btn=>{
      const orig=btn.textContent;
      btn.textContent='✓ Added';btn.style.background='#4a7a4a';
      setTimeout(()=>{btn.textContent=orig;btn.style.background='';},1200);
    });
  }

  // Nav cart button → scroll to order section
  document.getElementById('navCart').addEventListener('click',()=>{
    const orderSec=document.getElementById('order');
    if(orderSec) window.scrollTo({top:orderSec.getBoundingClientRect().top+window.pageYOffset-80,behavior:'smooth'});
  });

  // Quick-add list in order section
  function renderQuickAdd(){
    const el=document.getElementById('quickAddList');
    if(!el)return;
    el.innerHTML=`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:1px;background:var(--g6);">`+
      menuData.map(d=>`
        <div style="background:var(--ink-3);padding:20px 22px;display:flex;align-items:center;gap:14px;transition:background .3s;" onmouseenter="this.style.background='var(--g6)'" onmouseleave="this.style.background='var(--ink-3)'">
          <div style="flex:1;">
            <div style="font-family:var(--serif);font-size:1.1rem;font-weight:300;color:var(--white);line-height:1.1;">${d.name}</div>
            <div style="font-family:var(--mono);font-size:.56rem;letter-spacing:.15em;text-transform:uppercase;color:var(--gold);margin-top:4px;">${d.price}</div>
          </div>
          <button class="mi-order" data-idx="${d.idx}" style="flex-shrink:0;">+ Add</button>
        </div>`).join('')+
      `</div>`;
  }
  renderQuickAdd();

  // Delegate cart button clicks
  document.addEventListener('click',e=>{
    if(e.target.classList.contains('mi-order')){ addToCart(e.target.dataset.idx); return; }
    if(e.target.classList.contains('qty-btn')){
      const idx=e.target.dataset.idx;
      if(e.target.dataset.action==='inc') cart[idx]=(cart[idx]||0)+1;
      else{ cart[idx]=(cart[idx]||1)-1; if(cart[idx]<=0)delete cart[idx]; }
      renderCart(); return;
    }
    if(e.target.classList.contains('oi-remove')){ delete cart[e.target.dataset.idx]; renderCart(); return; }
  });

  // Pickup / Delivery toggle in order section
  document.getElementById('otPickup').addEventListener('click',function(){
    this.classList.add('on');document.getElementById('otDelivery').classList.remove('on');
    document.getElementById('deliveryForm').classList.remove('show');
  });
  document.getElementById('otDelivery').addEventListener('click',function(){
    this.classList.add('on');document.getElementById('otPickup').classList.remove('on');
    document.getElementById('deliveryForm').classList.add('show');
  });

  // "Place Order" → open payment modal instead of inline success
  document.getElementById('placeOrderBtn').addEventListener('click',()=>{
    const keys=Object.keys(cart).filter(k=>cart[k]>0);
    if(keys.length===0){
      // shake the empty message
      const em=document.getElementById('cartEmpty');
      if(em){em.style.color='rgba(220,80,80,.7)';setTimeout(()=>em.style.color='',1200);}
      return;
    }
    openPayModal();
  });

  // "Order This Roast" → add Midnight Bloom + scroll to order
  document.getElementById('orderThisRoast').addEventListener('click',function(e){
    e.preventDefault();
    addToCart('07');
    window.scrollTo({top:document.getElementById('order').getBoundingClientRect().top+window.pageYOffset-80,behavior:'smooth'});
  });

  /* ── Payment Modal */
  (function(){
    const overlay=document.getElementById('payOverlay');
    let currentStep=1; // 1=order, 2=details, 3=payment
    const tabs=[null,document.getElementById('tabOrder'),document.getElementById('tabDetails'),document.getElementById('tabPayment')];
    const panels=[null,document.getElementById('panelOrder'),document.getElementById('panelDetails'),document.getElementById('panelPayment')];

    function setStep(n){
      currentStep=n;
      tabs.forEach((t,i)=>{if(!t)return;t.classList.toggle('active',i===n);t.classList.toggle('done',i<n);});
      panels.forEach((p,i)=>{if(!p)return;p.classList.toggle('active',i===n);});
    }

    function buildSummary(){
      const keys=Object.keys(cart).filter(k=>cart[k]>0);
      let total=0;
      document.getElementById('paySummary').innerHTML=keys.map(idx=>{
        const item=getItemByIdx(idx);
        const qty=cart[idx];
        total+=item.pNum*qty;
        return `<div class="ps-row">
          <div><span class="ps-name">${item.name}</span><span class="ps-qty">x${qty}</span></div>
          <span class="ps-price">₦${(item.pNum*qty).toLocaleString()}</span>
        </div>`;
      }).join('');
      document.getElementById('payTotal').textContent='₦'+total.toLocaleString();
    }

    window.openPayModal=function(){
      buildSummary();
      setStep(1);
      document.getElementById('paySuccess').classList.remove('show');
      // show all step content, hide success
      tabs.forEach((t,i)=>{if(t&&i>0)t.style.display='';});
      panels.forEach((p,i)=>{if(p&&i>0)p.style.display='';});
      overlay.classList.add('open');
      document.body.style.overflow='hidden';
    };

    function close(){
      overlay.classList.remove('open');
      document.body.style.overflow='';
    }

    document.getElementById('payClose').addEventListener('click',close);
    overlay.addEventListener('click',e=>{if(e.target===overlay)close();});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&overlay.classList.contains('open'))close();});

    // Step navigation
    document.getElementById('payBackToOrder').addEventListener('click',()=>{
      close();
      window.scrollTo({top:document.getElementById('order').getBoundingClientRect().top+window.pageYOffset-80,behavior:'smooth'});
    });
    document.getElementById('payToDetails').addEventListener('click',()=>setStep(2));
    document.getElementById('detailsBack').addEventListener('click',()=>setStep(1));
    document.getElementById('payToPayment').addEventListener('click',()=>{
      const name=document.getElementById('payName').value.trim();
      const phone=document.getElementById('payPhone').value.trim();
      const isDelivery=document.getElementById('payType').value==='delivery';
      const addr=document.getElementById('payAddr').value.trim();
      let ok=true;
      ['payName','payPhone'].forEach(id=>{
        const el=document.getElementById(id);
        if(!el.value.trim()){el.style.borderColor='rgba(220,80,80,.6)';ok=false;}
        else el.style.borderColor='';
      });
      if(isDelivery&&!addr){document.getElementById('payAddr').style.borderColor='rgba(220,80,80,.6)';ok=false;}
      else if(document.getElementById('payAddr'))document.getElementById('payAddr').style.borderColor='';
      if(!ok)return;
      setStep(3);
    });
    document.getElementById('paymentBack').addEventListener('click',()=>setStep(2));

    // Delivery/pickup toggle inside payment
    document.getElementById('payType').addEventListener('change',function(){
      const wrap=document.getElementById('payAddrWrap');
      wrap.style.display=this.value==='delivery'?'flex':'none';
    });

    // Payment method selection
    document.querySelectorAll('.pay-method').forEach(m=>{
      m.addEventListener('click',function(){
        document.querySelectorAll('.pay-method').forEach(x=>x.classList.remove('selected'));
        this.classList.add('selected');
        const method=this.dataset.method;
        ['methodTransfer','methodCard','methodWhatsapp','methodCash'].forEach(id=>{
          document.getElementById(id).style.display='none';
        });
        const map={transfer:'methodTransfer',card:'methodCard',whatsapp:'methodWhatsapp',cash:'methodCash'};
        if(map[method])document.getElementById(map[method]).style.display='block';
      });
    });

    // Place final order
    document.getElementById('placePayOrder').addEventListener('click',()=>{
      // generate ref
      const ref='VNT-'+Math.floor(1000+Math.random()*9000);
      document.getElementById('payRef').textContent='REF: '+ref;
      // hide all steps and tabs, show success
      tabs.forEach((t,i)=>{if(t&&i>0)t.style.display='none';});
      panels.forEach((p,i)=>{if(p&&i>0)p.style.display='none';});
      document.getElementById('paySuccess').classList.add('show');
      // clear cart
      cart={};renderCart();renderQuickAdd();
      // reset order section
      const panel=document.querySelector('.order-panel');
      if(panel)panel.style.display='';
      document.getElementById('orderSuccess').classList.remove('show');
    });

    // Done → close and go back to menu
    document.getElementById('payDone').addEventListener('click',()=>{
      close();
      window.scrollTo({top:document.getElementById('menu').getBoundingClientRect().top+window.pageYOffset-80,behavior:'smooth'});
    });
  })();

  /* ── Testimonials — FIX 4: 4 cards, one at a time */
  (function(){
    const track=document.getElementById('testiTrack');
    const dotsEl=document.getElementById('testiDots');
    const cards=Array.from(track.querySelectorAll('.tc'));
    const total=cards.length; // should be 4
    let cur=0,timer;
    // build dots
    cards.forEach((_,i)=>{
      const d=document.createElement('div');
      d.className='td'+(i===0?' on':'');
      d.addEventListener('click',()=>{clearInterval(timer);go(i);startAuto();});
      dotsEl.appendChild(d);
    });
    function updateDots(){document.querySelectorAll('.td').forEach((d,i)=>d.classList.toggle('on',i===cur));}
    function go(idx){
      cur=((idx%total)+total)%total;
      // always one-at-a-time regardless of screen size
      track.style.transform=`translateX(-${cur*100}%)`;
      updateDots();
    }
    function startAuto(){timer=setInterval(()=>go(cur+1),5000);}
    document.getElementById('tPrev').addEventListener('click',()=>{clearInterval(timer);go(cur-1);startAuto();});
    document.getElementById('tNext').addEventListener('click',()=>{clearInterval(timer);go(cur+1);startAuto();});
    go(0);startAuto();
  })();

  /* ── Parallax */
  const hc=document.querySelector('.hero-content'),hw=document.querySelector('.hero-bgword');
  window.addEventListener('scroll',()=>{
    const s=window.scrollY,vh=window.innerHeight;
    if(s>vh)return;
    if(hc){hc.style.transform=`translateY(${s*.16}px)`;hc.style.opacity=1-s/(vh*.62);}
    if(hw)hw.style.transform=`translateY(calc(-50% + ${s*.07}px))`;
  },{passive:true});

  /* ── Smooth scroll — FIX 5 */
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',function(e){
      const href=this.getAttribute('href');
      if(href==='#')return;
      const target=document.querySelector(href);
      if(!target)return;
      e.preventDefault();
      window.scrollTo({top:target.getBoundingClientRect().top+window.pageYOffset-80,behavior:'smooth'});
    });
  });

  /* ── Reservation modal — FIX 5 */
  (function(){
    const modal=document.getElementById('reserveModal');
    const formBody=document.getElementById('formBody');
    const success=document.getElementById('modalSuccess');
    function open(e){if(e)e.preventDefault();modal.classList.add('open');document.body.style.overflow='hidden';}
    function close(){modal.classList.remove('open');document.body.style.overflow='';setTimeout(()=>{success.classList.remove('show');formBody.style.display='';},420);}
    ['navReserve','ctaReserve','mobReserve'].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener('click',open);});
    document.getElementById('modalClose').addEventListener('click',close);
    modal.addEventListener('click',e=>{if(e.target===modal)close();});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
    document.getElementById('bookSubmit').addEventListener('click',()=>{
      const name=document.getElementById('bookName').value.trim();
      const date=document.getElementById('bookDate').value;
      const time=document.getElementById('bookTime').value;
      let ok=true;
      if(!name){document.getElementById('bookName').style.borderColor='rgba(220,80,80,.6)';ok=false;}else document.getElementById('bookName').style.borderColor='';
      if(!date){document.getElementById('bookDate').style.borderColor='rgba(220,80,80,.6)';ok=false;}else document.getElementById('bookDate').style.borderColor='';
      if(!time){document.getElementById('bookTime').style.borderColor='rgba(220,80,80,.6)';ok=false;}else document.getElementById('bookTime').style.borderColor='';
      if(!ok)return;
      formBody.style.display='none';success.classList.add('show');
    });
  })();