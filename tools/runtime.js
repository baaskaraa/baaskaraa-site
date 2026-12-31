/* baaskaraa.com site runtime · renders the approved prototype inside Squarespace · b with me
   Built by tools/build.js from the prototype (Main.dc.html) into site/bk-app.js. Do not edit it by hand.
   site/bk-site.js is a small hand-written loader: it forwards to the GitHub Pages copy of bk-app.js (live 1-2 min after a push, no CDN purge), falling back to jsDelivr.
   Loader on a Squarespace page (Code block):
     <div id="bk-app" data-page="home"></div><script src="https://cdn.jsdelivr.net/gh/baaskaraa/baaskaraa-site@main/site/bk-site.js"></script>
   data-page: home | now | the-artist | artworks | awaken | archive | engage | live
   data-home: address of the full home page (optional; default = HOME below) */
(function () {
  'use strict';
  if (window.__bkSite) return; window.__bkSite = true;
  /* favicon: the selected logo file (assets/favicon, made from baaskaraa_logo_gold_transparent.png) */
  (function () {
    try {
      var b = 'https://baaskaraa.github.io/baaskaraa-site/assets/favicon/', h = document.head;
      var old = h.querySelectorAll('link[rel~="icon"], link[rel="apple-touch-icon"]');
      for (var i = 0; i < old.length; i++) old[i].parentNode.removeChild(old[i]);
      [['icon', 'favicon-32.png', '32x32'], ['icon', 'icon-192.png', '192x192'], ['apple-touch-icon', 'apple-touch-icon.png', '180x180']].forEach(function (f) {
        var l = document.createElement('link'); l.rel = f[0]; l.type = 'image/png'; l.sizes = f[2]; l.href = b + f[1]; h.appendChild(l);
      });
    } catch (e) {}
  })();
  var morphdom = __MORPHDOM__;
  var TEMPLATE = __TEMPLATE__;
  var CSS = __CSS__;
  var ASSETS = __ASSETS__;
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbyEQN5bhRxmcPEQ4oCPnczFaZzBJytxSRpDr9AeO9VkT7XWK6szzHL40xdAgETRyyxabQ/exec';
  var FONTS = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@200;300;400;500;600;700&family=Noto+Sans+Tamil:wght@300;500&display=swap';
  /* Address of the full home page. '/preview' during the private preview; set to '/' at public go-live (one change here, no re-pasting in Squarespace). */
  var HOME = '/preview';
  var PAGES = {
    home: null,
    now: ['journal'], 'the-artist': ['artist'], artworks: ['works'],
    awaken: ['statement', 'agam', 'puram'], archive: ['archive'], engage: ['engage'], live: ['live']
  };
  var SECTION_PAGE = { top: 'home', journal: 'now', artist: 'the-artist', works: 'artworks', statement: 'awaken', agam: 'awaken', puram: 'awaken', archive: 'archive', engage: 'engage', live: 'live' };

  var me = document.currentScript;
  var BASE = (me && me.src ? me.src.replace(/site\/bk-(site|app)(\.min)?\.js.*$/, '') : 'https://cdn.jsdelivr.net/gh/baaskaraa/baaskaraa-site@main/') + 'assets/';
  var CDN_ASSETS = 'https://cdn.jsdelivr.net/gh/baaskaraa/baaskaraa-site@main/assets/';
  function asset(s) { s = String(s); if (s.indexOf(CDN_ASSETS) >= 0) s = s.split(CDN_ASSETS).join(BASE); return s.replace(/\/_blob\/([0-9a-f]{32})/g, function (m, id) { return BASE + id + (ASSETS[id] || '.jpg'); }); }

  var host, root, mountEl, page, homeUrl, sub = false;
  var BK = window.BK = {
    $: function (id) { return (root && root.getElementById(id)) || document.getElementById(id); },
    seen: function () {
      if (page !== 'home') return true;
      try { if (sessionStorage.getItem('bk-intro')) return true; sessionStorage.setItem('bk-intro', '1'); } catch (e) {}
      return false;
    },
    visible: function (el) { return !!(el && el.getClientRects().length); },
    join: function (e, done) {
      if (e && e.preventDefault) e.preventDefault();
      var f = e && e.target && e.target.closest ? e.target.closest('form') : null;
      var inp = f ? f.querySelector('input[type=email]') : BK.$('email');
      var em = inp ? String(inp.value || '').trim() : '';
      if (!em || (inp.checkValidity && !inp.checkValidity())) { if (inp && inp.reportValidity) inp.reportValidity(); return; }
      var d = new URLSearchParams();
      d.append('name', em.split('@')[0]); d.append('email', em); d.append('message', 'Studio Circle · website'); d.append('lang', 'en'); d.append('page', location.href);
      fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', body: d }).then(function () { done(); }, function () { done(); });
    },
    /* anonymous tracking: downloads and the optional "I'm a…" tap go to the guest book script (sheet "Downloads"); no names, no emails */
    track: function (kind, item) {
      try {
        var q = new URLSearchParams(location.search), vid = '';
        try { vid = localStorage.getItem('bk-vid') || ''; if (!vid) { vid = Math.random().toString(36).slice(2, 10); localStorage.setItem('bk-vid', vid); } } catch (e) {}
        var d = new URLSearchParams();
        d.append('event', kind); d.append('item', item || ''); d.append('page', location.pathname + location.hash);
        d.append('ref', document.referrer || ''); d.append('source', q.get('utm_source') || ''); d.append('campaign', q.get('utm_campaign') || '');
        d.append('tz', (Intl.DateTimeFormat().resolvedOptions().timeZone) || ''); d.append('lang', navigator.language || '');
        d.append('device', window.innerWidth < 760 ? 'phone' : 'computer'); d.append('visitor', vid);
        if (navigator.sendBeacon) navigator.sendBeacon(ENDPOINT, d); else fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', body: d });
      } catch (e) {}
    }
  };

  __NAVIGATION__
  __ARCHIVE__
  /* hooks the archive view and the prototype use */
  BK.rerender = function () { schedule(); };
  BK.onArchive = function (t) { if (comp && comp.state.archTab !== t) comp.setState({ archTab: t }); };
  BK.inv = function (title, year) { return ARCHIVE.invFor(title, year); };
  BK.archWorks = function () { return ARCHIVE.works(); };
  BK.openCards = function (cards, i) { ARCHIVE.openCards(cards, i); };

  /* ---------- tiny component base (what the prototype's logic expects) ---------- */
  var comp, queued = false;
  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (p, cb) {
    if (typeof p === 'function') p = p(this.state, this.props);
    if (p) for (var k in p) this.state[k] = p[k];
    schedule(); if (cb) setTimeout(cb, 0);
  };
  function schedule() { if (queued) return; queued = true; (window.requestAnimationFrame || setTimeout)(function () { queued = false; render(); }); }

  var Component = (function (DCLogic, BK) { __LOGIC__; return Component; })(DCLogic, BK);

  /* ---------- template ---------- */
  var tpl = document.createElement('template');
  var RE = /\{\{\s*([^}]+?)\s*\}\}/g;
  function lookup(path, scope) {
    path = path.trim();
    if (path === 'true') return true; if (path === 'false') return false;
    if (path === 'null') return null; if (/^-?\d+(\.\d+)?$/.test(path)) return +path;
    if (/^'.*'$|^".*"$/.test(path)) return path.slice(1, -1);
    var parts = path.split('.'), v = scope[parts[0]];
    for (var i = 1; i < parts.length && v != null; i++) v = v[parts[i]];
    return v;
  }
  function interp(s, scope) { return asset(s.replace(RE, function (m, p) { var v = lookup(p, scope); return v == null ? '' : String(v); })); }
  function single(s) { var m = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/.exec(s); return m ? m[1] : null; }

  var handlers = [];
  function build(node, scope, parent, svg) {
    var kids = node.childNodes;
    for (var i = 0; i < kids.length; i++) {
      var n = kids[i];
      if (n.nodeType === 3) { parent.appendChild(document.createTextNode(n.nodeValue.indexOf('{{') < 0 ? n.nodeValue : interp(n.nodeValue, scope))); continue; }
      if (n.nodeType !== 1) continue;
      var tag = n.localName;
      if (tag === 'sc-for') {
        var list = lookup(single(n.getAttribute('list')) || '', scope) || [], as = n.getAttribute('as') || 'item';
        for (var j = 0; j < list.length; j++) { var s2 = Object.create(scope); s2[as] = list[j]; s2.index = j; build(n, s2, parent, svg); }
        continue;
      }
      if (tag === 'sc-if') { if (lookup(single(n.getAttribute('value')) || 'false', scope)) build(n, scope, parent, svg); continue; }
      var isSvg = svg || tag === 'svg';
      var el = isSvg ? document.createElementNS('http://www.w3.org/2000/svg', tag) : document.createElement(tag);
      var ev = [];
      for (var a = 0; a < n.attributes.length; a++) {
        var at = n.attributes[a], name = at.name, val = at.value;
        if (name.indexOf('hint-') === 0) continue;
        var one = single(val);
        if (/^on[a-z]+$/.test(name) && one) { var fn = lookup(one, scope); if (typeof fn === 'function') { handlers.push(fn); ev.push(name.slice(2) + ':' + (handlers.length - 1)); } continue; }
        if (one) {
          var v = lookup(one, scope);
          if (!/^(aria-|data-)/.test(name) && (v === false || v == null)) continue;
          val = v === true ? (/^(aria-|data-)/.test(name) ? 'true' : '') : asset(String(v));
        } else if (val.indexOf('{{') >= 0) val = interp(val, scope);
        else if (val.indexOf('/_blob/') >= 0) val = asset(val);
        el.setAttribute(name, val);
      }
      if (ev.length) el.setAttribute('data-bk-ev', ev.join(' '));
      if (tag === 'video' && el.hasAttribute('muted')) el.muted = true;
      build(tag === 'template' ? n.content : n, scope, el, isSvg && tag !== 'foreignObject');
      parent.appendChild(el);
    }
  }

  function render() {
    if (!comp) return;
    var vals = comp.renderVals(), scope = Object.create(comp.state);
    for (var k in vals) scope[k] = vals[k];
    handlers = [];
    var next = document.createElement('div');
    build(tpl.content, scope, next, false);
    morphdom(mountEl, next, {
      childrenOnly: true,
      onBeforeElUpdated: function (from, to) {
        if (from.localName === 'canvas') return false;
        if (from.hasAttribute('data-bk-keep')) return false;   /* filled by its own code (archive view) */
        if ((from.localName === 'input' || from.localName === 'textarea' || from.localName === 'select') && !to.hasAttribute('value')) {
          for (var i = 0; i < to.attributes.length; i++) if (from.getAttribute(to.attributes[i].name) !== to.attributes[i].value) from.setAttribute(to.attributes[i].name, to.attributes[i].value);
          return false;
        }
        if (from.localName === 'video' && from.getAttribute('src') === to.getAttribute('src')) {
          for (var j = 0; j < to.attributes.length; j++) if (from.getAttribute(to.attributes[j].name) !== to.attributes[j].value) from.setAttribute(to.attributes[j].name, to.attributes[j].value);
          return false;
        }
        return true;
      }
    });
    if (root) ARCHIVE.mount(root);
    if (BK.nav) BK.nav.update();
    var hs = mountEl.querySelectorAll('[data-bk-ev]');
    for (var i = 0; i < hs.length; i++) {
      var spec = hs[i].getAttribute('data-bk-ev').split(' ');
      for (var x = 0; x < spec.length; x++) { var p = spec[x].split(':'); hs[i]['on' + p[0]] = handlers[+p[1]]; }
    }
  }

  /* ---------- baaskaraa navigation context (public journey only) ---------- */
  var NAV_KEYS = ['story','record','chapter','filter','limit','awCh','awFilter','awLimit','awOpen','open','nowMore','teachers','digiMore','litMore','archTab','egOpen'];
  function navComponentState() {
    var out = {}; NAV_KEYS.forEach(function(k){ if(comp && comp.state[k] !== undefined) out[k]=JSON.parse(JSON.stringify(comp.state[k])); }); return out;
  }
  function navRestore(s,done) {
    NAV_KEYS.forEach(function(k){ if(s.component && Object.prototype.hasOwnProperty.call(s.component,k)) comp.state[k]=s.component[k]; });
    // Restore underlying controls before the archived list / viewer and scroll.
    comp.state.menu=false; comp.state.navHidden=false;
    render();
    ARCHIVE.navRestore(s.archive,done);
  }
  function mountNavigation() {
    BK.nav=createBKNavigation({
      root:root,mount:mountEl,logo:BASE+'favicon/icon-192.png',
      publicPaths:['/','/preview','/now','/the-artist','/artworks','/awaken','/archive','/engage','/live','/statement'],
      getComponentState:navComponentState,getArchiveState:ARCHIVE.navSnapshot,archiveContext:ARCHIVE.navContext,
      restoreState:navRestore,language:function(){return (comp.state&&comp.state.lang)||document.documentElement.lang||'en';},
      isIntro:function(){return comp.state.intro==='on';},
      go:function(which){
        if(which==='home'){if(page==='home'){try{history.replaceState(history.state,'',location.pathname+location.search+'#top');}catch(e){}window.scrollTo({top:0,behavior:'smooth'});}else location.href=homeUrl;return;}
        if(which==='top'){window.scrollTo({top:0,behavior:'smooth'});return;}
        go('journal');
      }
    });
    return BK.nav.restorePending();
  }

  /* ---------- links: in-page anchors, home, sub-pages ---------- */
  function pageUrl(p) { return p === 'home' ? homeUrl : '/' + p; }
  function go(id) {
    var el = BK.$(id), r = null;
    /* addresses that need something opened first (a story chapter, an Artworks tab) */
    if ((!el || !BK.visible(el)) && comp && comp.reveal) r = comp.reveal(id);
    if (r) {
      var sec = BK.$(r.sec);
      if (sec && BK.visible(sec)) {
        setTimeout(function () { var t = BK.$(r.to); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); try { history.replaceState(null, '', '#' + id); } catch (e) {} }, 90);
        return true;
      }
      location.href = pageUrl(SECTION_PAGE[r.sec] || 'home') + '#' + id; return true;
    }
    if (!el) return false;
    if (BK.visible(el)) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); try { history.replaceState(null, '', '#' + id); } catch (e) {} return true; }
    var sec = el.closest('section'), p = SECTION_PAGE[sec ? sec.id : id] || 'home';
    location.href = pageUrl(p) + (sec && sec.id === id && PAGES[p] && PAGES[p][0] === id ? '' : '#' + id);
    return true;
  }
  function onClick(e) {
    var t0 = e.composedPath ? e.composedPath()[0] : e.target;
    var tr = t0 && t0.closest ? t0.closest('[data-bk-track],[data-bk-who]') : null;
    if (tr) {
      if (tr.hasAttribute('data-bk-who')) { BK.track('who', tr.getAttribute('data-bk-who')); var w = tr.parentNode; if (w) w.textContent = 'Thank you.'; return; }
      BK.track('download', tr.getAttribute('data-bk-track'));
    }
    var a = t0;
    a = a && a.closest ? a.closest('a[href]') : null;
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var h = a.getAttribute('href');
    if (h === '#top' || h === '#') {
      e.preventDefault();
      if (a.hasAttribute('data-bk-home') && page !== 'home') { location.href = homeUrl; return; }
      window.scrollTo({ top: 0, behavior: 'smooth' }); return;
    }
    if (h === '/' || h === homeUrl) { e.preventDefault(); if (page === 'home') window.scrollTo({ top: 0, behavior: 'smooth' }); else location.href = homeUrl; return; }
    if (h.charAt(0) === '#') {
      var id = decodeURIComponent(h.slice(1));
      /* archive addresses (#BK-…, #PR-…, #DOC-…, #chronology-YYYY, #catalogue …) open their record from anywhere */
      if (ARCHIVE.handles(id)) { e.preventDefault(); if (!ARCHIVE.route(id)) location.href = pageUrl('archive') + '#' + id; return; }
      if (go(id)) e.preventDefault();
    }
  }
  function arrive() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    if (ARCHIVE.handles(id)) { if (!ARCHIVE.route(id)) location.replace(pageUrl('archive') + '#' + id); return; }
    var el = BK.$(id);
    if (el && BK.visible(el)) el.scrollIntoView({ block: 'start' }); else go(id);
  }

  /* ---------- Squarespace page: take the whole page (not inside the editor) ---------- */
  var PAGE_CSS = 'html{scroll-behavior:smooth}html,body{background:#1A1A1D!important;margin:0}' +
    'body.bk-site>*:not(#bk-app):not(script):not(style):not(link){display:none!important}' +
    '#bk-app{display:block;position:relative;width:100%;min-height:100vh;background:#1A1A1D;color:#F5F5F0;font-family:Montserrat,system-ui,sans-serif}';

  function mount() {
    host = document.getElementById('bk-app');
    if (!host && me && me.parentNode) {   /* loader can be just the script tag, with data-page / data-home on it */
      host = document.createElement('div'); host.id = 'bk-app';
      ['data-page', 'data-home'].forEach(function (k) { if (me.hasAttribute(k)) host.setAttribute(k, me.getAttribute(k)); });
      me.parentNode.insertBefore(host, me);
    }
    if (!host) return;
    /* the page's own address decides which sections show (/now, /the-artist …); otherwise data-page; otherwise home */
    var slug = (location.pathname.replace(/\/+$/, '').split('/').pop() || '').toLowerCase();
    page = (slug in PAGES && slug !== 'home') ? slug : (host.getAttribute('data-page') || 'home'); if (!(page in PAGES)) page = 'home';
    homeUrl = host.getAttribute('data-home') || HOME;
    var inEditor = window.top !== window.self || /\/config(\/|$)/.test(location.pathname) || document.body.classList.contains('sqs-edit-mode');
    if (!document.querySelector('link[data-bk-fonts]')) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = FONTS; l.setAttribute('data-bk-fonts', ''); document.head.appendChild(l); }
    var st = document.createElement('style'); st.textContent = PAGE_CSS; document.head.appendChild(st);
    if (!inEditor) { document.body.classList.add('bk-site'); if (host.parentNode !== document.body) document.body.appendChild(host); }
    root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    var css = document.createElement('style');
    var hide = PAGES[page] ? 'section[id]:not(' + PAGES[page].map(function (s) { return '#' + s; }).join(',') + '){display:none!important}' : '';
    css.textContent = CSS + '\n' + hide + '\nsection[id],[id]{scroll-margin-top:124px}';
    root.appendChild(css);
    mountEl = document.createElement('div'); mountEl.className = 'bk-root'; root.appendChild(mountEl);
    tpl.innerHTML = TEMPLATE;
    root.addEventListener('click', onClick);
    comp = new Component({});
    render();
    if (comp.componentDidMount) comp.componentDidMount();
    var navRestored = mountNavigation();
    if (!navRestored && location.hash.length > 1) setTimeout(arrive, 400);
    window.addEventListener('hashchange', function () { if (!BK.nav || !BK.nav.isRestoring()) arrive(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
