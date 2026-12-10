/* ===== static renders & React Tech Stack cards ===== */
const soc=()=>SOC.map(([n,u])=>`<a class="ib" href="${u}" target="_blank" rel="noopener" aria-label="${n}"><i data-lucide="${n}" width="18"></i></a>`).join('');
$('#socials').innerHTML=$('#socials2').innerHTML=soc();
if($('#gal'))$('#gal').innerHTML=ACHIEVEMENTS.map((a,i)=>`<figure class="ach-card" data-reveal="${i%2===0?'left':'right'}" onclick="openZ(${i})">${ph(a.image,achPlaceholder(a),a.alt)}<figcaption class="mu" style="font-size:.82rem;margin-top:10px">${esc(a.caption)}</figcaption></figure>`).join('');
function openZ(i){const a=ACHIEVEMENTS[i];openM(`<div class="cert cert-expanded" style="margin-top:14px">${ph(a.image,achPlaceholder(a),a.alt).replace('class="ph"','class="ph" style="height:100%;border-radius:14px"')}</div><div class="eyebrow">Google Cloud Arcade</div><h2 style="font-size:1.45rem;margin-right:42px">${esc(a.title||a.label||'Milestone')}</h2><p class="mu" style="margin:8px 0 18px;font-size:.92rem">${esc(a.caption)}</p><div class="md-actions"><button type="button" class="btn s" onclick="openZ(${(i-1+ACHIEVEMENTS.length)%ACHIEVEMENTS.length})" aria-label="Previous milestone"><i data-lucide="chevron-left" width="16"></i>Prev</button><button type="button" class="btn s" onclick="openZ(${(i+1)%ACHIEVEMENTS.length})" aria-label="Next milestone">Next<i data-lucide="chevron-right" width="16"></i></button><button type="button" class="btn p md-actions-end" onclick="closeM()">Close</button></div>`,k=>{if(k==='ArrowLeft')openZ((i-1+ACHIEVEMENTS.length)%ACHIEVEMENTS.length);if(k==='ArrowRight')openZ((i+1)%ACHIEVEMENTS.length)},'md-cert')}
if($('#gbad'))$('#gbad').innerHTML=typeof BADGES!=='undefined'?BADGES.map(b=>`<span class="chip gold">${esc(b)}</span>`).join(''):'';
if($('#gcom'))$('#gcom').innerHTML=typeof COMMS!=='undefined'?COMMS.map(b=>`<span class="chip">${esc(b)}</span>`).join(''):'';
const all=Object.values(STACK).flat().filter(x=>x.length<22),half=Math.ceil(all.length/2);
const row=a=>[...a,...a].map(t=>`<span>${skillLogo(t)}${esc(t)}</span>`).join('');$('#m1').innerHTML=row(all.slice(0,half));$('#m2').innerHTML=row(all.slice(half));

const STACK_CATS=Object.entries(STACK);
const skillLevel=p=>p>=88?'Advanced':p>=80?'Proficient':'Intermediate';

function TechStackCards(){
  const h=React.createElement;
  React.useEffect(()=>{
    bindCards();
    observeReveals($('#sk'));
  },[]);
  return h(React.Fragment,null,
    STACK_CATS.map(([k,v],i)=>h('button',{
      key:k,
      type:'button',
      className:'card sk-card',
      'data-reveal':i%2===0?'left':'right',
      'aria-label':`View ${k} proficiency breakdown`,
      onClick:()=>openS(i)
    },
      h('div',{className:'sk-head'},
        h('b',{className:'dsp'},k),
        h('span',{className:'sk-hint mono'},`${v.length} skills ↗`)
      ),
      h('div',{className:'sk-chips'},
        v.map(t=>h('span',{key:t,className:'chip'},
          h(SkillSvg,{name:t}),
          h('span',null,t)
        ))
      )
    ))
  );
}

let skillsRoot=null;
function renderSkills(){
  const host=$('#sk');
  if(!host||!window.React||!window.ReactDOM)return;
  if(!skillsRoot)skillsRoot=ReactDOM.createRoot(host);
  ReactDOM.flushSync(()=>skillsRoot.render(React.createElement(TechStackCards)));
}

function openS(i){
  const [cat,items]=STACK_CATS[i];
  const rows=[...items].map(name=>({name,pct:STACK_LEVELS[name]??75})).sort((a,b)=>b.pct-a.pct);
  const prev=(i-1+STACK_CATS.length)%STACK_CATS.length,next=(i+1)%STACK_CATS.length;
  openM(`<div class="eyebrow">// tech stack · ${rows.length} skills</div><h2 style="font-size:1.55rem;margin-right:40px">${esc(cat)}</h2><p class="mu" style="font-size:.88rem;margin:4px 0 18px">Proficiency breakdown based on hands-on project and credential experience.</p><div class="sk-bars">${rows.map(r=>`<div class="sk-row"><div class="sk-meta"><span class="sk-meta-name">${skillLogo(r.name)}<span>${esc(r.name)}</span></span><span class="mono mu" style="font-size:.78rem">${skillLevel(r.pct)} · <b style="color:var(--tx)">${r.pct}%</b></span></div><div class="sk-track"><div class="sk-fill" style="--w:${r.pct}%"></div></div></div>`).join('')}</div><div class="md-actions" style="margin-top:22px"><button type="button" class="btn s" onclick="openS(${prev})" aria-label="Previous category"><i data-lucide="chevron-left" width="16"></i>Prev</button><button type="button" class="btn s" onclick="openS(${next})" aria-label="Next category">Next<i data-lucide="chevron-right" width="16"></i></button><button type="button" class="btn p md-actions-end" onclick="closeM()">Close</button></div>`,k=>{if(k=='ArrowLeft')openS(prev);if(k=='ArrowRight')openS(next)});
}
