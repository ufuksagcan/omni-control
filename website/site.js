{
const $=s=>document.querySelector(s), scene=$('.scene');

// Marks the visitor's own system in the download list and points the main button at it.
const ua=navigator.userAgent, os=/Android/.test(ua)?'android':/iPhone|iPad/.test(ua)?'ios':/Windows/.test(ua)?'windows':/Mac/.test(ua)?'mac':/Linux|X11/.test(ua)?'linux':'';
const langs=$('.langs');
if(langs){
  document.addEventListener('click',e=>{ if(!langs.contains(e.target)) langs.open=false; });
  langs.addEventListener('keydown',e=>{ if(e.key==='Escape'){ langs.open=false; langs.querySelector('summary').focus(); } });
}
const mine=os&&$('#get-'+os);
if(mine){ mine.classList.add('you'); }

if(scene){
  const screen=$('.screen'), cur=$('.cur'), eyes=$('.big .eyes'), pad=$('#pad'), dot=$('.dot'), player=$('.play'), osd=$('.osd');
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let x=.62, y=.5, off=false, hint=0, busy=false;
  const place=()=>{
    cur.style.transform=`translate(${x*screen.clientWidth}px,${y*screen.clientHeight}px)`;
    eyes.style.transform=`translate(${(x-.52)*13}px,${(y-.4)*9}px)`;
  };
  const move=(dx,dy)=>{ x=Math.min(.97,Math.max(.01,x+dx)); y=Math.min(.95,Math.max(.01,y+dy)); place(); };
  const setPlay=on=>{ player.classList.toggle('on',on); $('#playb').setAttribute('aria-pressed',on); $('#playi').setAttribute('href',on?'#pause':'#play'); };
  const setOff=v=>{ off=v; scene.classList.toggle('off',v); $('#sleep').setAttribute('aria-pressed',v); light(); };
  const light=()=>{ $('.dim').style.opacity=off?1:(100-$('#bri').value)/135; };
  const show=(name,v)=>{ osd.firstElementChild.textContent=name; osd.querySelector('i').style.width=v+'%'; osd.classList.add('show'); clearTimeout(hint); hint=setTimeout(()=>osd.classList.remove('show'),1300); };
  const tap=()=>{
    if(off) return setOff(false);
    cur.classList.remove('tap'); void cur.getBoundingClientRect(); cur.classList.add('tap');
    const s=screen.getBoundingClientRect(), px=s.left+x*s.width, py=s.top+y*s.height;
    const hit=q=>{ const r=$(q).getBoundingClientRect(); return px>=r.left&&px<=r.right&&py>=r.top&&py<=r.bottom; };
    const ph=$('.photos');
    if(hit('.play')) setPlay(!player.classList.contains('on'));
    else if(hit('.fold')||(ph.classList.contains('open')&&hit('.photos'))) ph.classList.toggle('open');
  };
  const songs=scene.dataset.songs.split('|'); let song=0;
  const skip=d=>{ song=(song+d+songs.length)%songs.length; $('.play strong').textContent=songs[song]; setPlay(true); };

  // Touchpad: drag moves the pointer, a short tap clicks.
  let last=null, went=0;
  const finger=e=>{ const r=pad.getBoundingClientRect(); dot.style.transform=`translate(${e.clientX-r.left}px,${e.clientY-r.top}px)`; };
  pad.addEventListener('pointerdown',e=>{ busy=true; last=[e.clientX,e.clientY]; went=0; pad.setPointerCapture(e.pointerId); finger(e); dot.classList.add('show'); });
  pad.addEventListener('pointermove',e=>{ if(!last) return; const dx=e.clientX-last[0], dy=e.clientY-last[1]; last=[e.clientX,e.clientY]; went+=Math.abs(dx)+Math.abs(dy); finger(e); move(dx/190,dy/120); });
  const up=e=>{ if(!last) return; last=null; dot.classList.remove('show'); if(e.type==='pointerup'&&went<6) tap(); };
  pad.addEventListener('pointerup',up); pad.addEventListener('pointercancel',up);
  pad.addEventListener('keydown',e=>{ const k={ArrowLeft:[-.04,0],ArrowRight:[.04,0],ArrowUp:[0,-.06],ArrowDown:[0,.06]}[e.key]; if(k){ e.preventDefault(); busy=true; move(...k); } else if(e.key==='Enter'||e.key===' '){ e.preventDefault(); busy=true; tap(); } });

  scene.addEventListener('pointerdown',()=>{busy=true}); scene.addEventListener('click',()=>{busy=true});
  $('#playb').addEventListener('click',()=>setPlay(!player.classList.contains('on')));
  $('#prev').addEventListener('click',()=>skip(-1)); $('#next').addEventListener('click',()=>skip(1));
  $('#sleep').addEventListener('click',()=>setOff(!off));
  for(const id of ['vol','bri']){ const el=$('#'+id); const paint=()=>el.style.setProperty('--v',el.value+'%'); paint(); el.addEventListener('input',()=>{ paint(); light(); show(el.getAttribute('aria-label'),el.value); }); }
  setPlay(true); light(); place(); addEventListener('resize',place);

  // Until someone touches it, the pointer strolls between a few places on its own.
  if(!calm){ const path=[[.12,.14],[.7,.3],[.3,.74],[.85,.6],[.62,.5]]; let i=0;
    const stroll=setInterval(()=>{ if(busy){ clearInterval(stroll); cur.style.transition=eyes.style.transition=''; return; } cur.style.transition='transform 1.1s ease-in-out'; eyes.style.transition='transform 1.1s ease-in-out'; [x,y]=path[i++%path.length]; place(); },2600);
    scene.addEventListener('pointerdown',()=>{ cur.style.transition=eyes.style.transition=''; },true); }
}
}
