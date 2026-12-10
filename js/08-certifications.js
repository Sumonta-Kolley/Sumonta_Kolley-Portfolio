/* ===== React Split-Screen Showcase for Certificates ===== */
const HIGHLIGHT_BRANDS=['Google','LinkedIn Learning','IBM','AWS','Oracle','NVIDIA','Microsoft','Neo4j','Credly'];
const normalizeBrand=issuer=>{
  if(!issuer)return'More Brands';
  if(issuer==='Google'||issuer.startsWith('Google '))return'Google';
  if(issuer==='LinkedIn'||issuer==='LinkedIn Learning')return'LinkedIn Learning';
  if(issuer==='Amazon Web Services'||issuer==='AWS')return'AWS';
  return issuer;
};

const BRAND_COLORS={
  'Google':'#4285F4',
  'LinkedIn Learning':'#0A66C2',
  'IBM':'#0F62FE',
  'AWS':'#FF9900',
  'Oracle':'#F80000',
  'NVIDIA':'#76B900',
  'Microsoft':'#00A4EF',
  'Neo4j':'#018BFF',
  'Credly':'#FF6B00'
};
const brandAccent=issuer=>BRAND_COLORS[normalizeBrand(issuer)]||'var(--ac)';

function BrandMiniBadge({issuer}){
  const h=React.createElement;
  const brand=normalizeBrand(issuer);
  const col=brandAccent(issuer);
  let paths=null;
  if(brand==='Google'&&typeof SKILL_ICONS!=='undefined')paths=SKILL_ICONS['Google Cloud (GCP)'];
  else if(brand==='AWS'&&typeof SKILL_ICONS!=='undefined')paths=SKILL_ICONS['AWS'];
  else if(brand==='Oracle'&&typeof SKILL_ICONS!=='undefined')paths=SKILL_ICONS['Oracle'];
  else if(brand==='Neo4j'&&typeof SKILL_ICONS!=='undefined')paths=SKILL_ICONS['Neo4j'];

  if(paths){
    return h('span',{className:'cert-brand-ico',style:{'--brand-col':col},'aria-hidden':'true'},
      h('svg',{className:'sk-ico',viewBox:'0 0 24 24',dangerouslySetInnerHTML:{__html:paths}})
    );
  }
  const tag=brand==='LinkedIn Learning'?'in':brand==='IBM'?'IBM':brand==='NVIDIA'?'NV':brand==='Microsoft'?'MS':brand.slice(0,2).toUpperCase();
  return h('span',{
    className:'cert-brand-ico cert-brand-mono mono',
    style:{'--brand-col':col,color:col},
    'aria-hidden':'true'
  },tag);
}

function buildBrandTabs(){
  const counts=new Map();
  CERTIFICATIONS.forEach(c=>{
    const b=normalizeBrand(c.issuer);
    counts.set(b,(counts.get(b)||0)+1);
  });
  const tabs=[{key:'all',label:'All',count:CERTIFICATIONS.length,match:()=>true}];
  const used=new Set();
  HIGHLIGHT_BRANDS.forEach(b=>{
    const n=counts.get(b);
    if(n){
      tabs.push({key:b,label:b,count:n,match:c=>normalizeBrand(c.issuer)===b});
      used.add(b);
    }
  });
  [...counts.entries()].forEach(([b,n])=>{
    if(!used.has(b)&&n>=2){
      tabs.push({key:b,label:b,count:n,match:c=>normalizeBrand(c.issuer)===b});
      used.add(b);
    }
  });
  const otherCount=[...counts.entries()].filter(([b])=>!used.has(b)).reduce((s,[,n])=>s+n,0);
  if(otherCount){
    tabs.push({key:'more',label:'More Brands',count:otherCount,match:c=>!used.has(normalizeBrand(c.issuer))});
  }
  return tabs;
}

let activeCertList=CERTIFICATIONS;

function openC(idx){
  const list=activeCertList;
  const c=list[idx];
  if(!c)return;
  const prevIdx=(idx-1+list.length)%list.length;
  const nextIdx=(idx+1)%list.length;
  const imgSrc=c.imageUrl||c.imagePath||'';
  const verifyHref=c.verificationUrl||c.verifyUrl||LI_URL;
  const catPair=typeof CATS!=='undefined'?CATS.find(k=>k[0]===c.category):null;
  const eyebrowText=catPair?`${catPair[1]}${c.featured?' · ★ Featured':''}`:c.issuer;

  openM(
    `<div class="cert cert-expanded">${ph(imgSrc,certPlaceholder(c),c.title).replace('class="ph"','class="ph" style="height:100%;border-radius:14px"')}</div>`+
    `<div class="eyebrow">${esc(eyebrowText)}</div>`+
    `<h2 style="font-size:1.45rem;margin-right:42px">${esc(c.title)}</h2>`+
    `<p class="mu mono" style="font-size:.82rem;margin:8px 0 18px">${esc(c.issuer)} · Issued ${esc(c.date)}${c.expiry?' · Expires '+esc(c.expiry):''}${c.credentialId?' · ID '+esc(c.credentialId):''}</p>`+
    `<div class="md-actions">`+
      `<button type="button" class="btn s" onclick="openC(${prevIdx})" aria-label="Previous certificate"><i data-lucide="chevron-left" width="16"></i>Prev</button>`+
      `<button type="button" class="btn s" onclick="openC(${nextIdx})" aria-label="Next certificate">Next<i data-lucide="chevron-right" width="16"></i></button>`+
      `<a class="btn p md-actions-end" href="${esc(verifyHref)}" target="_blank" rel="noopener noreferrer">Verify Credential ↗</a>`+
    `</div>`,
    k=>{
      if(k==='ArrowLeft')openC(prevIdx);
      if(k==='ArrowRight')openC(nextIdx);
    },
    'md-cert'
  );
}

function CertImage({cert}){
  const h=React.createElement;
  const src=cert.imageUrl||cert.imagePath||'';
  const [status,setStatus]=React.useState('loading');

  React.useEffect(()=>{setStatus(src?'loading':'error')},[src]);

  return h('div',{className:'ph'},
    h('div',{className:'ph-empty'},
      h(LucideIcon,{name:'award',size:34}),
      h('b',null,cert.title),
      h('span',{className:'mono',style:{fontSize:'.76rem'}},`${cert.issuer} · ${cert.date}`),
      h('span',{className:'mono',style:{fontSize:'.72rem',opacity:.78}},`Add screenshot at ${src}`)
    ),
    status!=='error'&&src
      ?h('img',{
          src,
          alt:cert.title,
          className:status==='ok'?'ok':'',
          onLoad:()=>setStatus('ok'),
          onError:()=>setStatus('error')
        })
      :null
  );
}

function CertificatesShowcaseSection(){
  const h=React.createElement;
  const tabs=React.useMemo(buildBrandTabs,[]);
  const [activeBrand,setActiveBrand]=React.useState('all');
  const [selectedIdx,setSelectedIdx]=React.useState(0);

  const cur=React.useMemo(()=>{
    const tab=tabs.find(t=>t.key===activeBrand)||tabs[0];
    return CERTIFICATIONS.filter(tab.match);
  },[tabs,activeBrand]);

  const rootRef=React.useRef(null);
  const listRef=React.useRef(null);
  const rowRefs=React.useRef([]);

  const safeIdx=cur.length?Math.min(selectedIdx,cur.length-1):0;
  const selectedCert=cur[safeIdx]||null;

  React.useEffect(()=>{
    activeCertList=cur;
  },[cur]);

  React.useEffect(()=>{
    observeReveals(rootRef.current);
  },[]);

  React.useEffect(()=>{
    bindCards();
  },[activeBrand,safeIdx]);

  const selectBrand=key=>{
    setActiveBrand(key);
    setSelectedIdx(0);
    if(listRef.current)listRef.current.scrollTop=0;
  };

  const stepSelection=delta=>{
    if(cur.length<=1)return;
    const next=(safeIdx+delta+cur.length)%cur.length;
    setSelectedIdx(next);
    const rowEl=rowRefs.current[next];
    if(rowEl&&typeof rowEl.scrollIntoView==='function'){
      rowEl.scrollIntoView({block:'nearest',behavior:'smooth'});
    }
  };

  const onShowcaseKeyDown=e=>{
    if(e.key==='ArrowDown'||e.key==='ArrowRight'){
      e.preventDefault();
      stepSelection(1);
    }else if(e.key==='ArrowUp'||e.key==='ArrowLeft'){
      e.preventDefault();
      stepSelection(-1);
    }
  };

  const verifyUrl=selectedCert?(selectedCert.verificationUrl||selectedCert.verifyUrl||LI_URL):LI_URL;
  const catPair=selectedCert&&typeof CATS!=='undefined'?CATS.find(k=>k[0]===selectedCert.category):null;
  const eyebrowLabel=selectedCert?(catPair?`${catPair[1]}${selectedCert.featured?' · ★ Featured':''}`:selectedCert.issuer):'';

  return h('div',{ref:rootRef,className:'cert-showcase-wrap',onKeyDown:onShowcaseKeyDown},
    h('div',{className:'pills cert-brand-tabs',id:'cf',role:'tablist','aria-label':'Filter certificates by brand','data-reveal':'left'},
      tabs.map(t=>h('button',{
        key:t.key,
        type:'button',
        role:'tab',
        'aria-selected':String(t.key===activeBrand),
        className:`pill deck-tab ${t.key===activeBrand?'on':''}`,
        onClick:()=>selectBrand(t.key)
      },
        h('span',null,t.label),
        h('span',{className:'tab-cnt mono'},t.count)
      ))
    ),
    h('div',{className:'cert-split','data-reveal':'right'},
      h('div',{
        ref:listRef,
        className:'card cert-list-panel',
        role:'listbox',
        'aria-label':'Certificates list'
      },
        cur.length
          ?cur.map((c,i)=>{
              const isActive=i===safeIdx;
              const col=brandAccent(c.issuer);
              return h('button',{
                key:`${activeBrand}-${c.title}`,
                ref:el=>{rowRefs.current[i]=el},
                type:'button',
                role:'option',
                'aria-selected':String(isActive),
                className:`cert-row ${isActive?'active':''}`,
                style:{'--brand-col':col},
                onClick:()=>setSelectedIdx(i)
              },
                h(BrandMiniBadge,{issuer:c.issuer}),
                h('div',{className:'cert-row-body'},
                  h('span',{className:'cert-row-title'},c.title),
                  h('span',{className:'cert-row-meta mono'},`${c.issuer} · ${c.date}`)
                ),
                h('span',{className:'cert-row-arrow mono','aria-hidden':'true'},'›')
              );
            })
          :h('p',{className:'mu',style:{padding:'24px',textAlign:'center'}},'No certificates in this category.')
      ),
      h('div',{className:'cert-preview-panel'},
        selectedCert
          ?h('div',{key:`${activeBrand}-${selectedCert.title}`,className:'cert-preview-card'},
              h('button',{
                type:'button',
                className:'cert-preview-stage',
                onClick:()=>openC(safeIdx),
                'aria-label':`Expand ${selectedCert.title} full-screen`
              },
                h(CertImage,{cert:selectedCert}),
                h('span',{className:'cert-zoom-badge mono'},
                  h(LucideIcon,{name:'maximize-2',size:13}),
                  h('span',null,'Expand')
                )
              ),
              h('div',{className:'cert-preview-foot'},
                h('div',{className:'cert-preview-topmeta'},
                  h('span',{className:'eyebrow'},eyebrowLabel),
                  h('span',{className:'mono cert-counter'},`${safeIdx+1} / ${cur.length}`)
                ),
                h('h3',{className:'cert-preview-title'},selectedCert.title),
                h('p',{className:'mu mono cert-preview-dates'},
                  `${selectedCert.issuer} · Issued ${selectedCert.date}`+
                  (selectedCert.expiry?` · Expires ${selectedCert.expiry}`:'')+
                  (selectedCert.credentialId?` · ID ${selectedCert.credentialId}`:'')
                ),
                h('div',{className:'cert-preview-actions'},
                  h('div',{className:'cert-prev-next'},
                    h('button',{
                      type:'button',
                      className:'btn s cert-nav-btn',
                      disabled:cur.length<=1,
                      onClick:()=>stepSelection(-1),
                      'aria-label':'Previous certificate'
                    },h(LucideIcon,{name:'arrow-left',size:15}),'Prev'),
                    h('button',{
                      type:'button',
                      className:'btn s cert-nav-btn',
                      disabled:cur.length<=1,
                      onClick:()=>stepSelection(1),
                      'aria-label':'Next certificate'
                    },'Next',h(LucideIcon,{name:'arrow-right',size:15}))
                  ),
                  h('a',{
                    className:'btn p cert-verify-cta',
                    href:verifyUrl,
                    target:'_blank',
                    rel:'noopener noreferrer'
                  },'Verify Credential ↗')
                )
              )
            )
          :null
      )
    )
  );
}

let certsRoot=null;
function renderC(){
  const host=$('#certificates-root');
  if(!host||!window.React||!window.ReactDOM)return;
  if(!certsRoot)certsRoot=ReactDOM.createRoot(host);
  ReactDOM.flushSync(()=>certsRoot.render(React.createElement(CertificatesShowcaseSection)));
}
