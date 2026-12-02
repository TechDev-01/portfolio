(function(){
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  var label = toggle && toggle.querySelector('.menu-label');

  if (toggle && nav && label) {
    function setOpen(open) {
      toggle.setAttribute('aria-expanded', String(open));
      nav.setAttribute('data-open', String(open));
      label.textContent = open ? 'Close' : 'Menu';
    }

    toggle.addEventListener('click', function(){
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function(event){
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('click', function(event){
      if (toggle.getAttribute('aria-expanded') === 'true' && !event.target.closest('.site-header')) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', function(event){
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', function(){
      if (window.innerWidth > 820) setOpen(false);
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
