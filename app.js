(function () {
  var reducir = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var raiz = document.documentElement;

  // Taxímetro: los dígitos ruedan hasta formar el número
  var cont = document.querySelector('.digitos');
  if (cont) {
    var num = cont.getAttribute('data-num'); // p. ej. "985 67 33 33"
    var html = '';
    for (var i = 0; i < num.length; i++) {
      var c = num.charAt(i);
      if (c === ' ') { html += '<span class="esp" aria-hidden="true"></span>'; continue; }
      var tira = '';
      for (var v = 0; v < 20; v++) tira += '<b>' + (v % 10) + '</b>';
      tira += '<b>' + c + '</b>';
      html += '<span class="d" aria-hidden="true"><span data-fin="20">' + tira + '</span></span>';
    }
    cont.innerHTML = html + '<span class="sr">' + num + '</span>';
    var sr = cont.querySelector('.sr');
    sr.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)';
  }

  function rodar() {
    var tiras = document.querySelectorAll('.digitos .d > span');
    for (var i = 0; i < tiras.length; i++) {
      var t = tiras[i];
      t.style.transitionDelay = (reducir ? 0 : i * 0.07) + 's';
      t.style.transform = 'translateY(-' + t.getAttribute('data-fin') + 'em)';
    }
  }

  function arrancar() {
    document.body.classList.add('listo');
    var taxi = document.querySelector('.taximetro');
    if (reducir) { if (taxi) taxi.classList.add('on'); rodar(); return; }
    setTimeout(rodar, 450);
    setTimeout(function () { if (taxi) taxi.classList.add('on', 'parpadeo'); }, 1500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar); else arrancar();

  // Ruta de cobertura: se dibuja al llegar a ella
  var ruta = document.querySelector('.ruta');
  if (ruta) {
    var paradas = ruta.querySelectorAll('li');
    for (var p = 0; p < paradas.length; p++) paradas[p].style.transitionDelay = (0.15 + p * 0.2) + 's';
    if ('IntersectionObserver' in window && !reducir) {
      var io = new IntersectionObserver(function (e) {
        if (e[0].isIntersecting) { ruta.classList.add('visto'); io.disconnect(); }
      }, { threshold: 0.35 });
      io.observe(ruta);
    } else { ruta.classList.add('visto'); }
  }

  // Preguntas: abrir y cerrar con animación suave
  var dets = document.querySelectorAll('.preguntas details');
  for (var k = 0; k < dets.length; k++) {
    (function (d) {
      var s = d.querySelector('summary'), r = d.querySelector('.resp');
      if (!s || !r || reducir || !r.animate) return;
      s.addEventListener('click', function (ev) {
        ev.preventDefault();
        if (d.open) {
          var a = r.animate([{ height: r.offsetHeight + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 260, easing: 'ease' });
          a.onfinish = function () { d.open = false; };
        } else {
          d.open = true;
          r.animate([{ height: '0px', opacity: 0 }, { height: r.offsetHeight + 'px', opacity: 1 }], { duration: 300, easing: 'ease' });
        }
      });
    })(dets[k]);
  }

  // Barra de llamada en móvil: aparece al pasar el inicio
  var barra = document.querySelector('.barra-movil'), hero = document.querySelector('.hero');
  if (barra && hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (e) {
      barra.classList.toggle('ver', !e[0].isIntersecting);
    }).observe(hero);
  } else if (barra) { barra.classList.add('ver'); }
})();
