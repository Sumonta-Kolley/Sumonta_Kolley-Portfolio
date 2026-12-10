/* ===== projects ===== */
let pf='all';
function renderP(){$('#pf').innerHTML=PCAT.map(([k,l])=>`<button class="pill ${k==pf?'on':''}" data-k="${k}">${l}</button>`).join('');
 const pg=$('#pg2');
 pg.classList.toggle('pgrid-editorial',pf==='all');
 pg.innerHTML=PROJECTS.map((p,i)=>({p,i})).filter(o=>pf=='all'||o.p.cat==pf).map(({p,i},idx)=>`<article class="card pc tilt" data-reveal="${idx%2===0?'left':'right'}" onclick="openP(${i})" tabindex="0">${p.fl?'<span class="chip" style="float:right;color:var(--ac)">★ Flagship</span>':''}${viz(p.viz)}<h3 style="font-size:1.18rem;margin-bottom:8px">${p.t}</h3><p class="mu" style="font-size:.9rem;margin-bottom:12px">${p.hl[0]}</p>${p.st.map(s=>`<span class="chip">${s}</span>`).join('')}</article>`).join('');
 bindCards();observeReveals(pg)}
$('#pf').addEventListener('click',e=>{const b=e.target.closest('.pill');if(b){pf=b.dataset.k;renderP()}});
function openP(i){const p=PROJECTS[i];openM(`<div class="eyebrow">${p.fl?'★ Flagship · ':''}${PCAT.find(c=>c[0]==p.cat)[1]}</div><h2 style="font-size:1.8rem;margin-right:40px">${p.t}</h2><div class="card" style="padding:14px;margin:14px 0">${viz(p.viz)}</div><b class="dsp">Architecture / Approach</b><p class="mu" style="margin:6px 0 14px">${p.arch}</p><b class="dsp">Guardrails &amp; Highlights</b><ul>${p.hl.map(h=>`<li>${h}</li>`).join('')}</ul><b class="dsp">Tech Stack</b><div style="margin:6px 0 18px">${p.st.map(s=>`<span class="chip">${s}</span>`).join('')}</div><a class="btn p" href="${p.repo}" target="_blank" rel="noopener"><i data-lucide="github" width="16"></i>View on GitHub</a>`)}
