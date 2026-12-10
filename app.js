(function () {
  var reducir = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.body.classList.add('listo');
  // Mapa: solo se carga si el usuario lo pide
  var m = document.querySelector('.mapa');
  if (m) m.querySelector('button').addEventListener('click', function () {
    var f = document.createElement('iframe');
    f.src = m.getAttribute('data-src'); f.title = 'Mapa de la parada de Radio Taxi Langreo';
    f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
    m.innerHTML = ''; m.appendChild(f); m.classList.add('cargado');
  });
  // Preguntas: apertura suave
  var ds = document.querySelectorAll('.faq details');
  for (var k = 0; k < ds.length; k++) (function (d) {
    var s = d.querySelector('summary'), r = d.querySelector('.resp');
    if (reducir || !r || !r.animate) return;
    s.addEventListener('click', function (e) {
      e.preventDefault();
      if (d.open) { var a = r.animate([{ height: r.offsetHeight + 'px' }, { height: '0px' }], { duration: 220, easing: 'ease-out' }); a.onfinish = function () { d.open = false; }; }
      else { d.open = true; r.animate([{ height: '0px', opacity: 0 }, { height: r.offsetHeight + 'px', opacity: 1 }], { duration: 260, easing: 'ease-out' }); }
    });
  })(ds[k]);
  // Aparición discreta de secciones
  var els = document.querySelectorAll('.sec .titulo, .servicios li, .pasos li, .cifras div');
  if ('IntersectionObserver' in window && !reducir) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('visto'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    for (var j = 0; j < els.length; j++) { els[j].classList.add('aparece'); els[j].style.transitionDelay = ((j % 3) * 0.06) + 's'; io.observe(els[j]); }
  }
  // Botón de llamada fijo en móvil
  var b = document.querySelector('.barra-movil'), h = document.querySelector('.hero');
  if (b && h && 'IntersectionObserver' in window) new IntersectionObserver(function (e) { b.classList.toggle('ver', !e[0].isIntersecting); }).observe(h);
  else if (b) b.classList.add('ver');
})();
