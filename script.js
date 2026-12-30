document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
  const clock = document.getElementById('local-time');
  const updateTime = () => {
    if (clock) clock.textContent = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false
    }).format(new Date()) + ' IST';
  };
  updateTime();
  setInterval(updateTime, 30000);
  const progress = document.querySelector('.progress');
  function drawProgress() {
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? Math.min(100, Math.max(0, window.scrollY / max * 100)) : 0) + '%';
    }
  }
  window.addEventListener('scroll', drawProgress, {passive:true});
  window.addEventListener('resize', drawProgress);
  drawProgress();
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    function closeMenu() { toggle.setAttribute('aria-expanded','false'); nav.classList.remove('open'); toggle.querySelector('span').textContent='+'; }
    toggle.addEventListener('click', () => {
      if (toggle.getAttribute('aria-expanded') === 'true') return closeMenu();
      toggle.setAttribute('aria-expanded','true'); nav.classList.add('open'); toggle.querySelector('span').textContent='−';
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click',closeMenu));
    document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeMenu(); });
  }
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  if (!reduced && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if(entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
    }, {threshold:0.05, rootMargin:'0px 0px 20px 0px'});
    reveals.forEach(el=>observer.observe(el));
  } else reveals.forEach(el => el.classList.add('visible'));
  const filters = Array.from(document.querySelectorAll('[data-filter]'));
  const projects = Array.from(document.querySelectorAll('[data-category]'));
  filters.forEach(btn => btn.addEventListener('click', () => {
    filters.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    projects.forEach(card=>{card.hidden = btn.dataset.filter !== 'All' && card.dataset.category !== btn.dataset.filter;});
  }));
  const quotes = Array.from(document.querySelectorAll('[data-quote]'));
  quotes.forEach(btn => btn.addEventListener('click', () => {
    quotes.forEach(b=>b.setAttribute('aria-pressed', String(b===btn)));
    document.getElementById('quote').textContent = '“' + btn.dataset.quote + '”';
    document.getElementById('quote-credit').textContent = btn.textContent;
  }));
  const racks=Array.from(document.querySelectorAll('[data-rack-title]'));
  racks.forEach(btn=>btn.addEventListener('click',()=>{
    racks.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
    document.getElementById('rack-name').textContent=btn.dataset.rackTitle;
    document.getElementById('rack-sub').textContent=btn.dataset.rackSub;
    document.getElementById('rack-detail').textContent=btn.dataset.rackDetail; const technology=document.getElementById('rack-tech'); if(technology) technology.textContent=btn.dataset.rackTech || '';
  }));
  const form=document.getElementById('contact-form');
  if(form) form.addEventListener('submit',e=>{
    e.preventDefault();
    const data=new FormData(form);
    const subject=encodeURIComponent(String(data.get('subject')));
    const body=encodeURIComponent('Hi Harmanpreet,\n\n'+String(data.get('message'))+'\n\n'+String(data.get('name')));
    window.location.href='mailto:harmanpreet@addoners.net?subject='+subject+'&body='+body;
  });
});
/* Native, lightweight motion: no dependencies and respects reduced motion. */
document.addEventListener('DOMContentLoaded', () => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (mq.matches) return;
  document.documentElement.classList.add('motion-ready');
  const page = document.createElement('div');
  page.className = 'page-curtain';
  page.setAttribute('aria-hidden','true');
  page.innerHTML = '<div class="curtain-mark"><span>&gt;_</span><b>Harmanpreet <em>Singh</em></b><i></i></div>';
  document.body.prepend(page);
  requestAnimationFrame(() => requestAnimationFrame(() => page.classList.add('curtain-out')));
  let leaving = false;
  const reset = () => { leaving=false; page.classList.remove('curtain-in'); page.classList.add('curtain-out'); };
  window.addEventListener('pageshow', e => { if(e.persisted) reset(); });
  document.addEventListener('click', e => {
    const a=e.target.closest('a[href]');
    if(!a || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.target || a.hasAttribute('download') || mq.matches) return;
    const url=new URL(a.href,location.href);
    if(url.origin!==location.origin || url.protocol!==location.protocol || (url.pathname===location.pathname && url.search===location.search)) return;
    if(url.hash || leaving) return;
    e.preventDefault(); leaving=true;
    page.classList.remove('curtain-out'); page.classList.add('curtain-in');
    window.setTimeout(()=>{location.assign(url.href)},260);
  });
  // Preserve the text and semantics while animating each heading word.
  const headings=[...document.querySelectorAll('main h1, main h2')];
  headings.forEach(h=>{ h.setAttribute('aria-label',h.innerText.replace(/\s+/g,' ').trim());
    const walker=document.createTreeWalker(h,NodeFilter.SHOW_TEXT);
    const nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
    let n=0;
    nodes.forEach(node=>{
      const frag=document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(part=>{
        if(!part) return;
        if(/^\s+$/.test(part)){frag.append(document.createTextNode(part));return;}
        const outer=document.createElement('span');
        outer.className='motion-word'; outer.style.setProperty('--word-delay',Math.min(n++*48,320)+'ms');
        const inner=document.createElement('span'); inner.textContent=part; outer.append(inner);frag.append(outer);
      });node.replaceWith(frag);
    });
    h.classList.add('motion-heading');
  });
  const fans=[...document.querySelectorAll('[data-fan]')];
  const counters=[...document.querySelectorAll('[data-count]')];
  function countUp(el){
    const to=Number(el.dataset.count);const decimals=Number(el.dataset.decimals||0);
    const start=performance.now(); const duration=850;
    function frame(now){const t=Math.min(1,(now-start)/duration); const eased=1-Math.pow(1-t,3);el.textContent=(to*eased).toFixed(decimals);if(t<1)requestAnimationFrame(frame);}
    requestAnimationFrame(frame);
  }
  if('IntersectionObserver' in window){
    const watcher=new IntersectionObserver(entries=>{
      for(const entry of entries){if(!entry.isIntersecting)continue;
        const el=entry.target;watcher.unobserve(el);
        if(el.matches('[data-count]')) countUp(el);
        else if(el.matches('[data-fan]')) el.classList.add('fan-open');
        else el.classList.add('motion-in');
      }
    },{threshold:.12,rootMargin:'0px 0px 20px 0px'});
    [...headings,...fans,...counters].forEach(el=>watcher.observe(el));
  }else{headings.forEach(h=>h.classList.add('motion-in'));fans.forEach(f=>f.classList.add('fan-open'));}
  // Only fine pointers receive cursor tracking; touch and keyboard remain stable.
  if(window.matchMedia('(hover: hover) and (pointer: fine)').matches){
    const tip=document.createElement('span'); tip.className='cursor-tip'; tip.setAttribute('aria-hidden','true'); document.body.append(tip);
    let activeCard=null,rect=null,frameId=0,px=0,py=0;
    const update=()=>{
      frameId=0;tip.style.transform='translate3d('+(px+14)+'px,'+(py+14)+'px,0)';
      if(activeCard&&rect){
        const nx=Math.min(1,Math.max(-1,(px-rect.left-rect.width/2)/(rect.width/2)));
        const ny=Math.min(1,Math.max(-1,(py-rect.top-rect.height/2)/(rect.height/2)));
        activeCard.style.setProperty('--tilt-x',(-ny*4).toFixed(2)+'deg');
        activeCard.style.setProperty('--tilt-y',(nx*5).toFixed(2)+'deg');
        activeCard.style.setProperty('--shift-x',(nx*8).toFixed(1)+'px');
        activeCard.style.setProperty('--shift-y',(ny*7).toFixed(1)+'px');
      }
    };
    document.addEventListener('pointermove',e=>{
      if(e.pointerType==='touch')return;px=e.clientX;py=e.clientY;
      const target=e.target.closest('[data-cursor], .project, .nav-links a, .brand, .nav-cta, .button, .rack-unit');
      const label=target&&(target.dataset.cursor|| (target.matches('.project')?'Explore project':target.matches('.brand')?'Home':target.matches('.rack-unit')?'Inspect service':target.textContent.trim().slice(0,26)));
      tip.textContent=label||'';tip.classList.toggle('tip-on',Boolean(label));
      if(!frameId)frameId=requestAnimationFrame(update);
    },{passive:true});
    document.querySelectorAll('.project').forEach(card=>{
      card.addEventListener('pointerenter',e=>{
        if(e.pointerType==='touch')return;
        activeCard=card;rect=card.getBoundingClientRect();card.classList.add('is-tracking');
      });
      card.addEventListener('pointerleave',()=>{
        card.classList.remove('is-tracking');
        ['--tilt-x','--tilt-y','--shift-x','--shift-y'].forEach(p=>card.style.removeProperty(p));
        if(activeCard===card){activeCard=null;rect=null;}
      });
    });
    document.addEventListener('pointerout',e=>{if(!e.relatedTarget)tip.classList.remove('tip-on')});
    window.addEventListener('blur',()=>tip.classList.remove('tip-on'));
  }
});
