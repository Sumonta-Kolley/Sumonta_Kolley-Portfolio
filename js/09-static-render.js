/* ===== static renders ===== */
const soc=()=>SOC.map(([n,u])=>`<a class="ib" href="${u}" target="_blank" rel="noopener" aria-label="${n}"><i data-lucide="${n}" width="18"></i></a>`).join('');
$('#socials').innerHTML=$('#socials2').innerHTML=soc();
$('#gal').innerHTML=ACHIEVEMENTS.map((a,i)=>`<figure class="ach-card" data-reveal="${i%2===0?'left':'right'}" onclick="openZ(${i})">${ph(a.image,achPlaceholder(a),a.alt)}<figcaption class="mu" style="font-size:.82rem;margin-top:10px">${esc(a.caption)}</figcaption></figure>`).join('');
function openZ(i){const a=ACHIEVEMENTS[i];openM(`<div style="margin-top:20px">${ph(a.image,achPlaceholder(a),a.alt).replace('class="ph"','class="ph" style="aspect-ratio:4/3"')}</div><p class="mu" style="margin-top:12px;font-size:.9rem">${esc(a.caption)}</p>`)}
$('#gbad').innerHTML=BADGES.map(b=>`<span class="chip gold">${esc(b)}</span>`).join('');
$('#gcom').innerHTML=COMMS.map(b=>`<span class="chip">${esc(b)}</span>`).join('');
const all=Object.values(STACK).flat().filter(x=>x.length<22),half=Math.ceil(all.length/2);
const row=a=>[...a,...a].map(t=>`<span>${skillLogo(t)}${esc(t)}</span>`).join('');$('#m1').innerHTML=row(all.slice(0,half));$('#m2').innerHTML=row(all.slice(half));
const STACK_CATS=Object.entries(STACK);
$('#sk').innerHTML=STACK_CATS.map(([k,v],i)=>`<button type="button" class="card sk-card" data-reveal="${i%2===0?'left':'right'}" onclick="openS(${i})" aria-label="View ${esc(k)} proficiency breakdown"><div class="sk-head"><b class="dsp">${esc(k)}</b><span class="sk-hint mono">${v.length} skills ↗</span></div><div class="sk-chips">${v.map(t=>`<span class="chip">${skillLogo(t)}<span>${esc(t)}</span></span>`).join('')}</div></button>`).join('');
const skillLevel=p=>p>=88?'Advanced':p>=80?'Proficient':'Intermediate';
function openS(i){
  const [cat,items]=STACK_CATS[i];
  const rows=[...items].map(name=>({name,pct:STACK_LEVELS[name]??75})).sort((a,b)=>b.pct-a.pct);
  const prev=(i-1+STACK_CATS.length)%STACK_CATS.length,next=(i+1)%STACK_CATS.length;
  openM(`<div class="eyebrow">// tech stack · ${rows.length} skills</div><h2 style="font-size:1.55rem;margin-right:40px">${esc(cat)}</h2><p class="mu" style="font-size:.88rem;margin:4px 0 18px">Proficiency breakdown based on hands-on project and credential experience.</p><div class="sk-bars">${rows.map(r=>`<div class="sk-row"><div class="sk-meta"><span class="sk-meta-name">${skillLogo(r.name)}<span>${esc(r.name)}</span></span><span class="mono mu" style="font-size:.78rem">${skillLevel(r.pct)} · <b style="color:var(--tx)">${r.pct}%</b></span></div><div class="sk-track"><div class="sk-fill" style="--w:${r.pct}%"></div></div></div>`).join('')}</div><div class="md-actions" style="margin-top:22px"><button type="button" class="btn s" onclick="openS(${prev})" aria-label="Previous category"><i data-lucide="chevron-left" width="16"></i>Prev</button><button type="button" class="btn s" onclick="openS(${next})" aria-label="Next category">Next<i data-lucide="chevron-right" width="16"></i></button><button type="button" class="btn p md-actions-end" onclick="closeM()">Close</button></div>`,k=>{if(k=='ArrowLeft')openS(prev);if(k=='ArrowRight')openS(next)});
}
