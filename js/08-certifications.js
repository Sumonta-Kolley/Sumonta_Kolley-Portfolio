/* ===== React interactive stacked certificate card deck ===== */
const HIGHLIGHT_BRANDS=['Google','LinkedIn Learning','IBM','AWS','Oracle','NVIDIA','Microsoft','Neo4j','Credly'];
const normalizeBrand=issuer=>{
  if(!issuer)return'More Brands';
  if(issuer==='Google'||issuer.startsWith('Google '))return'Google';
  if(issuer==='LinkedIn'||issuer==='LinkedIn Learning')return'LinkedIn Learning';
  if(issuer==='Amazon Web Services'||issuer==='AWS')return'AWS';
  return issuer;
};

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

const SLOTS_DESKTOP=[
  {x:0,y:0,rot:0,scale:1,z:30,op:1},
  {x:24,y:-18,rot:2.6,scale:.965,z:29,op:.97},
  {x:-24,y:-34,rot:-3.1,scale:.93,z:28,op:.93},
  {x:28,y:-48,rot:3.8,scale:.895,z:27,op:.86},
  {x:-14,y:-62,rot:-2.1,scale:.86,z:26,op:.72}
];
const SLOTS_MOBILE=[
  {x:0,y:0,rot:0,scale:1,z:30,op:1},
  {x:10,y:-13,rot:1.8,scale:.965,z:29,op:.97},
  {x:-10,y:-25,rot:-2.2,scale:.93,z:28,op:.93},
  {x:12,y:-36,rot:2.6,scale:.895,z:27,op:.86},
  {x:-6,y:-46,rot:-1.4,scale:.86,z:26,op:.72}
];
const slotFor=(depth,mobile)=>{
  const list=mobile?SLOTS_MOBILE:SLOTS_DESKTOP;
  return depth<list.length?list[depth]:{x:0,y:mobile?-50:-66,rot:0,scale:.84,z:4,op:0};
};

let activeCertList=CERTIFICATIONS,activeCertOrder=[];

function openC(origIdx){
  const list=activeCertList,order=activeCertOrder;
  const c=list[origIdx];
  if(!c)return;
  const pos=order.indexOf(origIdx);
  const prevIdx=pos>=0?order[(pos-1+order.length)%order.length]:(origIdx-1+list.length)%list.length;
  const nextIdx=pos>=0?order[(pos+1)%order.length]:(origIdx+1)%list.length;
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
      `<a class="btn p md-actions-end" href="${esc(verifyHref)}" target="_blank" rel="noopener">Official Verification Link ↗</a>`+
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
      h(LucideIcon,{name:'award',size:32}),
      h('b',null,cert.title),
      h('span',{className:'mono',style:{fontSize:'.76rem'}},`${cert.issuer} · ${cert.date}`),
      h('span',{className:'mono',style:{fontSize:'.72rem',opacity:.8}},`Add screenshot at ${src}`)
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

function CertificatesDeckSection(){
  const h=React.createElement;
  const tabs=React.useMemo(buildBrandTabs,[]);
  const [activeBrand,setActiveBrand]=React.useState('all');
  const cur=React.useMemo(()=>{
    const tab=tabs.find(t=>t.key===activeBrand)||tabs[0];
    return CERTIFICATIONS.filter(tab.match);
  },[tabs,activeBrand]);

  const [order,setOrder]=React.useState(()=>cur.map((_,i)=>i));
  const [frontStep,setFrontStep]=React.useState(0);
  const [sendingIdx,setSendingIdx]=React.useState(null);
  const [drag,setDrag]=React.useState(null);
  const [isMobile,setIsMobile]=React.useState(()=>window.innerWidth<600);

  const rootRef=React.useRef(null);
  const stageRef=React.useRef(null);
  const dragRef=React.useRef(null);
  const suppressClickRef=React.useRef(false);
  const animTimerRef=React.useRef(null);

  const selectBrand=key=>{
    const tab=tabs.find(t=>t.key===key)||tabs[0];
    const nextList=CERTIFICATIONS.filter(tab.match);
    clearTimeout(animTimerRef.current);
    dragRef.current=null;
    setActiveBrand(key);
    setOrder(nextList.map((_,i)=>i));
    setFrontStep(0);
    setSendingIdx(null);
    setDrag(null);
  };

  React.useEffect(()=>{
    activeCertList=cur;
    activeCertOrder=order;
  },[cur,order]);

  React.useEffect(()=>{
    const onResize=()=>{
      const w=stageRef.current?stageRef.current.clientWidth:window.innerWidth;
      setIsMobile(w<600);
    };
    onResize();
    addEventListener('resize',onResize);
    return()=>{
      removeEventListener('resize',onResize);
      clearTimeout(animTimerRef.current);
    };
  },[]);

  React.useEffect(()=>{
    bindCards();
    observeReveals(rootRef.current);
  },[activeBrand]);

  const sendTopToBack=React.useCallback(()=>{
    if(order.length<=1)return;
    clearTimeout(animTimerRef.current);
    const movedIdx=order[0];
    setSendingIdx(movedIdx);
    setOrder(prev=>prev.length<=1?prev:[...prev.slice(1),prev[0]]);
    setFrontStep(s=>(s+1)%order.length);
    animTimerRef.current=setTimeout(()=>setSendingIdx(null),460);
  },[order]);

  const bringLastToFront=React.useCallback(()=>{
    if(order.length<=1)return;
    clearTimeout(animTimerRef.current);
    setSendingIdx(null);
    setOrder(prev=>prev.length<=1?prev:[prev[prev.length-1],...prev.slice(0,-1)]);
    setFrontStep(s=>(s-1+order.length)%order.length);
  },[order.length]);

  const promoteToFront=React.useCallback(origIdx=>{
    const pos=order.indexOf(origIdx);
    if(pos<=0)return;
    clearTimeout(animTimerRef.current);
    setSendingIdx(null);
    setOrder(prev=>{
      const p=prev.indexOf(origIdx);
      return p<=0?prev:[...prev.slice(p),...prev.slice(0,p)];
    });
    setFrontStep(s=>(s+pos)%order.length);
  },[order]);

  const onPointerDown=(e,origIdx)=>{
    if(e.button&&e.button!==0)return;
    if(order[0]!==origIdx){
      promoteToFront(origIdx);
      return;
    }
    clearTimeout(animTimerRef.current);
    setSendingIdx(null);
    const st={origIdx,id:e.pointerId,startX:e.clientX,startY:e.clientY,dx:0,dy:0,moved:false};
    dragRef.current=st;
    setDrag(st);
    try{e.currentTarget.setPointerCapture(e.pointerId)}catch(_){}
  };

  const onPointerMove=e=>{
    const st=dragRef.current;
    if(!st||e.pointerId!==st.id)return;
    const dx=e.clientX-st.startX,dy=e.clientY-st.startY;
    const moved=st.moved||Math.hypot(dx,dy)>6;
    const next={...st,dx,dy,moved};
    dragRef.current=next;
    if(moved)setDrag(next);
  };

  const endDrag=e=>{
    const st=dragRef.current;
    if(!st||e.pointerId!==st.id)return;
    dragRef.current=null;
    setDrag(null);
    try{e.currentTarget.releasePointerCapture(st.id)}catch(_){}

    if(!st.moved){
      if(e.type==='pointerup')openC(st.origIdx);
      return;
    }
    suppressClickRef.current=true;
    setTimeout(()=>{suppressClickRef.current=false},90);

    const w=stageRef.current?stageRef.current.clientWidth:600;
    const threshold=w<540?72:95;
    if(Math.hypot(st.dx,st.dy)>=threshold&&order.length>1){
      sendTopToBack();
    }
  };

  const dragDist=drag&&drag.moved?Math.hypot(drag.dx,drag.dy):0;
  const dragProgress=Math.min(1,dragDist/105);

  return h('div',{ref:rootRef},
    h('div',{className:'pills deck-tabs',id:'cf',role:'tablist','aria-label':'Filter certificates by brand','data-reveal':'left'},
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
    h('div',{className:'deck-shell','data-reveal':'right'},
      h('div',{className:'deck-stage',id:'cg',ref:stageRef,'aria-label':'Interactive certificate card stack'},
        cur.length
          ?cur.map((c,origIdx)=>{
              const depth=order.indexOf(origIdx);
              if(depth<0)return null;
              const isTop=depth===0;
              const isPeek=depth>0&&depth<5;
              const isDragging=drag&&drag.moved&&drag.origIdx===origIdx;
              const isSending=sendingIdx===origIdx;

              let slot=slotFor(depth,isMobile);
              let x=slot.x,y=slot.y,rot=slot.rot,scale=slot.scale,z=slot.z,op=slot.op;
              if(isDragging){
                x=drag.dx;y=drag.dy;
                rot=Math.max(-18,Math.min(18,drag.dx*0.045));
                scale=1.02;z=40;op=1;
              }else if(depth===1&&drag&&drag.moved){
                x=slot.x*(1-dragProgress);
                y=slot.y*(1-dragProgress);
                rot=slot.rot*(1-dragProgress);
                scale=slot.scale+(1-slot.scale)*dragProgress;
              }else if(isSending){
                z=2;
              }

              const cls=[
                'card','deck-card',
                isTop?'is-top':'',
                isPeek?'is-peek':'',
                isDragging?'dragging no-anim':'',
                isSending?'sending-back':''
              ].filter(Boolean).join(' ');

              return h('article',{
                key:`${activeBrand}-${origIdx}`,
                className:cls,
                role:'button',
                tabIndex:isTop?0:-1,
                'aria-hidden':isTop?'false':'true',
                'aria-label':`${c.title} by ${c.issuer}`,
                style:{
                  zIndex:z,
                  opacity:op,
                  pointerEvents:depth<5?'auto':'none',
                  transform:`translate3d(${x}px,${y}px,0) rotate(${rot}deg) scale(${scale})`
                },
                onPointerDown:e=>onPointerDown(e,origIdx),
                onPointerMove:isTop?onPointerMove:undefined,
                onPointerUp:isTop?endDrag:undefined,
                onPointerCancel:isTop?endDrag:undefined,
                onClick:()=>{
                  if(suppressClickRef.current||window.PointerEvent)return;
                  if(order[0]===origIdx)openC(origIdx);
                  else promoteToFront(origIdx);
                },
                onKeyDown:e=>{
                  if(e.key==='Enter'||e.key===' '){
                    e.preventDefault();
                    if(order[0]===origIdx)openC(origIdx);
                    else promoteToFront(origIdx);
                  }else if(e.key==='ArrowRight'){
                    e.preventDefault();sendTopToBack();
                  }else if(e.key==='ArrowLeft'){
                    e.preventDefault();bringLastToFront();
                  }
                }
              },
                h('div',{className:'deck-winbar'},
                  h('span',{className:'desk-dots','aria-hidden':'true'},h('i'),h('i'),h('i')),
                  h('span',{className:'deck-win-title'},c.title),
                  h('span',{className:'chip deck-win-issuer'},c.issuer)
                ),
                h('div',{className:'deck-media'},h(CertImage,{cert:c})),
                h('div',{className:'deck-card-foot'},
                  h('span',{className:'mono mu',style:{fontSize:'.76rem'}},
                    c.date+(c.expiry?` · Exp ${c.expiry}`:'')
                  ),
                  h('span',{className:'mono deck-expand-hint'},
                    h(LucideIcon,{name:'maximize-2',size:13}),
                    h('span',null,'Click to expand')
                  )
                )
              );
            })
          :h('p',{className:'mu',style:{textAlign:'center',padding:'60px 20px'}},'No certificates found for this brand.')
      ),
      h('div',{className:'deck-bar'},
        h('button',{
          type:'button',
          className:'btn s deck-nav',
          id:'deck-prev',
          disabled:cur.length<=1,
          'aria-label':'Previous certificate',
          onClick:bringLastToFront
        },h(LucideIcon,{name:'arrow-left',size:16}),'Prev'),
        h('span',{className:'deck-status mono',id:'deck-pos'},
          cur.length?`${(frontStep%cur.length)+1} / ${cur.length} · Drag top card or click to expand`:'0 / 0'
        ),
        h('button',{
          type:'button',
          className:'btn s deck-nav',
          id:'deck-next',
          disabled:cur.length<=1,
          'aria-label':'Next certificate',
          onClick:sendTopToBack
        },'Next',h(LucideIcon,{name:'arrow-right',size:16}))
      )
    )
  );
}

let certsRoot=null;
function renderC(){
  const host=$('#certificates-root');
  if(!host||!window.React||!window.ReactDOM)return;
  if(!certsRoot)certsRoot=ReactDOM.createRoot(host);
  ReactDOM.flushSync(()=>certsRoot.render(React.createElement(CertificatesDeckSection)));
}
