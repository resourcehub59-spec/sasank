
// Simple site-wide JS for interactivity
const qs = (s,el=document)=>el.querySelector(s);
const qsa = (s,el=document)=>[...el.querySelectorAll(s)];

// Mobile menu toggle
qs('.menu-toggle')?.addEventListener('click',()=>{
  qs('.nav-links').classList.toggle('open');
});

// Theme toggle (dark <-> light)
const themeBtn = qs('.theme-toggle');
let theme = localStorage.getItem('theme') || 'dark';
document.documentElement.classList.toggle('dark', theme==='light');
themeBtn?.addEventListener('click',()=>{
  theme = (theme==='dark'?'light':'dark');
  localStorage.setItem('theme', theme);
  document.documentElement.classList.toggle('dark', theme==='light');
  toast(`Theme: ${theme}`);
});

// Toast helper
function toast(msg){
  const t = qs('#toast');
  if(!t) return;
  t.textContent = msg;
  t.style.display = 'block';
  setTimeout(()=>t.style.display='none', 1800);
}

// Simple search/filter on events and resources pages
function initFilters(){
  const filterInput = qs('#filter');
  const items = qsa('[data-filterable]');
  if(!filterInput || items.length===0) return;
  filterInput.addEventListener('input', e=>{
    const v = e.target.value.toLowerCase();
    items.forEach(it=>{
      const key = (it.dataset.tags || it.textContent).toLowerCase();
      it.style.display = key.includes(v) ? '' : 'none';
    });
  });
}
initFilters();

// Simple form validation for Join and Contact pages
function initForms(){
  qsa('form[data-validate]').forEach(form => {
    form.addEventListener('submit', e => {
      const required = qsa('[required]', form);
      let ok = true;
      required.forEach(input=>{
        if(!input.value.trim()){ ok=false; input.style.borderColor='#ef4444'; }
        else input.style.borderColor='#1f2937';
      });
      if(!ok){
        e.preventDefault();
        toast('Please fill in required fields.');
      } else {
        e.preventDefault();
        toast('Form submitted (demo).');
        form.reset();
      }
    });
  });
}
initForms();

// Simple modal for gallery
(function(){
  const modal = qs('#modal');
  if(!modal) return;
  const img = qs('#modal img', modal);
  qsa('.gallery img').forEach(g=>{
    g.addEventListener('click',()=>{
      img.src = g.src;
      modal.style.display='flex';
    });
  });
  qs('#modal').addEventListener('click', e=>{
    if(e.target.id==='modal') modal.style.display='none';
  });
})();

// Keyboard shortcut hint
document.addEventListener('keydown', (e)=>{
  if(e.key.toLowerCase()==='k' && (e.ctrlKey || e.metaKey)){
    e.preventDefault();
    qs('#filter')?.focus();
    toast('Focused search');
  }
});
