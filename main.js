// Toggle side menu opened by the three-dots button
(function(){
  const btn = document.querySelector('.dots-btn');
  const menu = document.querySelector('.dots-btn + .main-nav');
  if(!btn || !menu) return;

  function openMenu(){
    btn.setAttribute('aria-expanded','true');
    menu.classList.add('show-nav');
    menu.setAttribute('aria-hidden','false');
  }
  function closeMenu(){
    btn.setAttribute('aria-expanded','false');
    menu.classList.remove('show-nav');
    menu.setAttribute('aria-hidden','true');
  }

  btn.addEventListener('click', (e)=>{
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    if(expanded) closeMenu(); else openMenu();
  });

  // Close on outside click
  document.addEventListener('click', (e)=>{
    if(!btn.contains(e.target) && !menu.contains(e.target)){
      closeMenu();
    }
  });

  // Close on Escape
  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape') closeMenu();
  });
})();
