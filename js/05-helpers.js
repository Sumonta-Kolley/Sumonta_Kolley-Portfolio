/* ===== helpers ===== */
const ph=(src,fb,alt)=>`<div class="ph">${fb}<img src="${esc(src)}" alt="${esc(alt)}" onload="this.classList.add('ok')" onerror="this.remove()"></div>`;
const icon=()=>window.lucide&&lucide.createIcons();

const achPlaceholder=a=>`<div class="ph-empty"><i data-lucide="image-plus" width="28"></i><b>${esc(a.label)}</b><span class="mono" style="font-size:.74rem">Add image at ${esc(a.image)}</span></div>`;
const certPlaceholder=c=>`<div class="ph-empty"><i data-lucide="award" width="32"></i><b>${esc(c.title)}</b><span class="mono" style="font-size:.76rem">${esc(c.issuer)} · ${esc(c.date)}</span><span class="mono" style="font-size:.72rem;opacity:.8">Add screenshot at ${esc(c.imageUrl||c.imagePath)}</span></div>`;

const box=(x,t,c)=>`<rect x="${x}" y="30" width="104" height="40" rx="8" fill="none" stroke="${c}" stroke-opacity=".7"/><text x="${x+52}" y="54" text-anchor="middle" font-size="8" fill="currentColor" font-family="JetBrains Mono">${t}</text>`;
function vizInner(v){
 if(Array.isArray(v))return v.map((t,i)=>box(6+i*132,t,i==1?'var(--ac2)':'var(--ac)')).join('')+[0,1].map(i=>`<path class="fl" d="M${112+i*132} 50h18m-4-4 4 4-4 4" fill="none" stroke="var(--ac)" stroke-width="1.5"/>`).join('');
 if(v=='bi')return[40,65,30,80,55,90,48].map((h,i)=>`<rect x="${14+i*24}" y="${95-h}" width="16" height="${h}" rx="3" fill="var(--ac)" fill-opacity="${.35+i*.09}"/>`).join('')+`<circle cx="300" cy="50" r="30" fill="none" stroke="var(--ac2)" stroke-width="12" stroke-dasharray="120 70"/><circle cx="300" cy="50" r="30" fill="none" stroke="var(--gold)" stroke-width="12" stroke-dasharray="40 150" stroke-dashoffset="-120"/>`;
 if(v=='line')return`<path d="M10 85 50 70 90 78 130 50 170 58 210 30 250 40 290 18 370 10" fill="none" stroke="var(--ac2)" stroke-width="2.5"/><path class="fl" d="M10 92H370" stroke="var(--mu)"/><text x="300" y="95" font-size="9" fill="var(--ac2)" font-family="JetBrains Mono">+12.4%</text>`;
 if(v=='wave'){let d='M10 70',x=10;[1,0,1,0,1,0,1,0].forEach((u,i)=>{x+=i%2?30:50;d+=`V${u?30:70}h${i%2?30:50}`;});return`<path d="${d}" fill="none" stroke="var(--ac)" stroke-width="2"/><path class="fl" d="M10 85H370" stroke="var(--ac2)"/><circle cx="350" cy="20" r="6" fill="#ef4444"/><circle cx="330" cy="20" r="6" fill="#F59E0B"/><circle cx="310" cy="20" r="6" fill="#10B981"/>`}
 return`<rect x="6" y="6" width="368" height="88" rx="8" fill="none" stroke="var(--bd)"/><text font-family="JetBrains Mono" font-size="10" fill="var(--ac2)"><tspan x="18" y="28">$ ./student_app</tspan><tspan x="18" y="46" fill="currentColor">1) Add  2) Search  3) Update  4) Delete</tspan><tspan x="18" y="64" fill="currentColor">&gt; saved to students.dat (binary)</tspan><tspan x="18" y="82" fill="var(--ac)">█</tspan></text>`;
}
const viz=v=>`<svg viewBox="0 0 380 100">${vizInner(v)}</svg>`;

/* ===== shared React UI helpers ===== */
function LucideIcon({name,size=16}){
  const ref=React.useRef(null);
  React.useEffect(()=>{
    const el=ref.current;
    if(!el)return;
    el.innerHTML=`<i data-lucide="${esc(name)}" width="${size}" height="${size}"></i>`;
    icon();
  },[name,size]);
  return React.createElement('span',{
    ref,
    'aria-hidden':'true',
    style:{display:'inline-flex',alignItems:'center',justifyContent:'center',lineHeight:0}
  });
}
function SkillSvg({name}){
  const paths=typeof SKILL_ICONS!=='undefined'&&SKILL_ICONS[name];
  if(!paths)return null;
  return React.createElement('svg',{
    className:'sk-ico',
    viewBox:'0 0 24 24',
    'aria-hidden':'true',
    dangerouslySetInnerHTML:{__html:paths}
  });
}

/* ===== intersection-observer side-slide reveal ===== */
let revealObserver=null;
function observeReveals(root=document){
  if(!root)return;
  const els=[...root.querySelectorAll('[data-reveal]:not(.in)')];
  if(!els.length)return;
  const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(reduced||!('IntersectionObserver'in window)){
    els.forEach(el=>el.classList.add('in','reveal-done'));
    return;
  }
  if(!revealObserver){
    revealObserver=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(!entry.isIntersecting)return;
        const el=entry.target;
        el.classList.add('in');
        revealObserver.unobserve(el);
        const finish=()=>el.classList.add('reveal-done');
        el.addEventListener('animationend',finish,{once:true});
        setTimeout(finish,900);
      });
    },{threshold:0.08,rootMargin:'0px 0px -30px 0px'});
  }
  els.forEach(el=>revealObserver.observe(el));
}
