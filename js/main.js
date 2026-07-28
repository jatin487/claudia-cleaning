/* JS is running — enable reveal animations */
document.body.classList.add('has-js');

/* ---------------- DATA ---------------- */
const SERVICES = [
  {icon:'home', title:'Residential Cleaning', cat:'residential', desc:'Regular cleaning tailored to your home, room by room.', benefits:['Kitchens & baths','Dusting & vacuuming','Trusted staff']},
  {icon:'building', title:'Apartment Cleaning', cat:'residential', desc:'Efficient, thorough cleaning suited to apartment living.', benefits:['Condo-friendly','Flexible timing','Detail-checked']},
  {icon:'house', title:'House Cleaning', cat:'residential', desc:'Whole-home cleaning covering every living space.', benefits:['Full property','All rooms','Consistent standard']},
  {icon:'box-in', title:'Move-In Cleaning', cat:'residential', desc:'A spotless start before you unpack a single box.', benefits:['Cabinets & closets','Floors & fixtures','Move-ready']},
  {icon:'box-out', title:'Move-Out Cleaning', cat:'residential', desc:'Leave your old space in pristine, deposit-ready condition.', benefits:['Landlord-ready','Deep detail pass','Flexible booking']},
  {icon:'sparkle', title:'Deep Cleaning', cat:'residential', desc:'An intensive, top-to-bottom reset for your entire space.', benefits:['Baseboards & edges','Behind appliances','One-time or seasonal']},
  {icon:'hammer', title:'Post-Renovation Cleaning', cat:'residential', desc:'Dust and debris removal after construction or renovation work.', benefits:['Fine dust removal','Surface protection','Final touch-up']},
  {icon:'briefcase', title:'Commercial Cleaning', cat:'commercial', desc:'Professional cleaning for offices and commercial spaces.', benefits:['After-hours service','Custom checklist','Insured team']},
  {icon:'repeat', title:'Recurring Cleaning', cat:'recurring', desc:'Weekly, biweekly, or monthly visits on a schedule you set.', benefits:['Priority booking','Consistent cleaner','Flexible frequency']},
  {icon:'office', title:'Office Cleaning', cat:'commercial', desc:'Keep shared workspaces fresh, sanitized, and presentable.', benefits:['Desks & common areas','Washrooms','Trash & recycling']},
];

const ICONS = {
  home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
  building:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 21v-4h6v4M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1"/>',
  house:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 21v-6h6v6"/>',
  'box-in':'<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/>',
  'box-out':'<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 3v10"/>',
  sparkle:'<path d="M12 2l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z"/>',
  hammer:'<path d="M15 12l-8.5 8.5a1.5 1.5 0 01-2-2L13 10"/><path d="M13 10l6-6 3 3-6 6"/><path d="M16 3l5 5"/>',
  briefcase:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/>',
  repeat:'<path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 014-4h14"/><path d="M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 01-4 4H3"/>',
  office:'<path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 9h1M14 9h1M9 13h1M14 13h1M9 17h1M14 17h1"/>',
};

function svgIcon(name, color){
  return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]||ICONS.home}</svg>`;
}

/* Home preview: first 6 */
const homeGrid = document.getElementById('homeServiceGrid');
SERVICES.slice(0,6).forEach(s=>{
  homeGrid.insertAdjacentHTML('beforeend', `
    <div class="service-card">
      <div class="glow"></div>
      <div class="service-icon">${svgIcon(s.icon,'#fff')}</div>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
      <a href="#" class="service-link" data-nav="services">Learn More <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#158049" stroke-width="2.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
    </div>`);
});
initReveal();

/* Full services page */
const fullGrid = document.getElementById('fullServiceGrid');
function renderFullServices(filter){
  fullGrid.innerHTML = '';
  SERVICES.filter(s=> filter==='all' || s.cat===filter).forEach(s=>{
    fullGrid.insertAdjacentHTML('beforeend', `
      <div class="full-service">
        <div class="service-icon">${svgIcon(s.icon,'#fff')}</div>
        <div>
          <h3>${s.title}</h3>
          <p>${s.desc}</p>
          <div class="benefits">${s.benefits.map(b=>`<span class="benefit-pill">${b}</span>`).join('')}</div>
          <a href="#" class="btn btn-outline btn-sm" data-nav="visit">Book Now</a>
        </div>
      </div>`);
  });
}
renderFullServices('all');
initReveal();
document.querySelectorAll('.service-tab').forEach(tab=>{
  tab.addEventListener('click', ()=>{
    document.querySelectorAll('.service-tab').forEach(t=>t.classList.remove('active'));
    tab.classList.add('active');
    renderFullServices(tab.dataset.filter);
  });
});

/* FAQ */
const FAQS = [
  {q:'How do I book a cleaning?', a:'Fill out the quote form on the Visit Us page or call us directly, and we\\'ll confirm a time that works for you.'},
  {q:'Do I need to provide cleaning supplies?', a:'No &mdash; our team brings professional-grade supplies and equipment to every visit.'},
  {q:'What areas do you serve?', a:'We serve homes and businesses across Toronto and the surrounding area.'},
  {q:'Can I set up a recurring schedule?', a:'Yes, we offer weekly, biweekly, and monthly recurring cleaning plans.'},
];
const faqList = document.getElementById('faqList');
FAQS.forEach((f,i)=>{
  faqList.insertAdjacentHTML('beforeend', `
    <div class="faq-item">
      <button class="faq-q">${f.q}<span class="plus"></span></button>
      <div class="faq-a"><p>${f.a}</p></div>
    </div>`);
});
initReveal();
document.querySelectorAll('.faq-item').forEach(item=>{
  const q = item.querySelector('.faq-q');
  const a = item.querySelector('.faq-a');
  q.addEventListener('click', ()=>{
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i=>{i.classList.remove('open'); i.querySelector('.faq-a').style.maxHeight=null;});
    if(!isOpen){ item.classList.add('open'); a.style.maxHeight = a.scrollHeight+'px'; }
  });
});

/* Business hours */
const HOURS = [
  {d:'Monday', h:'8:00 AM – 6:00 PM'},
  {d:'Tuesday', h:'8:00 AM – 6:00 PM'},
  {d:'Wednesday', h:'8:00 AM – 6:00 PM'},
  {d:'Thursday', h:'8:00 AM – 6:00 PM'},
  {d:'Friday', h:'8:00 AM – 6:00 PM'},
  {d:'Saturday', h:'9:00 AM – 4:00 PM'},
  {d:'Sunday', h:'Closed'},
];
const todayIdx = (new Date().getDay()+6)%7; // Monday=0
const hoursTable = document.getElementById('hoursTable');
HOURS.forEach((h,i)=>{
  hoursTable.insertAdjacentHTML('beforeend', `<tr class="${i===todayIdx?'today':''}"><td>${h.d}${i===todayIdx?' (Today)':''}</td><td>${h.h}</td></tr>`);
});

/* ---------------- NAV / PAGE ROUTING ---------------- */
const pages = {home:'page-home', services:'page-services', about:'page-about', visit:'page-visit'};
function showPage(key){
  Object.values(pages).forEach(id=>document.getElementById(id).classList.remove('active'));
  document.getElementById(pages[key]).classList.add('active');
  document.querySelectorAll('nav.links a').forEach(a=>a.classList.toggle('active', a.dataset.nav===key));
  window.scrollTo({top:0, behavior:'instant' in window ? 'instant':'auto'});
  document.getElementById('navLinks').classList.remove('open');
  initReveal();
}
document.querySelectorAll('[data-nav]').forEach(el=>{
  el.addEventListener('click', e=>{
    e.preventDefault();
    showPage(el.dataset.nav);
  });
});

document.getElementById('burgerBtn').addEventListener('click', ()=>{
  document.getElementById('navLinks').classList.toggle('open');
});

/* ---------------- Header scroll state ---------------- */
const header = document.getElementById('siteHeader');
const backTop = document.getElementById('backTop');
const scrollProgress = document.getElementById('scrollProgress');
window.addEventListener('scroll', ()=>{
  header.classList.toggle('scrolled', window.scrollY>10);
  backTop.classList.toggle('show', window.scrollY>500);
  const h = document.documentElement;
  const pct = (h.scrollTop)/(h.scrollHeight-h.clientHeight)*100;
  scrollProgress.style.width = pct+'%';
});
backTop.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));

/* ---------------- Reveal on scroll ---------------- */
function initReveal(){
  const els = document.querySelectorAll('.reveal:not(.in)');
  if(!els.length) return;
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, {threshold:0, rootMargin:'0px 0px -20px 0px'});
  els.forEach(el=>io.observe(el));
}
initReveal();

/* Fallback: force all reveals visible after 800ms in case observer doesn't fire */
function forceRevealFallback(){
  document.querySelectorAll('.reveal:not(.in)').forEach(el=>el.classList.add('in'));
}
setTimeout(forceRevealFallback, 800);

/* ---------------- Animated counters ---------------- */
const counterIO = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const el = e.target;
      const target = parseFloat(el.dataset.count);
      const decimal = el.dataset.decimal ? parseInt(el.dataset.decimal) : null;
      let cur = 0;
      const dur = 1400, start = performance.now();
      function tick(now){
        const p = Math.min((now-start)/dur,1);
        const eased = 1-Math.pow(1-p,3);
        cur = target*eased;
        el.textContent = decimal!==null ? cur.toFixed(1) : Math.round(cur);
        if(p<1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      counterIO.unobserve(el);
    }
  });
},{threshold:0.4});
document.querySelectorAll('[data-count]').forEach(el=>counterIO.observe(el));

/* ---------------- Before/After slider ---------------- */
const baWrap = document.getElementById('baWrap');
const baClip = document.getElementById('baClip');
const baHandle = document.getElementById('baHandle');
const baRange = document.getElementById('baRange');
function setBA(pct){
  pct = Math.max(0,Math.min(100,pct));
  baClip.style.width = pct+'%';
  baHandle.style.left = pct+'%';
  baRange.value = pct;
}
baRange.addEventListener('input', e=> setBA(e.target.value));
setBA(50);

/* ---------------- Magnetic buttons ---------------- */
document.querySelectorAll('.magnetic').forEach(btn=>{
  btn.addEventListener('mousemove', e=>{
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left - r.width/2;
    const y = e.clientY - r.top - r.height/2;
    btn.style.transform = `translate(${x*0.15}px, ${y*0.3}px)`;
  });
  btn.addEventListener('mouseleave', ()=>{ btn.style.transform=''; });
});

/* ---------------- Sparkle cursor (desktop only) ---------------- */
const sparkle = document.getElementById('sparkle');
const isTouch = window.matchMedia('(pointer:coarse)').matches;
if(!isTouch){
  sparkle.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="#4FA8E0"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/></svg>';
  let sx=0, sy=0, tx=0, ty=0;
  document.addEventListener('mousemove', e=>{ tx=e.clientX; ty=e.clientY; sparkle.classList.add('show'); });
  document.addEventListener('mouseleave', ()=> sparkle.classList.remove('show'));
  function loop(){
    sx += (tx-sx)*0.18; sy += (ty-sy)*0.18;
    sparkle.style.transform = `translate(${sx-11}px, ${sy-11}px) rotate(${sx*0.2}deg)`;
    requestAnimationFrame(loop);
  }
  loop();
}

/* ---------------- INIT: show home page on load ---------------- */
showPage('home');
/* Re-run reveal fallback after page init */
setTimeout(forceRevealFallback, 300);