/* baaskaraa — navigation companion. In-memory + session-only journey, no tracking. */
function createBKJourney(storage, key, now) {
  key=key||'bk-public-journey-v1';now=now||Date.now;
  var entries=[],pending=null,intent=0,ttl=8*60*60*1000,max=40;
  try { var old=JSON.parse(storage.getItem(key)||'null'); if(old&&now()-old.at<ttl){entries=(Array.isArray(old.entries)?old.entries:[]).slice(-max);pending=old.pending||null;intent=old.intent||0;} } catch(e){}
  function save(){try{storage.setItem(key,JSON.stringify({at:now(),entries:entries,pending:pending,intent:intent}));}catch(e){}}
  function sig(s){return JSON.stringify([s.url,s.x,s.y,s.component,s.archive,s.anchor]);}
  return {
    record:function(s,viewerIntent){if(!s||!s.url)return false; if(!entries.length||sig(entries[entries.length-1])!==sig(s)){entries.push(s);entries=entries.slice(-max);} intent=viewerIntent===false?0:now()+12000;save();return true;},
    canBack:function(){return entries.length>0;},
    peek:function(){return entries[entries.length-1]||null;},
    pop:function(){var s=entries.pop()||null;intent=0;save();return s;},
    consumeIntent:function(){var valid=intent>=now()&&intent>0;intent=0;save();return valid;},
    setPending:function(s){pending=s;save();},
    takePending:function(path){if(!pending)return null;var s=pending;pending=null;save();return s.path===path?s:null;},
    size:function(){return entries.length;}
  };
}

function createBKNavigation(o) {
  var root=o.root,mount=o.mount,doc=document,win=window,storage;
  try{storage=sessionStorage;}catch(e){storage={getItem:function(){return null;},setItem:function(){}};}
  var journey=createBKJourney(storage),busy=false,opened=false,frame=0;
  var path=location.pathname,language=o.language||function(){return document.documentElement.lang||'en';};
  var labels={top:'Home',journal:'Now',artist:'The Artist',works:'Artworks',statement:'Awaken',agam:'Awaken · Agam',puram:'Awaken · Puram',archive:'Archive',engage:'Engage',live:'Live'};
  var ta={Home:'முகப்பு',Now:'இப்போது','The Artist':'கலைஞர்',Artworks:'படைப்புகள்',Statement:'கலைஞரின் அறிக்கை',Awaken:'விழிப்பு',Archive:'ஆவணகம்',Engage:'பங்கேற்க',Live:'நேரலை',Chronology:'காலவரிசை',Catalogue:'பட்டியல்',Projects:'திட்டங்கள்','Documents & Media':'ஆவணங்கள்','Back':'பின்செல்','Navigation':'வழிசெலுத்தல்','Back to where I left':'முந்தைய இடத்திற்குத் திரும்பு','Back to top':'மேலே செல்ல','Close':'மூடு','Your location':'தற்போதைய இடம்','No previous location':'முந்தைய இடம் இல்லை','Returned':'திரும்பிவிட்டீர்கள்'};
  function t(s){return /^ta/i.test(language())?(ta[s]||s):s;}
  function el(tag,cls,txt){var n=doc.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n;}
  function btn(cls,icon,label){var b=el('button',cls);b.type='button';if(icon){var i=el('span','bkn-icon',icon);i.setAttribute('aria-hidden','true');b.appendChild(i);}var text=el('span','bkn-text',label);b.appendChild(text);return b;}
  function setLabel(b,label){var x=b.querySelector('.bkn-text');if(x)x.textContent=label;}
  function publicURL(url){try{var u=new URL(url,location.href);return u.origin===location.origin&&!(u.pathname.split('/').some(function(p){return /^(next|config|account|login|checkout|cart)$/i.test(p);}))&&(o.publicPaths||['/','/preview','/now','/the-artist','/artworks','/awaken','/archive','/engage','/live','/statement']).indexOf(u.pathname.replace(/\/$/,'')||'/')>=0&&!/^#(?:next|private|proposal)/i.test(u.hash);}catch(e){return false;}}
  function currentSection(){
    var sections=Array.from(mount.querySelectorAll('section[id]')).filter(function(n){return labels[n.id]||n.id==='artist-statement';}).filter(function(n){return n.getClientRects().length;});
    var cutoff=145,selected=sections[0];
    sections.forEach(function(n){if(n.getBoundingClientRect().top<=cutoff)selected=n;});
    return selected||null;
  }
  function crumb(){var section=currentSection(),id=section?section.id:'top',a=o.archiveContext?o.archiveContext():null;
    var label=(o.sectionLabel&&o.sectionLabel(id))||labels[id]||(id==='artist-statement'?'Statement':'Home');
    if(a&&a.viewer){return id==='archive'?['Archive',a.tab,a.project,a.title].filter(Boolean):[label,a.title].filter(Boolean);}
    if(id==='archive'&&a)return ['Archive',a.tab,a.project].filter(Boolean);
    return [label];
  }
  function focusToken(n){if(!n||!n.getAttribute||!mount.contains(n))return null;
    return {id:n.id||'',av:n.getAttribute('data-av')||'',href:n.getAttribute('href')||'',aria:n.getAttribute('aria-label')||'',text:(n.textContent||'').trim().slice(0,100)};
  }
  function findFocus(f){if(!f)return null;
    if(f.id){var id=root.getElementById(f.id);if(id)return id;}
    var candidates=Array.from(mount.querySelectorAll('a,button,input,select,[tabindex]'));
    return candidates.find(function(n){return f.av&&n.getAttribute('data-av')===f.av&&(!f.text||(n.textContent||'').trim().slice(0,100)===f.text);})
      ||candidates.find(function(n){return f.href&&n.getAttribute('href')===f.href&&(n.textContent||'').trim().slice(0,100)===f.text;})
      ||candidates.find(function(n){return f.aria&&n.getAttribute('aria-label')===f.aria;})||null;
  }
  function captureAnchor(){
    var nodes=Array.from(mount.querySelectorAll('[data-y],section[id],article[id],h3[id],h4[id]')).filter(function(n){return n.getClientRects().length;});
    var eligible=nodes.filter(function(n){return n.getBoundingClientRect().top<=160&&n.getBoundingClientRect().bottom>0;});
    var n=eligible[eligible.length-1]||currentSection();if(!n)return null;
    return {id:n.id||'',year:n.getAttribute('data-y')||'',offset:n.getBoundingClientRect().top};
  }
  function capture(target){
    if(!publicURL(location.href))return null;
    return {url:location.pathname+location.search+location.hash,path:location.pathname,x:win.scrollX||0,y:win.scrollY||0,width:win.innerWidth,anchor:captureAnchor(),component:o.getComponentState?o.getComponentState():{},archive:o.getArchiveState?o.getArchiveState():null,crumb:crumb(),focus:focusToken(target||root.activeElement),ts:Date.now()};
  }
  var style=el('style');style.textContent=[
    '.bkn-wrap{position:fixed;right:clamp(12px,2vw,28px);bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:1800;font-family:Montserrat,system-ui,sans-serif;color:#f5f5f0;max-width:calc(100vw - 24px);display:flex;flex-direction:column;align-items:flex-end;gap:6px;pointer-events:none}',
    '.bkn-wrap[hidden]{display:none!important}.bkn-wrap *{box-sizing:border-box}.bkn-dock,.bkn-panel,.bkn-crumb{pointer-events:auto}',
    '.bkn-dock{display:flex;align-items:center;gap:4px;padding:4px;border:1px solid #a38a4470;border-radius:30px;background:#171719f5;box-shadow:0 6px 24px #0003}',
    '.bkn-wrap button{font:inherit;cursor:pointer;border:0;background:transparent;color:#f5f5f0;display:flex;align-items:center;justify-content:center;gap:7px;min-height:44px;line-height:1.15;padding:8px 13px;font-size:12px;font-weight:500;border-radius:22px}',
    '.bkn-wrap button:focus-visible{outline:2px solid #f0ce6c;outline-offset:2px}.bkn-wrap button:hover{background:#ffffff12}.bkn-wrap button:disabled{opacity:.42;cursor:default}',
    '.bkn-icon{color:#d4af37;font-size:20px;line-height:1;font-family:system-ui,sans-serif}.bkn-logo{width:44px;height:44px!important;padding:0!important;border:1px solid #d4af3780!important}.bkn-logo img{display:block;width:42px;height:42px;object-fit:contain}.bkn-logo .bkn-text{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}',
    '.bkn-now{display:none!important}.bkn-crumb{max-width:min(420px,calc(100vw - 24px));font-size:11px;font-weight:500;line-height:1.4;padding:7px 12px;border:1px solid #d4af3740;border-radius:5px;background:#171719ed;color:#ddd;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.bkn-crumb[hidden]{display:none}.bkn-panel[hidden]{display:none!important}.bkn-panel{width:min(292px,calc(100vw - 24px));padding:15px;background:#19191b;color:#f5f5f0;border:1px solid #d4af3759;box-shadow:0 10px 35px #0005;border-radius:13px}',
    '.bkn-panel-title{font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#d4af37;margin:0 0 7px}.bkn-location{font-size:13px;line-height:1.5;overflow-wrap:anywhere;padding-bottom:12px;border-bottom:1px solid #ffffff19;margin-bottom:7px}.bkn-panel button{width:100%;justify-content:flex-start;border-radius:7px;padding:10px 8px;min-height:44px;font-size:13px;text-align:left}.bkn-panel .bkn-return{color:#f1d481}.bkn-panel .bkn-return .bkn-text{overflow-wrap:anywhere}.bkn-close-panel{position:absolute;top:9px;right:9px;width:44px;min-height:44px;background:transparent;border:0}',
    '.bkn-status{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}',
    '@media(max-width:760px){.bkn-wrap{right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));gap:5px}.bkn-now{display:flex!important}.bkn-dock{gap:2px}.bkn-wrap button{padding:8px 10px;font-size:12px;min-width:44px}.bkn-panel{width:min(312px,calc(100vw - 24px));max-height:calc(100dvh - 105px - env(safe-area-inset-bottom,0px));overflow:auto;padding:15px}.bkn-crumb{max-width:calc(100vw - 28px);font-size:10px}}',
    '@media(prefers-reduced-motion:reduce){.bkn-wrap *{animation:none!important;transition:none!important}}'
  ].join('\n');(root.nodeType===9?root.head:root).appendChild(style);
  var box=el('div','bkn-wrap'),status=el('div','bkn-status');status.setAttribute('role','status');status.setAttribute('aria-live','polite');box.appendChild(status);
  var panel=el('nav','bkn-panel');panel.id='bkn-panel';panel.hidden=true;panel.setAttribute('aria-label','Navigation');
  var panelTitle=el('p','bkn-panel-title','Your location'),locationLabel=el('p','bkn-location');panel.append(panelTitle,locationLabel);
  var panelBack=btn('bkn-return','←','Back to where I left'),home=btn('','⌂','Home'),now=btn('','◉','Now'),top=btn('','↑','Back to top');
  panel.append(panelBack,home,now,top);box.appendChild(panel);
  var crumbNode=el('div','bkn-crumb');crumbNode.setAttribute('aria-label','Current location');box.appendChild(crumbNode);
  var dock=el('div','bkn-dock'),back=btn('bkn-back','←','Back'),quickNow=btn('bkn-now','◉','Now'),logo=btn('bkn-logo',null,'Navigation');logo.setAttribute('aria-label','Navigation');logo.setAttribute('aria-expanded','false');logo.setAttribute('aria-controls','bkn-panel');var im=el('img','');im.alt='';im.src=o.logo;logo.appendChild(im);dock.append(back,quickNow,logo);box.appendChild(dock);(root.nodeType===9?root.body:root).appendChild(box);
  function menu(yes,focus){opened=yes;panel.hidden=!yes;logo.setAttribute('aria-expanded',String(yes));if(focus){if(yes)(journey.canBack()?panelBack:home).focus();else logo.focus();}update();}
  function update(){
    var c=crumb(),prev=journey.peek(),text=c.map(t).join(' › '),active=root.activeElement;
    var modal=Array.from(root.querySelectorAll('[aria-modal="true"],dialog[open]')).some(function(n){return n.getClientRects().length;});
    var keyboard=win.innerWidth<=760&&active&&/^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName)&&!(active.type==='button'||active.type==='checkbox');
    var privatePage=!publicURL(location.href),intro=o.isIntro&&o.isIntro();box.hidden=!!(modal||keyboard||privatePage||intro);
    if(box.hidden&&opened)menu(false,false);
    panelTitle.textContent=t('Your location');locationLabel.textContent=text;crumbNode.textContent=text;
    crumbNode.hidden=opened||c[0]!=='Archive';
    back.disabled=panelBack.disabled=busy||!journey.canBack();back.title=journey.canBack()?t('Back to where I left'):t('No previous location');
    setLabel(back,t('Back'));setLabel(quickNow,t('Now'));setLabel(home,t('Home'));setLabel(now,t('Now'));setLabel(top,t('Back to top'));
    setLabel(panelBack,t('Back to where I left')+(prev&&prev.crumb&&prev.crumb.length?' · '+prev.crumb.map(t).join(' › '):''));
    logo.setAttribute('aria-label',t('Navigation'));panel.setAttribute('aria-label',t('Navigation'));
  }
  function schedule(){if(frame)return;frame=win.requestAnimationFrame(function(){frame=0;update();});}
  function record(target,viewerIntent){if(busy)return false;return journey.record(capture(target),!!viewerIntent);}
  function scrollRestore(s){
    var old=doc.documentElement.style.scrollBehavior;doc.documentElement.style.scrollBehavior='auto';
    var y=s.y;
    if(s.anchor&&Math.abs(win.innerWidth-s.width)>30){var a=s.anchor.id?root.getElementById(s.anchor.id):Array.from(mount.querySelectorAll('[data-y]')).find(function(n){return n.getAttribute('data-y')===s.anchor.year;});if(a&&a.getClientRects().length)y=win.scrollY+a.getBoundingClientRect().top-s.anchor.offset;}
    win.scrollTo(s.x||0,Math.max(0,y||0));doc.documentElement.style.scrollBehavior=old;
    var f=findFocus(s.focus);if(f&&f.getClientRects().length)try{f.focus({preventScroll:true});}catch(e){}
  }
  function restore(s){
    busy=true;menu(false,false);
    if(s.path!==location.pathname){
      journey.setPending(s);
      location.assign(s.url);
      return;
    }
    function finish(){
      try{history.replaceState(history.state,'',s.url);}catch(e){}
      // Let redraw complete before measuring the origin. Never jump a second time after user input.
      win.requestAnimationFrame(function(){win.requestAnimationFrame(function(){scrollRestore(s);busy=false;status.textContent=t('Returned');update();});});
    }
    try{o.restoreState(s,finish);}catch(e){finish();}
  }
  function goBack(){if(busy||!journey.canBack())return false;var s=journey.pop();if(!publicURL(s.url)){update();return false;}restore(s);return true;}
  function goPlace(which){if(busy)return;record(root.activeElement,false);menu(false,false);o.go(which);update();}
  back.addEventListener('click',goBack);panelBack.addEventListener('click',goBack);
  quickNow.addEventListener('click',function(){goPlace('now');});now.addEventListener('click',function(){goPlace('now');});home.addEventListener('click',function(){goPlace('home');});top.addEventListener('click',function(){goPlace('top');});
  logo.addEventListener('click',function(){menu(!opened,true);});
  root.addEventListener('keydown',function(e){if(opened&&e.key==='Escape'){e.preventDefault();e.stopPropagation();menu(false,true);}});
  root.addEventListener('click',function(e){
    var hit=e.composedPath?e.composedPath()[0]:e.target;if(!hit||!hit.closest)return;
    if(box.contains(hit))return;
    if(opened)menu(false,false);
    if(busy||e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||e.button!==0)return;
    var a=hit.closest('a[href]'),b=hit.closest('[data-av],button.work');
    if(a){
      var h=a.getAttribute('href')||'',target=a.getAttribute('target');
      if(!h||a.hasAttribute('download')||(target&&target!=='_self')||!publicURL(a.href))return;
      if(h.charAt(0)==='#'||new URL(a.href).pathname!==location.pathname)record(a,/^#(?:BK-|DOC-|PR-\d{4}-\d{2}-\d{3}$)/.test(new URL(a.href).hash));
    }else if(b){
      var av=b.getAttribute('data-av')||'';
      if(/^(tab|proj|work|doc|item):/.test(av)||b.matches('button.work'))record(b,/^(work|doc|item):/.test(av)||b.matches('button.work'));
    }
  },true);
  win.addEventListener('scroll',schedule,{passive:true});win.addEventListener('resize',schedule,{passive:true});root.addEventListener('focusin',schedule);root.addEventListener('focusout',schedule);
  update();
  return {record:record,update:update,back:goBack,canBack:journey.canBack,consumeIntent:journey.consumeIntent,isRestoring:function(){return busy;},
    restorePending:function(){var s=journey.takePending(location.pathname);if(s&&publicURL(s.url)){restore(s);return true;}return false;}};
}
if(typeof module!=='undefined'&&module.exports)module.exports={createBKJourney:createBKJourney,createBKNavigation:createBKNavigation};
