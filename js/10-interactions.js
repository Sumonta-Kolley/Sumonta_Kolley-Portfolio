/* ===== interactions ===== */
function bindCards(){document.querySelectorAll('.card').forEach(c=>{if(c._b)return;c._b=1;c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')})});
 if(matchMedia('(hover:hover)').matches)document.querySelectorAll('.tilt').forEach(c=>{if(c._t)return;c._t=1;c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(800px) rotateY(${x*10}deg) rotateX(${-y*10}deg)`});c.addEventListener('mouseleave',()=>c.style.transform='')})}
$('#theme').onclick=()=>{const d=document.documentElement,n=d.dataset.theme=='dark'?'light':'dark';d.dataset.theme=n;try{localStorage.setItem('sk-theme-v2',n)}catch(e){}setNode()};
try{const t=localStorage.getItem('sk-theme-v2');if(t)document.documentElement.dataset.theme=t}catch(e){}
const setDrawer=open=>{$('#drawer').classList.toggle('on',open);$('#burger').setAttribute('aria-expanded',String(open));document.body.style.overflow=open?'hidden':''};
$('#burger').onclick=()=>setDrawer(!$('#drawer').classList.contains('on'));
$('#drawer').onclick=e=>{if(e.target.closest('a')||e.target===e.currentTarget)setDrawer(false)};
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),2400)};
$('#copy').onclick=()=>{const e='sumontakolley5@gmail.com';(navigator.clipboard?navigator.clipboard.writeText(e):Promise.reject()).catch(()=>{const t=document.createElement('textarea');t.value=e;document.body.appendChild(t);t.select();try{document.execCommand('copy')}catch(x){}t.remove()}).finally(()=>toast('Email copied to clipboard!'))};
$('#form').addEventListener('submit',async e=>{
  e.preventDefault();
  const f=e.target,btn=$('#send-btn'),status=$('#form-status');
  const payload={
    name:f.name.value.trim(),
    email:f.email.value.trim(),
    message:f.message.value.trim()
  };
  if(!payload.name||!payload.email||!payload.message){
    status.textContent='Please fill out all fields.';
    return toast('Please fill out all fields.');
  }
  if(location.protocol==='file:'){
    const msg='Open via http://127.0.0.1:8000 (python dev_server.py) or Vercel to send via the form.';
    status.textContent=msg;
    return toast(msg);
  }
  const resetBtn=()=>{btn.innerHTML='Send Message <i data-lucide="send" width="16"></i>';icon()};
  const showErr=err=>{status.textContent=err;resetBtn();toast(err)};
  btn.disabled=true;
  btn.innerHTML='Sending…';
  status.textContent='Sending message…';
  try{
    const res=await fetch(f.action,{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify(payload)
    });
    let data={};
    try{data=await res.json()}catch(_){}
    if(res.ok&&data.success){
      f.reset();
      status.textContent='Sent! Thanks for reaching out.';
      btn.innerHTML='Sent ✓';
      toast(data.message||'Message sent!');
      setTimeout(resetBtn,2200);
    }else{
      showErr(data.error||((res.status===404||res.status===405||res.status===501)?'Static server cannot run Python /api/contact. Run "python dev_server.py" or deploy to Vercel.':'Could not send message. Please email directly.'));
    }
  }catch(_){
    showErr('Network error. Please try again or email directly.');
  }finally{
    btn.disabled=false;
  }
});

/* ===== always start at top on load / refresh ===== */
if('scrollRestoration' in history)history.scrollRestoration='manual';
if(location.hash&&history.replaceState)history.replaceState(null,'',location.pathname+location.search);
window.scrollTo(0,0);
addEventListener('pageshow',()=>window.scrollTo(0,0));

/* ===== smooth scroll & sliding pill active-link scroll-spy ===== */
const navWrap=$('nav .links'),navPill=$('nav .links .nav-pill');
const navLinks=[...document.querySelectorAll('nav .links a, #drawer a[href^="#"]')];
const sections=[...document.querySelectorAll('section[id]')];
let navLock=null;

function moveNavPill(animate=true){
  if(!navWrap||!navPill)return;
  const activeLink=navWrap.querySelector('a.active');
  if(!activeLink||activeLink.offsetWidth===0){
    navPill.style.opacity='0';
    return;
  }
  const x=activeLink.offsetLeft,y=activeLink.offsetTop-1.5;
  const w=activeLink.offsetWidth,h=activeLink.offsetHeight;
  if(!animate){
    const prev=navPill.style.transition;
    navPill.style.transition='none';
    navPill.style.width=w+'px';
    navPill.style.height=h+'px';
    navPill.style.transform=`translate3d(${x}px,${y}px,0)`;
    navPill.style.opacity='1';
    void navPill.offsetWidth;
    navPill.style.transition=prev;
    return;
  }
  navPill.style.width=w+'px';
  navPill.style.height=h+'px';
  navPill.style.transform=`translate3d(${x}px,${y}px,0)`;
  navPill.style.opacity='1';
}

function applyActiveNav(activeId,animate=true){
  navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+activeId));
  moveNavPill(animate);
}

function setActiveNav(){
  if(navLock&&Date.now()<navLock.until){
    applyActiveNav(navLock.id,true);
    return;
  }
  navLock=null;
  const nearBottom=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-40;
  let activeId='home';
  if(nearBottom&&sections.length){
    activeId=sections[sections.length-1].id;
  }else{
    const marker=window.scrollY+Math.max(120,window.innerHeight*0.32);
    for(const sec of sections){
      if(marker>=sec.offsetTop)activeId=sec.dataset.nav||sec.id;
    }
  }
  applyActiveNav(activeId,true);
}

document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');
  if(!a)return;
  const id=a.getAttribute('href');
  if(id.length<2)return;
  const target=$(id);
  if(!target)return;
  e.preventDefault();
  setDrawer(false);
  const navId=target.dataset.nav||target.id;
  navLock={id:navId,until:Date.now()+950};
  applyActiveNav(navId,true);
  if(id==='#home')window.scrollTo({top:0,behavior:'smooth'});
  else target.scrollIntoView({behavior:'smooth',block:'start'});
});
addEventListener('scrollend',()=>{if(navLock){navLock=null;setActiveNav()}});
addEventListener('wheel',()=>{navLock=null},{passive:true});
addEventListener('touchstart',()=>{navLock=null},{passive:true});
addEventListener('scroll',setActiveNav,{passive:true});
addEventListener('resize',()=>moveNavPill(false));
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>moveNavPill(false));
applyActiveNav('home',false);
setActiveNav();

/* ===== background music (always starts from beginning on visit / refresh) ===== */
(()=>{
  const audio=$('#bg-audio'),btn=$('#music-btn');
  if(!audio||!btn)return;
  let userPaused=false,awaitingGesture=false,unlocking=false;
  const setUI=playing=>{
    btn.classList.toggle('playing',playing);
    btn.setAttribute('aria-pressed',String(playing));
    btn.setAttribute('aria-label',playing?'Pause background music':'Play background music');
    btn.setAttribute('title',playing?'Pause music':'Play music');
    btn.innerHTML=`<i data-lucide="${playing?'volume-2':'volume-x'}" width="18"></i>`;
    icon();
  };
  const detachUnlock=()=>{
    awaitingGesture=false;
    unlocking=false;
    removeEventListener('pointerdown',onFirstGesture,true);
    removeEventListener('click',onFirstGesture,true);
    removeEventListener('touchend',onFirstGesture,true);
    removeEventListener('keydown',onFirstGesture,true);
  };
  const tryPlay=reset=>{
    if(reset)try{audio.currentTime=0}catch(_){}
    const p=audio.play();
    if(p&&typeof p.then==='function'){
      return p.then(()=>{
        detachUnlock();
        setUI(true);
      }).catch(()=>{
        unlocking=false;
        setUI(false);
        if(!userPaused&&!awaitingGesture){
          awaitingGesture=true;
          addEventListener('pointerdown',onFirstGesture,{capture:true,passive:true});
          addEventListener('click',onFirstGesture,{capture:true,passive:true});
          addEventListener('touchend',onFirstGesture,{capture:true,passive:true});
          addEventListener('keydown',onFirstGesture,{capture:true,passive:true});
        }
      });
    }
    return Promise.resolve();
  };
  function onFirstGesture(e){
    if(userPaused)return detachUnlock();
    if(unlocking)return;
    if(e.target&&e.target.closest&&e.target.closest('#music-btn'))return;
    unlocking=true;
    tryPlay(true);
  }
  btn.addEventListener('click',()=>{
    detachUnlock();
    if(audio.paused){
      userPaused=false;
      tryPlay(audio.currentTime===0);
    }else{
      userPaused=true;
      audio.pause();
      setUI(false);
    }
  });
  audio.addEventListener('play',()=>setUI(true));
  audio.addEventListener('pause',()=>setUI(false));
  audio.volume=0.35;
  setUI(true);
  window.addEventListener('load',()=>{
    if(userPaused)return;
    setUI(true);
    tryPlay(true);
  });
  addEventListener('pageshow',e=>{
    if(e.persisted){
      userPaused=false;
      setUI(true);
      tryPlay(true);
    }
  });
})();
