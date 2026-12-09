/* ===== certifications ===== */
let cf='feat',q='',cur=[];
const cnt=k=>k=='feat'?CERTIFICATIONS.filter(c=>c.featured).length:k=='all'?CERTIFICATIONS.length:CERTIFICATIONS.filter(c=>c.category==k).length;
function renderC(){$('#cf').innerHTML=CATS.map(([k,l])=>`<button class="pill ${k==cf&&!q?'on':''}" data-k="${k}">${l} (${cnt(k)})</button>`).join('');
 const t=q.toLowerCase();cur=CERTIFICATIONS.filter(c=>t?(c.title+' '+c.issuer+' '+c.date).toLowerCase().includes(t):cf=='feat'?c.featured:cf=='all'||c.category==cf);
 $('#cg').innerHTML=cur.length?cur.map((c,i)=>`<button class="card cc" onclick="openC(${i})"><span class="chip">${esc(c.issuer)}</span><h3 class="dsp">${esc(c.title)}</h3><span class="mono mu" style="font-size:.74rem">${c.date}${c.expiry?' → '+c.expiry:''}</span></button>`).join(''):'<p class="mu">No matches.</p>';
 bindCards();$('#call').style.display=cf=='all'||q?'none':''}
$('#cf').addEventListener('click',e=>{const b=e.target.closest('.pill');if(b){cf=b.dataset.k;q='';$('#cs').value='';renderC()}});
$('#cs').addEventListener('input',e=>{q=e.target.value.trim();renderC()});
$('#call').addEventListener('click',()=>{cf='all';renderC()});
function openC(i){const c=cur[i];
 openM(`<div class="cert">${ph(c.imagePath,certPlaceholder(c),c.title).replace('class="ph"','class="ph" style="height:100%;border-radius:14px"')}</div><div class="eyebrow">${CATS.find(k=>k[0]==c.category)[1]}${c.featured?' · ★ Featured':''}</div><h2 style="font-size:1.4rem">${esc(c.title)}</h2><p class="mu mono" style="font-size:.82rem;margin:8px 0 16px">${esc(c.issuer)} · Issued ${c.date}${c.expiry?' · Expires '+c.expiry:''}${c.credentialId?' · ID '+c.credentialId:''}</p><div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><button class="btn s" onclick="openC(${(i-1+cur.length)%cur.length})" aria-label="Previous"><i data-lucide="chevron-left" width="16"></i>Prev</button><button class="btn s" onclick="openC(${(i+1)%cur.length})" aria-label="Next">Next<i data-lucide="chevron-right" width="16"></i></button><a class="btn p" href="${esc(c.verifyUrl)}" target="_blank" rel="noopener" style="margin-left:auto">Verify Official Link ↗</a></div>`,k=>{if(k=='ArrowLeft')openC((i-1+cur.length)%cur.length);if(k=='ArrowRight')openC((i+1)%cur.length)})}
