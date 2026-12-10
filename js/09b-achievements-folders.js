/* ===== React interactive desktop folders for Achievements, Community & Google Cloud Arcade ===== */
const FOLDER_DEFS=[
  {
    key:'communities',
    tabLabel:'Communities',
    title:'Communities',
    countText:`${COMMUNITIES_DATA.length} communities`,
    color:'#4A6B82',
    colorLight:'#6288A2',
    colorDark:'#375266',
    items:COMMUNITIES_DATA
  },
  {
    key:'events',
    tabLabel:'Events',
    title:'Events & Workshops',
    countText:`${EVENTS_DATA.length} events`,
    color:'#3E7B7F',
    colorLight:'#54989C',
    colorDark:'#2D5E62',
    items:EVENTS_DATA
  },
  {
    key:'arcade',
    tabLabel:'Cloud Arcade',
    title:'Google Cloud Arcade',
    countText:`${ACHIEVEMENTS.length} milestones`,
    color:'#C99342',
    colorLight:'#DCA95B',
    colorDark:'#9D6F28',
    isArcade:true,
    items:ACHIEVEMENTS
  }
];

function GdgLogo({size=22}){
  const h=React.createElement;
  return h('svg',{
    className:'gdg-ico',
    width:size,
    height:Math.round(size*0.6875),
    viewBox:'0 0 32 22',
    fill:'none',
    'aria-hidden':'true'
  },
    h('path',{d:'M12.5 4.2L4.2 11',stroke:'#EA4335',strokeWidth:'3.6',strokeLinecap:'round'}),
    h('path',{d:'M4.2 11l8.3 6.8',stroke:'#4285F4',strokeWidth:'3.6',strokeLinecap:'round'}),
    h('path',{d:'M19.5 4.2L27.8 11',stroke:'#34A853',strokeWidth:'3.6',strokeLinecap:'round'}),
    h('path',{d:'M27.8 11l-8.3 6.8',stroke:'#FBBC05',strokeWidth:'3.6',strokeLinecap:'round'})
  );
}

function GoogleCloudLogo({size=22}){
  const h=React.createElement;
  const gcpPaths=typeof SKILL_ICONS!=='undefined'&&SKILL_ICONS['Google Cloud (GCP)']
    ?SKILL_ICONS['Google Cloud (GCP)']
    :'<path fill="#EA4335" d="M15.4 9.2A5.3 5.3 0 0 0 7 7.9l2.4 2.4a2.3 2.3 0 0 1 3.7.7h2.3z"/><path fill="#4285F4" d="M17.4 10.8h-2a2.5 2.5 0 0 1 .2 4.8v2.7a5 5 0 0 0 1.8-7.5z"/><path fill="#34A853" d="M8.5 18.3h7.1v-2.7H8.5a2.4 2.4 0 0 1-.8-.1l-2.3 2.3c1 .3 2 .5 3.1.5z"/><path fill="#FBBC05" d="M5.4 17.8l2.3-2.3a2.4 2.4 0 0 1 1.7-4.7L7 8.4a5.2 5.2 0 0 0-1.6 9.4z"/>';
  return h('svg',{
    className:'gdg-ico',
    width:size,
    height:size,
    viewBox:'0 0 24 24',
    'aria-hidden':'true',
    dangerouslySetInnerHTML:{__html:gcpPaths}
  });
}

function FolderBadgeIcon({isArcade}){
  const h=React.createElement;
  return isArcade
    ?h('span',{className:'f-badge-ico',title:'Google Cloud Arcade'},h(GoogleCloudLogo,{size:20}))
    :h('span',{className:'f-badge-ico',title:'Google Developer Group'},h(GdgLogo,{size:24}));
}

function ArcadeThumbImage({item}){
  const h=React.createElement;
  const [status,setStatus]=React.useState('loading');
  React.useEffect(()=>{setStatus(item.image?'loading':'error')},[item.image]);
  return h('div',{className:'arcade-thumb'},
    h('div',{className:'ph'},
      h('div',{className:'ph-empty'},
        h(LucideIcon,{name:'image-plus',size:26}),
        h('b',null,item.label||item.title),
        h('span',{className:'mono',style:{fontSize:'.72rem'}},`Add image at ${item.image}`)
      ),
      status!=='error'&&item.image
        ?h('img',{
            src:item.image,
            alt:item.alt||item.title,
            className:status==='ok'?'ok':'',
            onLoad:()=>setStatus('ok'),
            onError:()=>setStatus('error')
          })
        :null
    )
  );
}

function AchievementsFoldersSection(){
  const h=React.createElement;
  const [openFolder,setOpenFolder]=React.useState(null);
  const rootRef=React.useRef(null);
  const panelRef=React.useRef(null);

  const activeFolder=React.useMemo(
    ()=>FOLDER_DEFS.find(f=>f.key===openFolder)||null,
    [openFolder]
  );

  React.useEffect(()=>{
    observeReveals(rootRef.current);
  },[]);

  React.useEffect(()=>{
    if(openFolder&&panelRef.current){
      bindCards();
    }
  },[openFolder]);

  const toggleFolder=key=>{
    setOpenFolder(prev=>prev===key?null:key);
  };

  return h('div',{ref:rootRef,className:'ach-folders-wrap'},
    h('p',{className:'ach-hint','data-reveal':'left'},
      'hover to peek, tap a folder — every card is a milestone!'
    ),
    activeFolder
      ?h('div',{
          key:activeFolder.key,
          ref:panelRef,
          className:'folder-panel',
          style:{'--folder-ac':activeFolder.color,'--folder-ac2':activeFolder.colorLight},
          role:'region',
          'aria-label':`${activeFolder.title} milestones`
        },
          h('div',{className:'folder-panel-head'},
            h('div',{className:'folder-panel-title'},
              h('span',{className:'folder-dot'}),
              h('b',{className:'dsp'},activeFolder.title),
              h('span',{className:'chip mono',style:{margin:0}},activeFolder.countText)
            ),
            h('button',{
              type:'button',
              className:'btn s folder-close-btn',
              onClick:()=>setOpenFolder(null),
              'aria-label':`Close ${activeFolder.title} folder`
            },h(LucideIcon,{name:'x',size:15}),'Close')
          ),
          activeFolder.isArcade
            ?h('div',{className:'folder-grid folder-grid-2'},
                activeFolder.items.map((item,idx)=>h('button',{
                  key:item.image||item.title,
                  type:'button',
                  className:'milestone-card arcade-photo-card',
                  onClick:e=>{e.stopPropagation();openZ(idx)},
                  onAnimationEnd:e=>e.currentTarget.classList.add('pop-done'),
                  style:{'--i':idx,'--folder-ac':activeFolder.color},
                  'aria-label':`Inspect ${item.title||item.label}`
                },
                  h('div',{className:'mc-top'},
                    h(FolderBadgeIcon,{isArcade:true}),
                    h('span',{className:'mono mc-num'},String(idx+1).padStart(2,'0'))
                  ),
                  h(ArcadeThumbImage,{item}),
                  h('h3',{className:'mc-title'},item.title||item.label),
                  h('div',{className:'mc-foot'},
                    h('p',{className:'mc-caption'},item.caption),
                    h('span',{className:'mc-ext mono','aria-hidden':'true'},'⤢')
                  )
                ))
              )
            :h('div',{className:'folder-grid'},
                activeFolder.items.map((item,idx)=>h('a',{
                  key:item.title,
                  className:'milestone-card',
                  href:item.url||(typeof GDEV_PROFILE_URL!=='undefined'?GDEV_PROFILE_URL:'https://g.dev/sumontakolley'),
                  target:'_blank',
                  rel:'noopener noreferrer',
                  onClick:e=>e.stopPropagation(),
                  onAnimationEnd:e=>e.currentTarget.classList.add('pop-done'),
                  style:{'--i':idx,'--folder-ac':activeFolder.color},
                  'aria-label':`${item.title} — View on Google Developer Profile`
                },
                  h('div',{className:'mc-top'},
                    h(FolderBadgeIcon,{isArcade:false}),
                    h('span',{className:'mono mc-num'},String(idx+1).padStart(2,'0'))
                  ),
                  h('h3',{className:'mc-title'},item.title),
                  h('div',{className:'mc-foot'},
                    h('p',{className:'mono mc-date'},item.date),
                    h('span',{className:'mc-ext mono','aria-hidden':'true'},'↗')
                  )
                ))
              )
        )
      :null,
    h('div',{className:'folders-row','data-reveal':'right'},
      FOLDER_DEFS.map(f=>{
        const isOpen=openFolder===f.key;
        const previews=f.items.slice(0,3);
        const peekCls=`folder-peeks${previews.length===2?' folder-peeks-2':''}`;
        return h('button',{
          key:f.key,
          type:'button',
          className:`desktop-folder ${f.isArcade?'is-arcade':''} ${isOpen?'is-open':''}`,
          style:{
            '--folder-ac':f.color,
            '--folder-ac2':f.colorLight,
            '--folder-dark':f.colorDark
          },
          'aria-expanded':String(isOpen),
          onClick:()=>toggleFolder(f.key)
        },
          h('span',{className:'folder-tab mono'},f.tabLabel),
          h('div',{className:'folder-back'},
            h('div',{className:peekCls,'aria-hidden':'true'},
              previews.map((p,idx)=>h('div',{
                key:p.title||p.label,
                className:`peek-card peek-${idx}`
              },
                h('span',{className:'peek-code'},f.isArcade?h(GoogleCloudLogo,{size:17}):h(GdgLogo,{size:18})),
                h('span',{className:'peek-text'},p.title||p.label)
              ))
            )
          ),
          h('div',{className:'folder-flap'},
            h('div',{className:'folder-flap-inner'},
              h('div',{className:'folder-label-row'},
                h('b',{className:'dsp folder-name'},f.title),
                h('span',{className:'folder-state mono'},isOpen?'Open ▾':'Tap ▸')
              ),
              h('span',{className:'mono folder-count'},f.countText)
            )
          )
        );
      })
    )
  );
}

let foldersRoot=null;
function renderFolders(){
  const host=$('#achievements-folders');
  if(!host||!window.React||!window.ReactDOM)return;
  if(!foldersRoot)foldersRoot=ReactDOM.createRoot(host);
  ReactDOM.flushSync(()=>foldersRoot.render(React.createElement(AchievementsFoldersSection)));
}
