/* ====== EDIT HERE ====== */
const HER_NAME = "Arooshyyy";
const MET_DATE = new Date("2025-03-17T00:00:00");
const REASONS = [
 "Your beautiful smile 😊","Your caring heart 💗","The way you make me laugh 😂","You understand me like no one else 🥺",
 "Your cute little mood swings 🙈","You made a stranger your whole world 🌍","How safe I feel with you 🏡","Simply because you are YOU 💖"];
/* ======================= */
const $=s=>document.querySelector(s), page=document.body.dataset.page;
document.querySelectorAll('.nav a').forEach(a=>{if(a.dataset.p===page)a.classList.add('on')});

// floating hearts background
const bg=$('#bg'), em=['💖','💗','✨','💕','🌸','⭐'];
function floaty(){const s=document.createElement('span');s.textContent=em[Math.random()*em.length|0];
 s.style.left=Math.random()*100+'vw';s.style.fontSize=(14+Math.random()*22)+'px';
 s.style.animationDuration=(6+Math.random()*6)+'s';bg.appendChild(s);setTimeout(()=>s.remove(),12000)}
setInterval(floaty,500);

if(page==='home'){
 let i=0;const t=$('#typed');(function type(){t.textContent=HER_NAME.slice(0,i++)+(i<=HER_NAME.length?'|':'');if(i<=HER_NAME.length)setTimeout(type,150)})();
 const tick=()=>{let ms=Date.now()-MET_DATE,x=Math.floor(ms/1000);
  $('#d').textContent=Math.floor(x/86400);$('#h').textContent=Math.floor(x%86400/3600);
  $('#m').textContent=Math.floor(x%3600/60);$('#s').textContent=x%60};tick();setInterval(tick,1000);
 $('#heartBtn').onclick=()=>{for(let k=0;k<25;k++)setTimeout(floaty,k*40)};
}
if(page==='story'){
 const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('show')),{threshold:.2});
 document.querySelectorAll('.ev').forEach(el=>io.observe(el));
}
if(page==='reasons'){
 $('#cards').innerHTML=REASONS.map(r=>`<div class="flip"><div><b>💝</b><p>${r}</p></div></div>`).join('');
 document.querySelectorAll('.flip').forEach(c=>c.onclick=()=>c.classList.toggle('on'));
}
if(page==='game'){
 let score=0,time=20,run=false,tm,sp,best=+localStorage.getItem('arBest')||0;
 $('#best').textContent=best;
 $('#startBtn').onclick=()=>{if(run)return;run=true;score=0;time=20;$('#score').textContent=0;$('#time').textContent=20;
  $('#gmsg').style.display='none';$('#result').textContent='';
  sp=setInterval(drop,550);
  tm=setInterval(()=>{$('#time').textContent=--time;if(time<=0)end()},1000)};
 function drop(){const h=document.createElement('div');h.className='fall';h.textContent=['💖','💗','💕','💘'][Math.random()*4|0];
  h.style.left=Math.random()*85+'%';h.style.animationDuration=(2+Math.random()*1.8)+'s';
  const hit=e=>{e.preventDefault();if(!run)return;$('#score').textContent=++score;h.textContent='✨';setTimeout(()=>h.remove(),150)};
  h.addEventListener('pointerdown',hit);$('#arena').appendChild(h);setTimeout(()=>h.remove(),4000)}
 function end(){run=false;clearInterval(tm);clearInterval(sp);document.querySelectorAll('.fall').forEach(f=>f.remove());
  const g=$('#gmsg');g.style.display='flex';g.textContent=`You caught ${score} hearts! 💘`;
  if(score>best){best=score;localStorage.setItem('arBest',best);$('#best').textContent=best}
  $('#result').textContent=score>=20?"Wow! You've stolen my heart completely 😍":"Cute! But you already have my whole heart 💞"}
}
if(page==='letter'){
 $('#env').onclick=()=>{$('#env').classList.add('open');const l=$('#letter');l.classList.add('show');
  l.querySelectorAll('p').forEach((p,i)=>p.style.animationDelay=(i*1.1+.5)+'s')}
}
if(page==='surprise'){
 const cv=$('#confetti'),c=cv.getContext('2d');let P=[];
 const size=()=>{cv.width=innerWidth;cv.height=innerHeight};size();addEventListener('resize',size);
 function boom(){for(let i=0;i<180;i++)P.push({x:innerWidth/2,y:innerHeight/2,vx:(Math.random()-.5)*16,vy:Math.random()*-14-2,r:Math.random()*6+3,c:`hsl(${Math.random()*360},90%,65%)`});anim()}
 function anim(){c.clearRect(0,0,cv.width,cv.height);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.3;c.fillStyle=p.c;c.fillRect(p.x,p.y,p.r,p.r*1.6)});
  P=P.filter(p=>p.y<cv.height+20);if(P.length)requestAnimationFrame(anim)}
 $('#blow').onclick=()=>{document.querySelector('.candles').classList.add('off');$('#cakeTxt').textContent='Your wish will come true 🌟';
  $('#final').classList.remove('hidden');$('#final').classList.add('show');boom();setTimeout(boom,700);$('#blow').style.display='none'};
}

/* ===== Gallery ===== */
/* Put your photos inside the "photos" folder as 1.jpg ... 10.jpg and edit captions below */
const PHOTOS=[
 {src:"photos/1.jpg",cap:"That cute hoodie look 🌺"},
 {src:"photos/2.jpg",cap:"Cake all over your face 🎂😂"},
 {src:"photos/3.jpg",cap:"Elegant on the stairs ✨"},
 {src:"photos/4.jpg",cap:"My pink saree queen 💗"},
 {src:"photos/5.jpg",cap:"A rose for my rose 🌹"},
 {src:"photos/6.jpg",cap:"Red looks so good on you ❤️"},
 {src:"photos/7.jpg",cap:"Those eyes though 😍"},
 {src:"photos/8.jpg",cap:"Cutest pout ever 😘"},
 {src:"photos/9.jpg",cap:"My sunshine in yellow 🌼"},
 {src:"photos/10.jpg",cap:"Red lips, my weakness 💋"}];
if(page==='gallery'){
 const g=$('#gal'),lb=$('#lb');let cur=0;
 g.innerHTML=PHOTOS.map((p,i)=>`<div class="pol" data-i="${i}" style="--r:${(i%2?1:-1)*(1+i%3)}deg"><img src="${p.src}" alt="${p.cap}"><p>${p.cap}</p></div>`).join('');
 // fallback: if photos/N.jpg is missing, try N.jpg beside the page; else show a placeholder
 g.querySelectorAll('img').forEach(im=>im.addEventListener('error',()=>{
  if(!im.dataset.t){im.dataset.t=1;im.src=im.getAttribute('src').replace('photos/','')}
  else{const d=document.createElement('div');d.className='ph';d.textContent='📷';im.replaceWith(d)}}));
 const show=i=>{cur=(i+PHOTOS.length)%PHOTOS.length;$('#lbImg').src=PHOTOS[cur].src;$('#lbCap').textContent=PHOTOS[cur].cap;lb.classList.add('on')};
 g.onclick=e=>{const c=e.target.closest('.pol');if(c)show(+c.dataset.i)};
 $('#lbX').onclick=()=>lb.classList.remove('on');
 $('#lbP').onclick=()=>show(cur-1);$('#lbN').onclick=()=>show(cur+1);
 lb.onclick=e=>{if(e.target===lb)lb.classList.remove('on')};
 addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')lb.classList.remove('on');if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
 let sx=0;lb.addEventListener('touchstart',e=>sx=e.touches[0].clientX);
 lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(cur+(d<0?1:-1))});
}
