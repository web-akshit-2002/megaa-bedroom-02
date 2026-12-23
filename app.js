(() => {
  'use strict';
  const $ = (sel, root=document) => root.querySelector(sel);
  const content = $('#content'), dialog = $('#zoom');
  const concepts = [
    {
      title: 'Black & Ivory Drama', slug:'black-ivory', file:'black_ivory', accent:'#33312e',
      story:['A ribbed black headboard frames soft ivory bedding.', 'Graphic armchairs pick up the contrast beneath a crystal chandelier.'],
      materials:[['#212122','Ebony','Fluted panelling'],['#605b57','Smoke','Slate flooring'],['#a38a65','Antique gold','Brushed brass'],['#c9bba8','Stone','Woven rug'],['#f1ede3','Ivory','Bouclé upholstery']],
      details:[['Fluted headboard',75,56,37],['Window sofa',44,60,32],['Geometric armchair',56,87,32]],
      alt:'Monochrome bedroom with a black panelled wall, ivory sofa and a pair of patterned club chairs.',
      extraViews:[
        ['b','Bed wall','View B','assets/renders/view_b_theme1_black_ivory','Front view facing the fluted black bed, ornate crystal chandelier, marble nightstands and patterned armchairs.'],
        ['c','Entrance wall','View C','assets/renders/view_c_theme1_black_ivory','Reverse view from the window toward the entrance door, TV console, striped feature wall and lounge chairs.'],
        ['lounge','Window lounge','Lounge','assets/renders/view_lounge_theme1_black_ivory','Corner window lounge with curved ivory sofa, black marble coffee table, horse artwork and floor-to-ceiling drapes.']
      ]
    },
    {
      title:'Burgundy Royal', slug:'burgundy-royal', file:'burgundy_royal', accent:'#713131',
      story:['Burgundy velvet and veined marble wrap around the bed.', 'A blush sofa and pale linen lighten the deep red of the ceiling.'],
      materials:[['#50191f','Burgundy','Velvet upholstery'],['#804048','Claret','Lacquered joinery'],['#bb7e79','Rose','Brushed fabric'],['#c29c6b','Honey','Oak parquet'],['#eddfc9','Cream','Bed linen']],
      details:[['Velvet bed',67,64,40],['Ribbed bench',49,74,31],['Lounge chair & table',87,85,31]],
      alt:'Deep burgundy bedroom with marble panelling, cream bedding, rose lounge chairs and warm timber flooring.',
      extraViews:[
        ['b','Bed wall','View B','assets/renders/view_b_theme2_burgundy_royal','Front view facing the burgundy grid headboard wall, veined marble upper panel, red glass chandelier and ribbed bench.'],
        ['c','Entrance wall','View C','assets/renders/view_c_theme2_burgundy_royal','Reverse view from the window toward the dark entrance door, fan-sconce TV wall, glossy red console and armchairs.'],
        ['lounge','Window lounge','Lounge','assets/renders/view_lounge_theme2_burgundy_royal','Twilight window lounge with curved blush sofa, plum marble coffee table, pleated lamp and sheer drapes.']
      ]
    },
    {
      title:'Warm Beige Contemporary', slug:'warm-beige', file:'warm_beige', accent:'#aa8861',
      story:['Pale oak and soft plaster carry daylight across the room.', 'Olive cushions and a woven bench add depth to the neutral palette.'],
      materials:[['#505039','Olive','Woven cushions'],['#916d4c','Caramel','Oak veneer'],['#bfa286','Sand','Linen upholstery'],['#d9c6ae','Oat','Textured plaster'],['#f3ead9','Chalk','Travertine']],
      details:[['Upholstered bed',67,60,39],['Oak bedside table',82,68,28],['Window seat',42,60,31]],
      alt:'Daylit neutral bedroom with a cream fabric bed, ribbed oak tables, soft stone finishes and patterned chairs.',
      extraViews:[
        ['b','Bed wall','View B','assets/renders/view_b_theme3_warm_beige','Front view facing the cream bouclé bed, warm ribbed oak panels, ring pendant chandelier and bright balcony glazing.']
      ]
    },
    {
      title:'Warm Wood & Bronze', slug:'wood-bronze', file:'warm_wood_bronze', accent:'#664530',
      story:['Carved walnut brings a fine, leafy pattern to the wall behind the bed.', 'Bronze lighting warms the marble tables and layered bedding.'],
      materials:[['#3e2a22','Espresso','Dark marble'],['#714831','Walnut','Carved timber'],['#aa794c','Bronze','Satin metal'],['#b69c87','Taupe','Suede upholstery'],['#e7d7c0','Almond','Knitted throw']],
      details:[['Carved bed wall',72,49,36],['Timber nightstand',83,64,29],['Curved lounge chair',63,85,33]],
      alt:'Walnut bedroom with a carved relief wall, bronze pendant, upholstered bed and a pair of sculptural chairs.',
      extraViews:[
        ['b','Bed wall','View B','assets/renders/view_b_theme4_warm_wood_bronze','Front view facing the carved botanical walnut wall, wavy bronze chandelier, faux-fur bench and contour rug.']
      ]
    },
    {
      title:'Classic Colourful', slug:'classic-colourful', file:'classic_colourful', accent:'#a5762b',
      story:['A tufted ochre headboard sits against ivory wall mouldings.', 'Teal glass and a painted ceiling draw the eye upwards.'],
      materials:[['#21575a','Teal','Cut glass'],['#654331','Chestnut','Timber flooring'],['#b18032','Ochre','Tufted velvet'],['#cdb187','Champagne','Antique brass'],['#eee5d5','Pearl','Painted mouldings']],
      details:[['Tufted headboard',72,58,37],['Striped sofa',44,58,32],['Velvet bench',51,71,30]],
      alt:'Classic ivory room with ochre velvet furniture, a teal chandelier, framed artwork and a painted ceiling.',
      extraViews:[
        ['b','Bed wall','View B','assets/renders/view_b_theme5_classic_colourful','Front view facing the tufted ochre wing bed, colourful abstract artwork, teal beaded chandelier and painted fresco ceiling.']
      ]
    }
  ].map((c,i)=>{
    const baseUrl='assets/renders/view_a_theme'+(i+1)+'_'+c.file;
    const viewsList=[{key:'a',label:'Entrance',tag:'View A',url:baseUrl,alt:c.alt},...(c.extraViews||[]).map(([key,label,tag,url,alt])=>({key,label,tag,url,alt}))];
    return {...c,i,n:'0'+(i+1),url:baseUrl,viewsList};
  });
  const paths = {
    concepts:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
    compare:'<path d="M12 2v20M9 5H3v14h6m6-14h6v14h-6"/>',
    plan:'<path d="M9 21H3V3h18v18h-7M3 13h6V3m5 9h7m-7-3v6"/>',
    walk:'<path d="m12 2 9 5v10l-9 5-9-5V7l9-5ZM3 7l9 5 9-5m-9 5v10"/>',
    expand:'<path d="M9 4H4v5m11-5h5v5m0 6v5h-5m-6 0H4v-5"/>',
    shrink:'<path d="M9 3v6H3m18 0h-6V3M3 15h6v6m6 0v-6h6"/>',
    open:'<path d="M5 19 19 5M6 5h13v13"/>', next:'<path d="M3 12h18m-7-7 7 7-7 7"/>',prev:'<path d="M21 12H3m7-7-7 7 7 7"/>',
    close:'<path d="m5 5 14 14M19 5 5 19"/>', down:'<path d="m6 9 6 6 6-6"/>',
    swap:'<path d="M3 8h18l-5-5m5 13H3l5 5"/>',split:'<path d="M12 2v20M8 8l-4 4 4 4m8-8 4 4-4 4"/>',
    restart:'<path d="M4 4v6h6M4 10a8 8 0 1 1 1 7"/>',
    plus:'<path d="M12 4v16M4 12h16"/>',minus:'<path d="M4 12h16"/>',
    dim:'<path d="M3 5v14m18-14v14M3 12h18m-15-3-3 3 3 3m12-6 3 3-3 3"/>',
    move:'<path d="M12 2v20M2 12h20M9 5l3-3 3 3m4 4 3 3-3 3M9 19l3 3 3-3M5 9l-3 3 3 3"/>'
  };
  const icon=(key)=>`<svg viewBox="0 0 24 24" class="icon" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[key]}</svg>`;
  const menu=[['home','concepts','Design Concepts'],['compare','compare','Compare'],['plan','plan','Floor Plan'],['walkthrough','walk','Layout Walkthrough']];
  $('#main-nav').innerHTML=menu.map(([route,ic,label])=>`<a href="#${route}">${icon(ic)}${label}</a>`).join('');
  let selected=3, pair=[0,3], split=false, splitPercent=50, compareView='a', heroShots=[0,0,0,0,0], trip=null, walkLoader, walkGeneration=0, previousRoute='';
  const shotOf=(c,key)=>c.viewsList.find(v=>v.key===key)||c.viewsList[0];
  const link=c=>'#theme/'+c.slug;
  const swatches=c=>`<span class="swatches" aria-label="${c.materials.map(m=>m[1]).join(', ')}">${c.materials.map(([hex,name])=>`<i title="${name}" style="--colour:${hex}"></i>`).join('')}</span>`;
  const palette=c=>`<ul class="palette">${c.materials.map(([hex,name,finish])=>`<li><i style="--colour:${hex}"></i><span>${name}<small>${finish}</small></span></li>`).join('')}</ul>`;
  const choice=(id,i,label)=>`<label class="select"><span class="select-text" aria-hidden="true">${concepts[i].title}</span><select id="${id}" aria-label="${label}">${concepts.map((c)=>`<option value="${c.i}" ${c.i===i?'selected':''}>${c.title}</option>`).join('')}</select>${icon('down')}</label>`;
  const enlarge=(i,what,label='Enlarge render')=>`<button class="enlarge" data-zoom="${i}" aria-label="${label}">${what}<span class="enlarge-ic">${icon('expand')}</span></button>`;
  const dims=`<div class="dimensions">${icon('dim')}<span>14′ 11″ × 26′ 5″</span><b></b>10′ ceiling</div>`;
  const card=(c)=>`<a href="${link(c)}" class="card" id="card-${c.i}" aria-label="Explore ${c.title}">
    <div class="cover" style="--base:${c.accent}"><img src="${c.url}.webp" srcset="${c.url}.webp 768w, ${c.url}-large.webp 1248w" sizes="(max-width: 680px) 91vw, (max-width: 960px) 45vw, ${c.i<3?'min(29vw,540px)':'min(44vw,820px)'}" width="768" height="512" alt="${c.alt}" decoding="async" ${c.i<2?'fetchpriority="high"':'loading="lazy"'}><span class="view-count">${c.viewsList.length} views</span><span class="view">${icon('open')}</span></div>
    <div class="card-line"><span class="numero">${c.n}</span><h2>${c.title}</h2>${swatches(c)}</div>
  </a>`;
  function gallery(){
    return `<div class="page-head"><h1>Bed Room 02 <span class="dash">–</span> <em>Design Concepts</em></h1>${dims}</div>
      <section class="gallery" aria-label="Five design concepts">${concepts.map(card).join('')}</section>`;
  }
  const tabs=(c)=>`<div class="pager"><a href="${link(concepts[(c.i+4)%5])}" aria-label="Previous theme">${icon('prev')}<span>Previous</span></a><span>${c.n} <i>/</i> 05</span><a href="${link(concepts[(c.i+1)%5])}" aria-label="Next theme"><span>Next</span>${icon('next')}</a></div>`;
  function theme(c){
    selected=c.i;
    const activeIdx=heroShots[c.i]<c.viewsList.length?heroShots[c.i]:0;
    const activeShot=c.viewsList[activeIdx];
    const hasMultiple=c.viewsList.length>1;
    const viewTabs=hasMultiple?`<div class="view-tabs" role="tablist" aria-label="Camera views">${c.viewsList.map((v,k)=>`<button type="button" role="tab" data-hero-shot="${k}" aria-selected="${k===activeIdx}" aria-pressed="${k===activeIdx}"><span class="vt-tag">${v.tag}</span><span>${v.label}</span></button>`).join('')}</div>`:'';
    const extraGrid=hasMultiple?`<section class="angles"><h2>All camera angles</h2>
      <div class="angles-grid cols-${c.viewsList.length}">${c.viewsList.map((v,k)=>`<figure>${enlarge(c.i+':shot:'+k,`<div class="angle-thumb"><img src="${v.url}.webp" width="768" height="512" alt="${v.alt}" loading="lazy"></div>`,'Enlarge '+c.title+' '+v.tag)}<figcaption><span class="numero">${v.tag}</span> ${v.label}</figcaption></figure>`).join('')}</div></section>`:'';
    return `<div class="theme-top"><a href="#home" class="back">${icon('prev')} All concepts</a>${tabs(c)}</div>
      <div class="theme-title"><h1>${c.title}</h1><a class="subtle" href="#compare">${icon('compare')} Compare</a></div>
      <div class="hero">${enlarge(c.i+':shot:'+activeIdx,`<img src="${activeShot.url}.jpg" alt="${activeShot.alt}" width="1248" height="832" fetchpriority="high">`,'Enlarge '+activeShot.tag)}</div>
      ${viewTabs}
      <div class="story"><p>${c.story[0]}<br> ${c.story[1]}</p></div>
      <section class="finish"><h2>Colour &amp; material palette</h2>${palette(c)}</section>
      <section class="closeups"><h2>Furniture details</h2>
        <div class="trio">${c.details.map(([name,x,y,w],j)=>`<figure>${enlarge(c.i+'-'+j,detail(c,j),name+' close-up')}<figcaption>${name}</figcaption></figure>`).join('')}</div></section>
      ${extraGrid}
      <div class="theme-bottom"><a href="#walkthrough" class="subtle">${icon('walk')} Layout Walkthrough</a>${tabs(c)}</div>`;
  }
  function detail(c,j){
    const [name,x,y,w]=c.details[j];
    const left=Math.max(0,Math.min(100-w,x-w/2)), top=Math.max(0,Math.min(100-w*1.125,y-w*.5625));
    return `<div class="crop"><img src="${c.url}.jpg" alt="${name}" style="width:${10000/w}%;left:${-left*100/w}%;top:${-top*100/(w*1.125)}%"></div>`;
  }
  function compare(){
    const [a,b]=pair.map(i=>concepts[i]);
    const sa=shotOf(a,compareView), sb=shotOf(b,compareView);
    const pairRows=pair.map((i,j)=>`<div class="choice">${choice('side'+j,i,j?'Right theme':'Left theme')}</div>`);
    return `<div class="page-head"><h1>Compare <em>themes</em></h1>
      <div class="compare-mode">
        <button type="button" data-cview="a" aria-pressed="${compareView==='a'}">View A · Entrance</button>
        <button type="button" data-cview="b" aria-pressed="${compareView==='b'}">View B · Bed wall</button>
        <span class="mode-sep" aria-hidden="true"></span>
        <button type="button" data-mode="pair" aria-pressed="${!split}">${icon('compare')}Side by side</button>
        <button type="button" data-mode="slide" aria-pressed="${split}">${icon('split')}Slider</button>
      </div></div>
      <div class="compare-fields">${pairRows[0]}<button id="swap" aria-label="Swap themes" title="Swap themes">${icon('swap')}</button>${pairRows[1]}</div>
      ${split?`<div class="split" style="--cut:${splitPercent}%">
        <img src="${sb.url}.jpg" alt="${sb.alt}"><img class="mask" src="${sa.url}.jpg" alt="${sa.alt}">
        <span class="handle">${icon('split')}</span>
        <input id="split-position" type="range" min="0" max="100" value="${splitPercent}" aria-label="Reveal left theme">
      </div>`:`<section class="two-up" aria-label="Renders">${[[a,sa],[b,sb]].map(([c,s])=>enlarge(c.i+':shot:'+c.viewsList.indexOf(s),`<img src="${s.url}.jpg" width="1248" height="832" alt="${s.alt}">`,'Enlarge '+c.title+' '+s.tag)).join('')}</section>`}
      <section class="two-up compare-finish" aria-label="Finishes">${[a,b].map(c=>`<div><a class="go-theme" href="${link(c)}">${c.title} ${icon('open')}</a>${palette(c)}</div>`).join('')}</section>`;
  }
  function plan(){
    return `<div class="page-head"><h1>Floor <em>plan</em></h1>${dims}</div>
    <section class="drawing"><div class="plan-text"><h2>Bed Room 02</h2>
      <dl><div><dt>Width</dt><dd>14′ 11″</dd></div><div><dt>Length</dt><dd>26′ 5″</dd></div><div><dt>Ceiling height</dt><dd>10′ 0″</dd></div></dl>
      <a class="subtle" href="#walkthrough">${icon('walk')} Layout Walkthrough ${icon('next')}</a>
    </div>
    ${enlarge('plan','<img src="assets/plan.svg" alt="Dimensioned plan of the bedroom with entry, dressing room, bed, window lounge and balconies.">','Enlarge floor plan')}</section>`;
  }
  const views=['Entrance','Bedside','Window','TV wall','Lounge'];
  Object.assign(paths,{
    entry:'<path d="M2 21h20M5 21V4h13v17M8 21V6l10-2M8 21l10-2M11 13h.4"/>',
    bed:'<path d="M4 14V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8M6 13v-3a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v3m2 0v-3a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v3M4 18v2m16-2v2"/><rect x="2" y="13" width="20" height="5" rx="1.8"/>',
    window:'<path d="M4 20V4h16v16M2 20h20M12 4v16M5 10h14M7 15l2-2m6 4 2-2"/>',
    tv:'<rect x="2" y="4.5" width="20" height="13" rx="1.6"/><path d="M12 17.5V20M7 20h10"/>',
    sofa:'<path d="M4 10V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v2M5 18v2m14-2v2M2 12v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-4 0v2H6v-2a2 2 0 0 0-4 0Z"/>'
  });
  let currentView=0, immersive=false;
  const originalView=document.createElement('button');
  originalView.className='show-render';
  originalView.innerHTML='<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4" width="19" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.75"/><path d="M3 17l5-4 3.5 3 4.5-5 5.5 5.5"/></svg>View render';
  const walkViewMap=['a','b','c','b','lounge'];
  originalView.onclick=()=>{
    const c=concepts[selected];
    const desired=walkViewMap[currentView]||'a';
    const match=shotOf(c,desired);
    const idx=Math.max(0,c.viewsList.indexOf(match));
    openImage(selected+':shot:'+idx);
  };
  $('.bar').append(originalView);
  const preview=i=>`<img class="room-preview" src="${concepts[i].url}-large.webp" alt="${concepts[i].alt}">`;
  function expandRoom(on){
    immersive=on;
    document.documentElement.classList.toggle('room-expanded',on);
    const ctrl=$('[data-expand-room]');
    if(ctrl){
      ctrl.innerHTML=icon(on?'shrink':'expand');
      ctrl.setAttribute('aria-pressed',on);
      ctrl.title=on?'Exit expanded view':'Expand view';
      ctrl.setAttribute('aria-label',ctrl.title);
    }
    window.scrollTo(0,0);
  }
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&immersive){expandRoom(false);e.preventDefault()}
  });
  function walkthrough(){
    currentView=0;
    return `<div class="page-head">
      <h1>Layout <em>Walkthrough</em></h1>
      <a class="room-back" href="${previousRoute==="theme"?link(concepts[selected]):"#"+(previousRoute||"home")}" aria-label="Back">${icon('prev')}</a>
      <div class="room-choice">${swatches(concepts[selected])}${choice('walk-scheme',selected,'Walkthrough theme')}</div>
      <button data-expand-room aria-label="Expand view" title="Expand view" aria-pressed="false">${icon('expand')}</button>
      </div>
      <section class="room" aria-label="Interactive bedroom">
        <div id="stage" aria-busy="true">
          <div class="pending" role="status">${preview(selected)}<span>Opening the room</span></div>
        </div>
        <div class="walk-controls">
          <div class="points" role="group" aria-label="Room views">${views.map((v,i)=>`<button data-view="${i}" aria-pressed="${i===0}">${icon(['entry','bed','window','tv','sofa'][i])}<span>${v}</span></button>`).join('')}</div>
          <div class="tools" role="group" aria-label="Camera controls">
            <button data-step="-1" aria-label="Zoom out" title="Zoom out">${icon('minus')}</button>
            <button data-default-zoom aria-label="Return to normal zoom" title="Return to normal zoom">1×</button>
            <button data-step="1" aria-label="Zoom in" title="Zoom in">${icon('plus')}</button>
            <button data-reset aria-label="Reset current view" title="Reset current view">${icon('restart')}<span>Reset</span></button>
          </div>
        </div>
      </section>`;
  }
  function setMagnification(ratio){
    const label=$('[data-default-zoom]');
    if(!label)return;
    const value=(Math.round(ratio*10)/10)+'×';
    if(label.textContent!==value)label.textContent=value;
  }
  function roomUnavailable(){
    const stage=$('#stage');
    if(!stage)return;
    stage.setAttribute('aria-busy','false');
    stage.innerHTML=preview(selected);
    $('.walk-controls').hidden=true;
    const info=document.createElement('div');
    info.className='room-alternative';
    info.innerHTML=`<span>3D is unavailable on this device.</span><a class="subtle" href="#plan">Floor plan ${icon('next')}</a>`;
    stage.after(info);
  }
  async function enterRoom(){
    const stamp=++walkGeneration, controls=$('.walk-controls');
    controls.inert=true;
    const load=src=>new Promise((ok,fail)=>{const script=document.createElement('script');script.onload=ok;script.onerror=fail;script.src=src;document.head.append(script)});
    try {
      walkLoader ||= Promise.all([load('assets/vendor/engine.js'),load('assets/room.js')]).then(()=>load('walkthrough.js'));
      await walkLoader;
      await new Promise(done=>requestAnimationFrame(done));
      if(stamp!==walkGeneration)return;
      const stage=$('#stage');
      trip=window.bedroomTour(stage,selected,setMagnification);
      stage.setAttribute('aria-busy','false');
      controls.inert=false;
      const poster=$('.pending',stage);
      if(poster){
        poster.classList.add('loaded');
        setTimeout(()=>poster.remove(),370);
      }
    }catch(error){
      if(stamp!==walkGeneration)return;
      console.error(error);
      walkLoader=null;
      roomUnavailable();
    }
  }


  function refreshCompare(control){
    content.innerHTML=compare();
    $(control)?.focus({preventScroll:true});
  }
  let homeScroll=0;
  function render(){
    if(dialog.open)dialog.close();
    if(previousRoute==='home')homeScroll=window.scrollY;
    const [raw,slug]=location.hash.slice(1).split('/');
    const themeData=raw==='theme'&&concepts.find(c=>c.slug===slug);
    const page=themeData?'theme':(menu.some(([k])=>k===raw)?raw:'home');
    if(previousRoute==='walkthrough'){
      ++walkGeneration;
      if(immersive)expandRoom(false);
      trip?.dispose();trip=null;
    }
    if(page==='home'&&!previousRoute)homeScroll=0;
    if(page==='compare'&&previousRoute==='theme'&&pair[0]!==selected)pair=[selected,pair.find(i=>i!==selected)];
    const pageName=themeData?themeData.title:menu.find(([k])=>k===page)[2];
    document.title='Bed Room 02 – '+pageName+' | MEGAA Design Studio';
    for(const a of $('#main-nav').children) {
      if(a.hash==='#'+(themeData?'home':page))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
    }
    document.documentElement.classList.toggle('room-open',page==='walkthrough');
    content.className='wrap '+page;
    content.innerHTML=themeData?theme(themeData):({home:gallery,plan,compare,walkthrough})[page]();
    if(page==='walkthrough')enterRoom();
    if(previousRoute)content.focus({preventScroll:true});
    window.scrollTo(0,page==='home'&&previousRoute==='theme'?homeScroll:0);
    previousRoute=page;
  }
  const full=$('.screen-btn');
  const fullscreen=()=>document.fullscreenElement||document.webkitFullscreenElement;
  function syncFull(){
    full.innerHTML=icon(fullscreen()?'shrink':'expand');
    full.title=fullscreen()?'Exit full screen':'Enter full screen';
    full.setAttribute('aria-label',full.title);
  }
  full.hidden=!(document.fullscreenEnabled||document.webkitFullscreenEnabled);
  syncFull();
  full.onclick=async()=>{
    try{
      if(fullscreen())await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
      else await (document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen).call(document.documentElement);
    }catch{full.hidden=true}
  };
  for(const event of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(event,syncFull);
  function openImage(key){
    dialog.className=key==='plan'?'paper':'';
    if(key==='plan'){
      $('.zoom-stage').innerHTML='<img src="assets/plan.svg" alt="Bed Room 02 · Floor Plan">';
      $('.zoom-caption').textContent='Bed Room 02 · Floor Plan';
      dialog.showModal();
      return;
    }
    if(key.includes(':shot:')){
      const [ci,si]=key.split(':shot:').map(Number), c=concepts[ci], s=c.viewsList[si]||c.viewsList[0];
      const label=c.title+' · '+s.tag+' — '+s.label;
      $('.zoom-stage').innerHTML=`<img src="${s.url}.jpg" alt="${s.alt}">`;
      $('.zoom-caption').textContent=label;
      dialog.showModal();
      return;
    }
    const [i,j]=key.split('-').map(Number), c=concepts[i];
    const label=c.title+(j!=null?' · '+c.details[j][0]:'');
    const src=c.url+'.jpg';
    $('.zoom-stage').innerHTML=j!=null?detail(c,j):`<img src="${src}" alt="${label}">`;
    $('.zoom-caption').textContent=label;
    dialog.showModal();
  }
  $('.dismiss').innerHTML=icon('close');
  dialog.addEventListener('click',e=>{
    if(e.target.closest('.dismiss')||e.target===dialog||e.target.matches('.zoom-stage'))dialog.close();
    else if(e.target.matches('.zoom-stage > img')){
      const area=$('.zoom-stage'),b=e.target.getBoundingClientRect();
      const xx=(e.clientX-b.left)/b.width,yy=(e.clientY-b.top)/b.height;
      if(area.classList.toggle('closer')){
        area.scrollTo(xx*area.scrollWidth-area.clientWidth/2, yy*area.scrollHeight-area.clientHeight/2);
      }
    }
  });
  dialog.addEventListener('close',()=>{$('.zoom-stage').classList.remove('closer');$('.zoom-stage').replaceChildren()});
  content.addEventListener('input',e=>{
    if(e.target.id==='split-position'){
      splitPercent=+e.target.value;$('.split').style.setProperty('--cut',splitPercent+'%');
    }
  });
  content.addEventListener('change',e=>{
    if(e.target.id.startsWith('side')){
      const side=+e.target.id.at(-1),value=+e.target.value;
      if(value===pair[1-side])pair.reverse();else pair[side]=value;
      refreshCompare('#'+e.target.id);
    }else if(e.target.id==='walk-scheme'){
      selected=+e.target.value;
      const c=concepts[selected];
      e.target.previousElementSibling.textContent=c.title;
      $('.room-choice .swatches').outerHTML=swatches(c);
      if($('.room-back').hash.startsWith('#theme/'))$('.room-back').href=link(c);
      const poster=$('.room-preview');
      if(poster)poster.outerHTML=preview(selected);
      trip?.theme(selected);
    }
  });
  content.addEventListener('click',e=>{
    const el=e.target.closest('button,a');if(!el)return;
    const d=el.dataset;
    if(el.closest('.walk-controls')&&!trip)return;
    if('zoom'in d)openImage(d.zoom);
    else if('heroShot'in d){
      const k=+d.heroShot, c=concepts[selected], s=c.viewsList[k];
      if(!s)return;
      heroShots[selected]=k;
      const heroBtn=$('.hero .enlarge',content);
      if(heroBtn){
        heroBtn.dataset.zoom=selected+':shot:'+k;
        heroBtn.setAttribute('aria-label','Enlarge '+s.tag);
        const im=$('img',heroBtn);
        if(im){im.src=s.url+'.jpg';im.alt=s.alt;}
      }
      content.querySelectorAll('[data-hero-shot]').forEach(b=>{
        const on=+b.dataset.heroShot===k;
        b.setAttribute('aria-selected',on);
        b.setAttribute('aria-pressed',on);
      });
    }
    else if('cview'in d){compareView=d.cview;refreshCompare('[data-cview="'+d.cview+'"]')}
    else if('mode'in d){split=d.mode==='slide';refreshCompare('[data-mode="'+d.mode+'"]')}
    else if(el.id==='swap'){pair.reverse();refreshCompare('#swap')}
    else if('expandRoom'in d)expandRoom(!immersive);
    else if('defaultZoom'in d)trip?.zoom(0);
    else if('view'in d||'reset'in d){
      const index=currentView=Number(d.view??currentView);trip?.view(index);
      content.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.view===index));
    }else if('step'in d)trip?.zoom(+d.step);
  });
  history.scrollRestoration='manual';
  window.addEventListener('hashchange',render);
  render();
})();

