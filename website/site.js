{
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)'), clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const buzz=ms=>{ if(navigator.userActivation?.hasBeenActive) navigator.vibrate?.(ms); };

/* Motion: every moving thing is a spring. Setting a new target never restarts it, it goes on
   from where it is and as fast as it is. damping 1 = no overshoot; response = seconds to get there. */
const moving=new Set(); let clock=0;
class Spring{
  constructor(value,paint,damping=1,response=.4){ Object.assign(this,{value,target:value,speed:0,paint,damping,response}); }
  to(target,{speed=this.speed,damping=this.damping,response=this.response}={}){
    Object.assign(this,{target,speed,damping,response});
    if(calm.matches) return this.jump(target);
    moving.add(this); if(!clock) clock=requestAnimationFrame(tick);
  }
  jump(value){ this.value=this.target=value; this.speed=0; moving.delete(this); this.paint(value,0); }
  step(dt){
    const w=2*Math.PI/this.response, n=Math.ceil(dt*240);
    for(let i=0;i<n;i++){ this.speed+=(-w*w*(this.value-this.target)-2*this.damping*w*this.speed)*dt/n; this.value+=this.speed*dt/n; }
    const unit=this.unit||1;
    if(Math.abs(this.speed)<unit*.02&&Math.abs(this.value-this.target)<unit*.002){ this.value=this.target; this.speed=0; moving.delete(this); }
    this.paint(this.value,this.speed);
  }
}
let before=0;
function tick(now){ const dt=before?Math.min(.032,(now-before)/1000):.016; before=now; for(const s of [...moving]) s.step(dt); if(moving.size) clock=requestAnimationFrame(tick); else clock=before=0; }
// Where a throw would come to rest (scrolling's own slow-down), and the soft resistance past an edge
const project=(speed,rate=.99)=>speed/1000*rate/(1-rate);
const band=(over,size)=>over*size*.55/(size+.55*Math.abs(over));
const soft=(v,a,b,size)=>v<a?a-band(a-v,size):v>b?b+band(v-b,size):v;

/* Drag: follows the finger one to one from the spot it was taken, and hands its speed on at the end. */
function drag(el,{start,move,end,tap}){
  let from=null, trail=[];
  el.addEventListener('pointerdown',e=>{ if(e.button) return; from={x:e.clientX,y:e.clientY,far:false}; trail=[[e.timeStamp,e.clientX,e.clientY]]; el.setPointerCapture(e.pointerId); start?.(e); });
  el.addEventListener('pointermove',e=>{
    if(!from) return; const dx=e.clientX-from.x, dy=e.clientY-from.y;
    if(Math.hypot(dx,dy)>8) from.far=true;
    trail.push([e.timeStamp,e.clientX,e.clientY]); while(trail.length>2&&e.timeStamp-trail[0][0]>90) trail.shift();
    move(dx,dy,e,from.far);
  });
  const stop=e=>{
    if(!from) return; const far=from.far, [t0,x0,y0]=trail[0], [t1,x1,y1]=trail.at(-1), dt=Math.max(16,t1-t0)/1000, still=e.timeStamp-t1>80; from=null;
    if(!far&&e.type==='pointerup'&&tap) tap(e);
    end?.(still?0:(x1-x0)/dt,still?0:(y1-y0)/dt,far);
  };
  el.addEventListener('pointerup',stop); el.addEventListener('pointercancel',stop);
}
const seen=(el,fn,amount=.4)=>{ if(el) new IntersectionObserver((r,o)=>{ if(r[0].isIntersecting){ o.disconnect(); fn(); } },{threshold:amount}).observe(el); };

/* Floating bar */
const bar=$('.bar'), main=$('.hero .btn');
const under=()=>bar.classList.toggle('up',scrollY>24); under(); addEventListener('scroll',under,{passive:true});
if(main){
  new IntersectionObserver(([r])=>bar.classList.toggle('cta',!r.isIntersecting&&r.boundingClientRect.top<0),{rootMargin:'-70px 0px 0px'}).observe(main);
  // The mark behind the links slides to the part of the page that is being read
  const mark=$('.mark'), links=$$('.links a'), x=new Spring(0,v=>mark.style.transform=`translateX(${v}px)`,1,.32), w=new Spring(0,v=>mark.style.width=v+'px',1,.32);
  const spots=links.map(a=>$(a.getAttribute('href'))); let at=-1;
  const read=()=>{ const line=innerHeight*.4; let n=-1; spots.forEach((s,i)=>{ if(s&&s.getBoundingClientRect().top<line) n=i; }); if(n===at) return;
    const first=at<0; at=n; links.forEach((a,i)=>i===n?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')); mark.style.opacity=n<0?0:1;
    if(n>=0) for(const [s,v] of [[x,links[n].offsetLeft],[w,links[n].offsetWidth]]) first?s.jump(v):s.to(v); };
  addEventListener('scroll',read,{passive:true}); read();
}
const langs=$('.langs');
document.addEventListener('pointerdown',e=>{ if(!langs.contains(e.target)) langs.open=false; });
langs.addEventListener('keydown',e=>{ if(e.key==='Escape'){ langs.open=false; $('summary',langs).focus(); } });

/* Marks the visitor's own system in the download list */
const ua=navigator.userAgent, os=/Android/.test(ua)?'android':/iPhone|iPad/.test(ua)?'ios':/Windows/.test(ua)?'windows':/Mac/.test(ua)?'mac':/Linux|X11/.test(ua)?'linux':'';
const mine=os&&$('#get-'+os);
if(mine){
  mine.classList.add('you');
  // On an Android phone the main button opens the Google Play page, once there is one.
  const store=$('a[href^="https://play.google.com/"]',mine);
  if(store&&main) main.href=store.href;
}

/* Mascots look at the mouse; on a touch screen at the finger, also while it scrolls the page */
let gaze=null, rest=0;
const eyes=$$('.look').map(svg=>{
  const g=$('.eyes',svg), big=svg.classList.contains('big'), put=()=>{ g.style.transform=`translate(${x.value*13}px,${y.value*9}px)`; if(big) lean?.(x.value,y.value); };
  const x=new Spring(0,put,1,.28), y=new Spring(0,put,1,.28); x.unit=y.unit=.05; return {svg,x,y,big};
});
let lean=null, demoGaze=null, queued=false;
const look=()=>{
  queued=false; const spots=eyes.map(e=>e.svg.getBoundingClientRect());
  eyes.forEach((e,i)=>{ const r=spots[i], to=e.big&&demoGaze?demoGaze():gaze; if(r.bottom<-200||r.top>innerHeight+200) return;
    if(!to){ e.x.to(0); e.y.to(0); return; }
    const dx=to.x-r.left-r.width/2, dy=to.y-r.top-r.height*.4, d=Math.hypot(dx,dy)||1, far=d/(d+r.width*.45); e.x.to(dx/d*far); e.y.to(dy/d*far); });
};
const lookSoon=()=>{ if(!queued){ queued=true; requestAnimationFrame(look); } };
const follow=(x,y)=>{ gaze={x,y}; clearTimeout(rest); lookSoon(); };
addEventListener('pointermove',e=>{ if(e.pointerType!=='touch') follow(e.clientX,e.clientY); },{passive:true});
for(const t of ['touchstart','touchmove']) addEventListener(t,e=>follow(e.touches[0].clientX,e.touches[0].clientY),{passive:true});
for(const t of ['touchend','touchcancel']) addEventListener(t,()=>{ clearTimeout(rest); rest=setTimeout(()=>{ gaze=null; look(); },1400); },{passive:true});
addEventListener('scroll',lookSoon,{passive:true});

/* Demo: the phone's pad, keys and sliders run the laptop beside it */
const scene=$('.scene');
if(scene){
  const screen=$('.screen'), cur=$('.cur'), pad=$('#pad'), dot=$('.dot'), player=$('.play'), osd=$('.osd'), big=$('.big');
  let off=false, hint=0, busy=false;
  const X=[.01,.97], Y=[.01,.95];
  const put=()=>{ cur.style.transform=`translate(${cx.value*screen.clientWidth}px,${cy.value*screen.clientHeight}px)`; if(demoGaze) lookSoon(); };
  const cx=new Spring(.62,put,1,.36), cy=new Spring(.5,put,1,.36); cx.unit=cy.unit=.1;
  const cursorAt=()=>{ const r=screen.getBoundingClientRect(); return {x:r.left+cx.value*r.width,y:r.top+cy.value*r.height}; };
  demoGaze=cursorAt; // until a mouse or finger shows up, and whenever the pad is in use
  const pageGaze=()=>{ if(demoGaze&&!padding){ demoGaze=null; lookSoon(); } };
  addEventListener('pointermove',e=>{ if(e.pointerType!=='touch') pageGaze(); },{passive:true}); addEventListener('touchmove',pageGaze,{passive:true});
  const setPlay=on=>{ player.classList.toggle('on',on); $('#playb').setAttribute('aria-pressed',on); $('#playi').setAttribute('href',on?'#pause':'#play'); };
  const dim=new Spring(0,v=>$('.dim').style.opacity=v,1,.3); dim.unit=.1;
  const light=now=>{ const v=off?1:(100-$('#bri').value)/135; now?dim.jump(v):dim.to(v); };
  const setOff=v=>{ off=v; scene.classList.toggle('off',v); $('#sleep').setAttribute('aria-pressed',v); light(); buzz(10); };
  const show=(name,v)=>{ osd.firstElementChild.textContent=name; $('i',osd).style.width=v+'%'; osd.classList.add('show'); clearTimeout(hint); hint=setTimeout(()=>osd.classList.remove('show'),1300); };
  const click=()=>{
    if(off) return setOff(false);
    cur.classList.remove('tap'); void cur.getBoundingClientRect(); cur.classList.add('tap');
    const p=cursorAt(), hit=q=>{ const r=$(q).getBoundingClientRect(); return p.x>=r.left&&p.x<=r.right&&p.y>=r.top&&p.y<=r.bottom; }, ph=$('.photos');
    if(hit('.play')) setPlay(!player.classList.contains('on'));
    else if(hit('.fold')||(ph.classList.contains('open')&&hit('.photos'))) ph.classList.toggle('open');
    else if(hit('.big')) squash(1);
  };
  const songs=scene.dataset.songs.split('|'); let song=0;
  const skip=d=>{ song=(song+d+songs.length)%songs.length; $('.play strong').textContent=songs[song]; setPlay(true); };

  // Pad: the pointer goes with the finger, glides on after a flick and gives way softly at the edges
  let padding=false, x0=0, y0=0;
  const finger=e=>{ const r=pad.getBoundingClientRect(); dot.style.transform=`translate(${e.clientX-r.left}px,${e.clientY-r.top}px)`; };
  const PX=190, PY=120;
  drag(pad,{
    start(e){ busy=padding=true; demoGaze=cursorAt; cx.jump(cx.value); cy.jump(cy.value); x0=cx.value; y0=cy.value; finger(e); dot.classList.add('show'); },
    move(dx,dy,e){ finger(e); cx.jump(soft(x0+dx/PX,...X,.3)); cy.jump(soft(y0+dy/PY,...Y,.3)); },
    tap:click,
    end(vx,vy,far){ padding=false; dot.classList.remove('show'); if(!far) vx=vy=0;
      cx.to(clamp(cx.value+project(vx/PX),...X),{speed:vx/PX}); cy.to(clamp(cy.value+project(vy/PY),...Y),{speed:vy/PY}); }
  });
  pad.addEventListener('keydown',e=>{ const k={ArrowLeft:[-.04,0],ArrowRight:[.04,0],ArrowUp:[0,-.06],ArrowDown:[0,.06]}[e.key];
    if(k){ e.preventDefault(); busy=true; demoGaze=cursorAt; cx.to(clamp(cx.target+k[0],...X)); cy.to(clamp(cy.target+k[1],...Y)); } else if(e.key==='Enter'||e.key===' '){ e.preventDefault(); busy=true; click(); } });

  // Mascot: leans the way it looks, can be picked up and thrown, comes home by itself
  let lx=0, ly=0; const body=()=>{
    const fast=Math.hypot(mx.speed,my.speed), s=Math.min(.14,fast/9000), a=Math.atan2(my.speed,mx.speed), q=sq.value;
    big.style.transform=`translate(${mx.value+lx*5}px,${my.value+ly*3}px) rotate(${lx*3+mx.value*.05}deg) rotate(${a}rad) scale(${1+s},${1-s}) rotate(${-a}rad) scale(${1+q*.14},${1-q*.16})`;
  };
  const mx=new Spring(0,body,.72,.5), my=new Spring(0,body,.72,.5), sq=new Spring(0,body,.45,.34); sq.unit=.05;
  const squash=v=>{ if(!calm.matches) sq.to(0,{speed:v*14}); };
  lean=(x,y)=>{ lx=calm.matches?0:x; ly=calm.matches?0:y; body(); };
  let bx=0, by=0;
  drag(big,{
    start(){ busy=true; mx.jump(mx.value); my.jump(my.value); bx=mx.value; by=my.value; sq.to(.5,{damping:1}); },
    move(dx,dy){ const w=screen.clientWidth, h=screen.clientHeight; mx.jump(soft(bx+dx,-w*.3,w*.26,w*.3)); my.jump(soft(by+dy,-h*.16,h*.24,h*.3)); },
    end(vx,vy,far){ mx.to(0,{speed:far?clamp(vx,-2500,2500):0}); my.to(0,{speed:far?clamp(vy,-2500,2500):0}); sq.to(0,{damping:.45,speed:far?0:8}); }
  });

  scene.addEventListener('pointerdown',()=>{busy=true}); scene.addEventListener('click',()=>{busy=true});
  $('#playb').addEventListener('click',()=>setPlay(!player.classList.contains('on')));
  $('#prev').addEventListener('click',()=>skip(-1)); $('#next').addEventListener('click',()=>skip(1));
  $('#sleep').addEventListener('click',()=>setOff(!off));
  for(const id of ['vol','bri']){ const el=$('#'+id); const paint=()=>el.style.setProperty('--v',el.value+'%'); paint(); el.addEventListener('input',()=>{ paint(); light(true); show(el.getAttribute('aria-label'),el.value); }); }
  setPlay(true); light(true); put(); look(); addEventListener('resize',put);

  // Until someone touches it, the pointer strolls between a few places on its own.
  if(!calm.matches){ const path=[[.12,.14],[.7,.3],[.3,.74],[.85,.6],[.62,.5]]; let i=0;
    const stroll=setInterval(()=>{ if(busy){ clearInterval(stroll); cx.response=cy.response=.36; return; } const [a,b]=path[i++%path.length]; cx.to(a,{response:1.1}); cy.to(b,{response:1.1}); },2600); }
}

/* Local or server: walk the phone out of the house */
const stage=$('.stage');
if(stage){
  const phone=$('#walker'), house=$('.house'), wire=$('.wire path'), cloud=$('.cloud'), spot=$('.spot');
  let g={}, way='local';
  const measure=()=>{ const s=stage.getBoundingClientRect(), h=house.getBoundingClientRect(), c=spot.getBoundingClientRect(), w=phone.offsetWidth;
    g={home:h.left-s.left+h.width*.72-w/2,away:s.width*.86-w/2,door:h.right-s.left-w*.6,w,h:phone.offsetHeight,pcx:c.left-s.left+c.width/2,pcy:c.top-s.top+c.height/2,py:phone.offsetTop+phone.offsetHeight/2,wide:s.width,top:s.height*.22}; };
  const draw=()=>{ const px=x.value+g.w/2, up=lift.value, mid=(g.pcx+px)/2;
    phone.style.transform=`translateX(${x.value}px)`; wire.setAttribute('d',`M${g.pcx} ${g.pcy}Q${mid} ${(g.pcy+g.py)/2-up*(g.pcy-g.top)*1.5} ${px} ${g.py}`);
    cloud.style.transform=`translate(-50%,${(1-up)*18}px) scale(${.7+.3*up})`; cloud.style.opacity=clamp(up,0,1); };
  const lift=new Spring(0,draw,1,.45); lift.unit=.05;
  const x=new Spring(0,v=>{ const now=v>g.door?'net':'local';
    if(now!==way){ way=now; stage.dataset.way=now; $$('.way').forEach(w=>w.classList.toggle('on',w.dataset.way===now)); phone.setAttribute('aria-valuenow',now==='net'?1:0); phone.setAttribute('aria-valuetext',phone.dataset[now]); lift.to(now==='net'?1:0); if(holding) buzz(10); }
    draw(); },1,.42);
  let from=0, holding=false, touched=false;
  const used=()=>{ touched=true; stage.classList.add('used'); };
  drag(phone,{
    start(){ holding=true; touched=true; x.jump(x.value); from=x.value; },
    move(dx,dy,e,far){ if(far) used(); x.jump(soft(from+dx,g.home*.86,g.away+g.w*.3,g.wide*.2)); },
    end(v,_,far){ const goal=far?(x.value+project(v,.997)<(g.home+g.away)/2?g.home:g.away):from===g.home||way==='local'?g.away:g.home;
      if(!far) used(); x.to(goal,{speed:far?v:0,damping:far&&Math.abs(v)>200?.8:1}); holding=false; }
  });
  phone.addEventListener('keydown',e=>{ const to={ArrowRight:'away',ArrowUp:'away',End:'away',ArrowLeft:'home',ArrowDown:'home',Home:'home'}[e.key]; if(to){ e.preventDefault(); used(); x.to(g[to],{damping:1}); } });
  measure(); x.jump(g.home);
  addEventListener('resize',()=>{ measure(); x.jump(way==='net'?g.away:g.home); });
  addEventListener('load',()=>{ measure(); if(!touched) x.jump(g.home); });
  // Shows the idea once; taking the phone at any moment stops it
  if(!calm.matches) seen(stage,()=>setTimeout(()=>{ if(!touched) x.to(g.away,{response:1.5}); },700),.75);
}

/* Numbers that rise when they come into view, then keep moving a little like the real ones */
const digits=/\d+/;
const meter=(row,text,share,response)=>{ const s=new Spring(0,v=>{ const n=Math.round(v); if(n!==s.last){ s.last=n; text.textContent=s.words.replace(digits,n); } row.style.setProperty('--v',v/100); },1,response); s.words=text.textContent; s.goal=share; return s; };
const meters=$$('.stats>div').map(r=>meter(r,$('b',r),+$('b',r).textContent.match(digits)[0],.7));
const load=$('.files .pr'), loading=load&&meter(load,load.lastElementChild,72,1.6);
if(meters.length&&!calm.matches){
  meters.forEach(m=>m.jump(0)); loading.jump(0);
  seen($('.stats'),()=>{ meters.forEach(m=>m.to(m.goal)); let shown=true; new IntersectionObserver(([r])=>shown=r.isIntersecting).observe($('.stats'));
    setInterval(()=>{ if(shown&&!document.hidden) meters.forEach((m,i)=>m.to(clamp(m.goal+(Math.random()-.5)*[22,5,3][i],0,100))); },2200); });
  seen($('.files'),()=>loading.to(72));
}

/* Themes: the small phone takes the picked one on */
const mini=$('#mini');
if(mini) $$('.dots input').forEach(r=>r.addEventListener('change',()=>{
  const [p,card,bg]=r.value.split(' '), lum=h=>{ const v=[0,2,4].map(i=>parseInt(h.substr(i,2),16)/255).map(c=>c<=.03928?c/12.92:((c+.055)/1.055)**2.4); return .2126*v[0]+.7152*v[1]+.0722*v[2]; };
  for(const [k,v] of [['--p','#'+p],['--card','#'+card],['--bg','#'+bg],['--on',lum(p)>.3?'#111':'#fff'],['--txt',lum(bg)>.4?'#17152b':'#fff']]) mini.style.setProperty(k,v);
}));

/* The question the computer asks: try both answers, or let the time run out */
const ask=$('#ask');
if(ask){
  const title=$('h3',ask), words=title.textContent, text=$('text',ask), ring=$('.left',ask), [yes,no]=$$('button',ask); let left=51, back=0, on=false;
  const paint=()=>{ text.textContent=left; ring.setAttribute('stroke-dashoffset',277*(1-left/60)); };
  const answer=ok=>{ ask.classList.toggle('ok',ok); ask.classList.toggle('nope',!ok); title.textContent=ok?ask.dataset.ok:ask.dataset.no; ring.setAttribute('stroke-dashoffset',0); if(on) buzz(ok?12:[10,50,10]);
    clearTimeout(back); back=setTimeout(()=>{ back=0; ask.classList.remove('ok','nope'); title.textContent=words; left=60; paint(); },2600); };
  yes.addEventListener('click',()=>answer(true)); no.addEventListener('click',()=>answer(false));
  new IntersectionObserver(([r])=>on=r.isIntersecting,{threshold:.4}).observe(ask);
  setInterval(()=>{ if(!on||back||document.hidden) return; left--; left<=0?answer(false):paint(); },1000);
}

/* The mascot at the foot of the page ducks when it is poked */
const peek=$('#peek');
if(peek){
  const svg=$('svg',peek), y=new Spring(34,v=>svg.style.transform=`translateY(${v}%)`,1,.4);
  y.jump(calm.matches?6:70); seen(peek,()=>y.to(6,{damping:1,response:.55}),.3);
  peek.addEventListener('pointerdown',()=>{ y.to(48,{damping:1,response:.16}); });
  for(const t of ['pointerup','pointercancel','pointerleave']) peek.addEventListener(t,()=>{ if(y.target>6) y.to(6,{damping:.55,response:.42}); });
}
}
