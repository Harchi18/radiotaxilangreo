var F = {};
var TEL = '<a href="tel:+34985673333">985 67 33 33</a>', COM = '<a href="tel:+34639977261">639 97 72 61</a>', MAIL = '<a href="mailto:rtlangreo@gmail.com">rtlangreo@gmail.com</a>';
var MAPS = 'https://maps.app.goo.gl/r6U7Cgpa8iBCiYSv8';
var URL = 'https://harchi18.github.io/radiotaxilangreo/';
var FOTO = 'https://i.postimg.cc/W4qc9WYQ/IMG-20260507-WA0011.jpg';
var ICO = {
 tel: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
 reloj: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
 pago: '<rect x="1" y="4" width="22" height="16" rx="2"/><path d="M1 10h22"/>',
 avion: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
 salud: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v6M9 11h6"/>',
 empresa: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
 cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
 pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
 estrella: '<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
 ok: '<path d="M20 6 9 17l-5-5"/>',
 factura: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>'
};
function i(n) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + ICO[n] + '</svg>'; }
var FAV = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23297cc2'/%3E%3Ctext x='32' y='43' font-family='Arial' font-weight='700' font-size='26' text-anchor='middle' fill='%23ffffff'%3ERT%3C/text%3E%3C/svg%3E";

function head(t, d, canon, extra) {
 return '<!DOCTYPE html>\n<html lang="es">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>' + t + '</title>\n<meta name="description" content="' + d + '">\n<link rel="canonical" href="' + URL + canon + '">\n<meta name="theme-color" content="#12355b">\n<link rel="icon" href="' + FAV + '">\n<link rel="icon" type="image/png" sizes="512x512" href="icono-512.png">\n<link rel="apple-touch-icon" href="icono-180.png">\n<link rel="manifest" href="manifest.webmanifest">\n<meta name="color-scheme" content="light dark">\n<meta property="og:image" content="' + URL + 'og.png">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta name="twitter:card" content="summary_large_image">\n<meta name="google-site-verification" content="3O3ncANCHe9eIuUPIedfBxNSVU-enveviVZGg2HgiH8">\n<link rel="preload" href="barlow-600.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="stylesheet" href="style.css">\n<script>document.documentElement.className+=" js"</script>\n' + (extra || '') + '</head>\n<body>\n<a class="saltar" href="#principal">Saltar al contenido</a>\n';
}
function cab(activa) {
 var n = [['./#servicios', 'Servicios'], ['empresas.html', 'Empresas'], ['tarifas.html', 'Tarifas'], ['./#cobertura', 'Cobertura'], ['./#contacto', 'Contacto']];
 return '<div class="franja"><div class="wrap"><span>Central de taxis 24 horas: ' + TEL + '</span><span class="franja-d">' + MAIL + '</span></div></div>\n<header class="cab"><div class="wrap">\n <a class="logo" href="./" aria-label="Radio Taxi Langreo, inicio"><b>RT</b><span>Radio Taxi Langreo<small>Sociedad Cooperativa</small></span></a>\n <nav class="menu" aria-label="Principal">' + n.map(function (x) { return '<a href="' + x[0] + '"' + (x[1] === activa ? ' aria-current="page"' : '') + '>' + x[1] + '</a>'; }).join('') + '</nav>\n <a class="btn btn-prim btn-cab" href="tel:+34985673333">' + i('tel') + '985 67 33 33</a>\n</div></header>\n';
}
function pie() {
 return '<footer><div class="wrap">\n <div class="pie">\n  <div><a class="logo logo-claro" href="./"><b>RT</b><span>Radio Taxi Langreo<small>Sociedad Cooperativa</small></span></a><p>Cooperativa de taxistas de Langreo. Servicio 24 horas en la cuenca y en toda Asturias.</p></div>\n  <div><h2>Contacto</h2><ul><li>Taxi: ' + TEL + '</li><li>Empresas: ' + COM + '</li><li>' + MAIL + '</li></ul></div>\n  <div><h2>Parada</h2><ul><li>C. la Salle, 2</li><li>33930 Langreo, Asturias</li><li><a href="' + MAPS + '" target="_blank" rel="noopener">Cómo llegar</a></li></ul></div>\n  <div><h2>Más información</h2><ul><li><a href="tarifas.html">Tarifas</a></li><li><a href="aeropuerto.html">Taxi al aeropuerto</a></li><li><a href="taxi-la-felguera.html">Taxi en La Felguera</a></li><li><a href="taxi-sama.html">Taxi en Sama</a></li></ul></div>\n  <div><h2>Síganos</h2><ul><li><a href="https://www.instagram.com/rtlangreo" target="_blank" rel="noopener">Instagram</a></li><li><a href="https://www.facebook.com/RadioTaxiLangreo/" target="_blank" rel="noopener">Facebook</a></li></ul></div>\n </div>\n <div class="legal"><span>© 2026 Radio Taxi Langreo, S. Coop. CIF F33443144</span><nav aria-label="Legal"><a href="aviso-legal.html">Aviso legal</a><a href="privacidad.html">Privacidad</a><a href="cookies.html">Cookies</a></nav></div>\n</div></footer>\n<a class="btn btn-prim barra-movil" href="tel:+34985673333">' + i('tel') + 'Llamar un taxi</a>\n<script src="app.js" defer></script>\n</body>\n</html>\n';
}
var LD = '<script type="application/ld+json">{"@context":"https://schema.org","@type":"TaxiService","name":"Radio Taxi Langreo","url":"' + URL + '","telephone":"+34985673333","email":"rtlangreo@gmail.com","image":"' + URL + 'og.png","areaServed":["Langreo","La Felguera","Sama","Lada","Barros","Riaño","Ciaño","Asturias"],"provider":{"@type":"LocalBusiness","name":"Radio Taxi Langreo, S. Coop.","legalName":"Radio Taxi Langreo, Sociedad Cooperativa","taxID":"F33443144","foundingDate":"1994-12-01","telephone":"+34985673333","address":{"@type":"PostalAddress","streetAddress":"C. la Salle, 2","postalCode":"33930","addressLocality":"Langreo","addressRegion":"Asturias","addressCountry":"ES"},"openingHoursSpecification":{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],"opens":"00:00","closes":"23:59"},"sameAs":["https://www.facebook.com/RadioTaxiLangreo/","https://www.instagram.com/rtlangreo","' + MAPS + '"]}}</script>\n<meta property="og:type" content="website">\n<meta property="og:locale" content="es_ES">\n<meta property="og:title" content="Radio Taxi Langreo · Taxi 24 horas">\n<meta property="og:description" content="Taxi en Langreo y toda Asturias, las 24 horas. Llame al 985 67 33 33.">\n<meta property="og:url" content="' + URL + '">\n';

function serv(ic, t, d) { return '<li>' + i(ic) + '<div><h3>' + t + '</h3><p>' + d + '</p></div></li>'; }

F['index.html'] = head('Radio Taxi Langreo · Taxi 24 horas en Langreo y Asturias desde 1994', 'Radio Taxi Langreo, cooperativa de taxistas desde 1994. Taxi 24 horas en La Felguera, Sama, Lada, Barros, Riaño, Ciaño, aeropuerto y toda Asturias. 985 67 33 33.', '', LD) + cab('') + `<main id="principal">
<section class="hero"><div class="wrap">
 <div class="hero-txt">
  <p class="desde">Radio Taxi Langreo, S. Coop.</p>
  <h1>Su taxi en toda la cuenca del Nalón, a cualquier hora.</h1>
  <p class="lead">Desde La Felguera, Sama, Lada, Barros, Riaño o Ciaño hasta cualquier punto de Asturias. Una llamada y le recogemos.</p>
  <div class="acciones">
   <a class="btn btn-prim btn-xl" href="tel:+34985673333">${i('tel')}Llamar al 985 67 33 33</a>
   <a class="btn btn-sec" href="empresas.html">Servicio para empresas</a>
  </div>
  <ul class="confianza"><li>${i('ok')}Central 24 h, 365 días</li><li>${i('ok')}Tarifas oficiales</li><li>${i('ok')}Efectivo, tarjeta y Bizum</li></ul>
 </div>
 <div class="plano" aria-hidden="true">
  <div class="plano-cab"><span class="vivo"><i></i>Central operativa 24 h</span><span>Langreo, Asturias</span></div>
  <svg viewBox="0 0 560 360"><path class="calle" d="M20 120 H540 M20 220 H540 M180 20 V340 M380 20 V340"/>
  <path id="ruta" class="lin" d="M510 300 L442 293 L438 106 L340 67 L100 50"/><path class="lin3" d="M442 293 L257 262 L100 50"/><path class="lin2" d="M100 50 L34 112"/>
  <g class="est"><circle cx="100" cy="50" r="9"/><text x="116" y="42">Riaño</text><circle cx="340" cy="67" r="9"/><text x="330" y="48">Barros</text><circle class="p" cx="438" cy="106" r="13"/><text x="458" y="111">La Felguera</text><circle cx="257" cy="262" r="9"/><text x="212" y="294">Lada</text><circle cx="442" cy="293" r="9"/><text x="428" y="324" text-anchor="end">Sama</text><circle cx="510" cy="300" r="9"/><text x="524" y="330" text-anchor="end">Ciaño</text><circle cx="34" cy="112" r="9" class="aero"/><text x="24" y="142">Aeropuerto y</text><text x="24" y="160">toda Asturias</text></g>
  <circle class="taxi" r="7"><animateMotion dur="12s" repeatCount="indefinite" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear"><mpath href="#ruta"/></animateMotion></circle></svg>
  <div class="leyenda"><span><i></i>Servicio en la cuenca</span><span><i class="d"></i>Viajes por Asturias</span><span><i class="pp"></i>Parada principal</span><span class="esq">Plano esquemático</span></div>
 </div>
</div></section>

<section class="sec" id="nosotros"><div class="wrap nosotros">
 <div class="titulo"><h2>Una cooperativa de taxistas de la cuenca</h2></div>
 <div class="nos-txt">
  <p>Radio Taxi Langreo nació el 1 de diciembre de 1994. Somos una sociedad cooperativa formada por taxistas de Langreo que comparten una central de llamadas para atenderle a cualquier hora.</p>
  <p>Conocemos cada calle del concejo y trabajamos con las tarifas oficiales. Le llevamos a la puerta de casa, al centro de salud, a la estación o al aeropuerto.</p>
 </div>
 <dl class="cifras"><div><dt>Fundada en</dt><dd>1994</dd></div><div><dt>Central abierta</dt><dd>24 h</dd></div><div><dt>Pueblos de la cuenca</dt><dd>6</dd></div></dl>
</div></section>

<section class="sec" id="servicios"><div class="wrap">
 <div class="titulo"><h2>Servicios</h2><p>Del trayecto corto por el concejo al viaje largo, con el mismo trato.</p></div>
 <ul class="servicios">
  ${serv('reloj', 'Servicio 24 horas', 'La central atiende día y noche, también festivos.')}
  ${serv('cal', 'Viajes reservados', 'Díganos fecha, hora y dirección y tendrá su taxi a la hora acordada.')}
  ${serv('avion', 'Aeropuerto y larga distancia', 'Viajes al aeropuerto de Asturias y a cualquier destino, dentro o fuera de la comunidad.')}
  ${serv('salud', 'Citas médicas', 'Le llevamos al hospital o al centro de salud.')}
  ${serv('empresa', 'Empresas', 'Traslados de trabajo para empresas y profesionales. <a href="empresas.html">Ver servicio para empresas</a>.')}
  ${serv('pago', 'Pago cómodo', 'Efectivo, tarjeta de crédito o débito y Bizum. Pida su recibo al conductor.')}
 </ul>
</div></section>

<section class="sec sec-gris"><div class="wrap">
 <div class="titulo"><h2>Pedir un taxi en 3 pasos</h2><p>Sin aplicaciones ni registros: una llamada y listo.</p></div>
 <ol class="pasos">
  <li><h3>Llame al 985 67 33 33</h3><p>La central atiende a cualquier hora.</p></li>
  <li><h3>Diga dónde y cuándo</h3><p>Para ahora mismo o reservado para más tarde.</p></li>
  <li><h3>Le recogemos</h3><p>Un taxi va a buscarle a la dirección que nos indique.</p></li>
 </ol>
</div></section>

<section class="sec" id="cobertura"><div class="wrap cobertura">
 <div>
  <div class="titulo"><h2>Cobertura</h2><p>Conocemos cada calle de la cuenca.</p></div>
  <ul class="zonas"><li>La Felguera</li><li>Sama</li><li>Lada</li><li>Barros</li><li>Riaño</li><li>Ciaño</li><li class="zona-mas">Toda Asturias y fuera</li></ul>
  <div class="parada">
   ${i('pin')}<div><h3>Parada principal</h3><p>C. la Salle, 2, 33930 Langreo</p><a href="${MAPS}" target="_blank" rel="noopener">Cómo llegar en Google Maps</a></div>
  </div>
 </div>
 <div class="mapa" data-src="https://www.google.com/maps?q=Radio+Taxi+Langreo,+C.+la+Salle+2,+33930+Langreo&output=embed">
  <div class="mapa-aviso">
   ${i('pin')}
   <p>Al cargar el mapa, Google recibirá su dirección IP y puede instalar cookies.</p>
   <button type="button" class="btn btn-sec">Cargar mapa</button>
  </div>
 </div>
</div></section>

<section class="sec opiniones"><div class="wrap">
 <div class="opi">
  ${i('estrella')}
  <div><h2>¿Ha viajado con nosotros?</h2><p>Lea lo que opinan otros clientes o deje su propia valoración en Google.</p></div>
  <a class="btn btn-sec" href="${MAPS}" target="_blank" rel="noopener">Ver opiniones en Google</a>
 </div>
</div></section>

<section class="sec" id="preguntas"><div class="wrap estrecho">
 <div class="titulo"><h2>Preguntas frecuentes</h2></div>
 <div class="faq">
  <details><summary>¿Puedo pedir un taxi de madrugada?</summary><div class="resp"><p>Sí. La central funciona las 24 horas, todos los días del año.</p></div></details>
  <details><summary>¿Puedo reservar un taxi con antelación?</summary><div class="resp"><p>Sí. Llame al 985 67 33 33 e indíquenos la fecha, la hora y la dirección de recogida.</p></div></details>
  <details><summary>¿Cómo puedo pagar?</summary><div class="resp"><p>En efectivo, con tarjeta de crédito o débito o por Bizum. Puede pedir recibo al conductor.</p></div></details>
  <details><summary>¿Hacen viajes al aeropuerto o fuera de Asturias?</summary><div class="resp"><p>Sí. Trabajamos dentro y fuera del concejo y de Asturias, incluido el aeropuerto.</p></div></details>
  <details><summary>Soy una empresa, ¿con quién hablo?</summary><div class="resp"><p>Con nuestro departamento comercial, en el ${COM} o en ${MAIL}.</p></div></details>
 </div>
</div></section>

<section class="contacto" id="contacto"><div class="wrap">
 <div><h2>¿Necesita un taxi?</h2><p>Llámenos a cualquier hora. Le atendemos al momento.</p></div>
 <div class="contacto-acc">
  <a class="tel-grande" href="tel:+34985673333">985 67 33 33</a>
  <p>Empresas: ${COM} · ${MAIL}</p>
 </div>
</div></section>
</main>
` + pie();

F['empresas.html'] = head('Taxi para empresas en Langreo · Radio Taxi Langreo', 'Servicio de taxi para empresas en Langreo y Asturias: traslados de trabajo, clientes, aeropuerto y viajes programados. Línea comercial 639 97 72 61.', 'empresas.html') + cab('Empresas') + `<main id="principal">
<section class="hero hero-int"><div class="wrap">
 <div class="hero-txt">
  <p class="desde">Servicio para empresas</p>
  <h1>Un taxi de confianza para su empresa.</h1>
  <p class="lead">Traslados de trabajadores, clientes y visitas en Langreo y toda Asturias, con la experiencia de una cooperativa que trabaja en la cuenca desde 1994.</p>
  <div class="acciones">
   <a class="btn btn-prim btn-xl" href="tel:+34639977261">${i('tel')}Llamar al 639 97 72 61</a>
   <a class="btn btn-sec" href="mailto:rtlangreo@gmail.com?subject=Servicio%20de%20taxi%20para%20empresa">Escribir un correo</a>
  </div>
 </div>
</div></section>

<section class="sec"><div class="wrap">
 <div class="titulo"><h2>Qué podemos hacer por su empresa</h2></div>
 <ul class="servicios">
  ${serv('empresa', 'Traslados de trabajadores', 'Desplazamientos a obras, centros de trabajo y reuniones, a cualquier hora.')}
  ${serv('avion', 'Clientes y visitas', 'Recogida en el aeropuerto, la estación o el hotel y traslado a sus instalaciones.')}
  ${serv('cal', 'Viajes programados', 'Reserve con antelación servicios puntuales o que se repiten cada semana.')}
  ${serv('factura', 'Facturación', 'Le explicamos las condiciones de facturación para empresas. Consúltenos.')}
 </ul>
</div></section>

<section class="sec sec-gris"><div class="wrap">
 <div class="titulo"><h2>Cómo empezar</h2></div>
 <ol class="pasos">
  <li><h3>Contacte con el departamento comercial</h3><p>En el ${COM} o en ${MAIL}.</p></li>
  <li><h3>Cuéntenos qué necesita</h3><p>Trayectos habituales, horarios y número de personas.</p></li>
  <li><h3>Le proponemos condiciones</h3><p>Le explicamos cómo trabajar juntos y cómo facturar los servicios.</p></li>
 </ol>
</div></section>

<section class="contacto"><div class="wrap">
 <div><h2>Hable con nosotros</h2><p>Departamento comercial de Radio Taxi Langreo.</p></div>
 <div class="contacto-acc">
  <a class="tel-grande" href="tel:+34639977261">639 97 72 61</a>
  <p>${MAIL}</p>
 </div>
</div></section>
</main>
` + pie();

function landing(slug, title, desc, pre, h1, lead, bloques, extraSec) {
 F[slug] = head(title, desc, slug) + cab(slug === 'tarifas.html' ? 'Tarifas' : '') + `<main id="principal">
<section class="hero hero-int"><div class="wrap">
 <div class="hero-txt">
  <p class="desde">${pre}</p>
  <h1>${h1}</h1>
  <p class="lead">${lead}</p>
  <div class="acciones">
   <a class="btn btn-prim btn-xl" href="tel:+34985673333">${i('tel')}Llamar al 985 67 33 33</a>
   <a class="btn btn-sec" href="./">Volver al inicio</a>
  </div>
 </div>
</div></section>
<section class="sec"><div class="wrap">
 <ul class="servicios">
  ${bloques.map(function (b) { return serv(b[0], b[1], b[2]); }).join('\n  ')}
 </ul>
</div></section>
${extraSec || ''}
<section class="contacto"><div class="wrap">
 <div><h2>¿Necesita un taxi?</h2><p>Llámenos a cualquier hora. Le atendemos al momento.</p></div>
 <div class="contacto-acc"><a class="tel-grande" href="tel:+34985673333">985 67 33 33</a><p>Empresas: ${COM}</p></div>
</div></section>
</main>
` + pie();
}
landing('aeropuerto.html', 'Taxi de Langreo al aeropuerto de Asturias · Radio Taxi Langreo', 'Taxi desde Langreo, La Felguera y Sama al aeropuerto de Asturias y desde el aeropuerto a casa. Reserve por teléfono, las 24 horas: 985 67 33 33.',
 'Taxi al aeropuerto', 'Taxi de Langreo al aeropuerto de Asturias.',
 'Le recogemos en casa a la hora que nos diga, de día o de noche, y le llevamos al aeropuerto de Asturias. También le traemos de vuelta.',
 [['cal', 'Reserve con antelación', 'Llame al 985 67 33 33 y díganos el día, la hora de recogida y la dirección. Para vuelos de madrugada, mejor reservar el día antes.'],
  ['avion', 'Vuelta desde el aeropuerto', 'Díganos su hora de llegada y le esperamos para traerle de vuelta a Langreo.'],
  ['reloj', 'A cualquier hora', 'La central atiende las 24 horas, también festivos.'],
  ['pago', 'Pago cómodo', 'Efectivo, tarjeta o Bizum. Pida el recibo al conductor si lo necesita para su empresa.']]);
landing('taxi-la-felguera.html', 'Taxi en La Felguera (Langreo) 24 horas · Radio Taxi Langreo', 'Taxi en La Felguera las 24 horas. Parada principal en C. la Salle, 2. Llame al 985 67 33 33 y le recogemos en su puerta.',
 'Taxi en La Felguera', 'Taxi en La Felguera, las 24 horas.',
 'Nuestra parada principal está en La Felguera, en la calle la Salle, 2. Llame y le recogemos en la puerta de casa, en el centro de salud o donde nos indique.',
 [['pin', 'Parada en C. la Salle, 2', 'Puede coger su taxi en la parada o pedirlo por teléfono para que vaya a buscarle. <a href="' + MAPS + '" target="_blank" rel="noopener">Cómo llegar</a>.'],
  ['reloj', 'Servicio 24 horas', 'Día y noche, todos los días del año.'],
  ['avion', 'Viajes por toda Asturias', 'Desde La Felguera a Oviedo, Gijón, el aeropuerto o cualquier destino.'],
  ['salud', 'Citas médicas', 'Le llevamos al hospital o al centro de salud.']]);
landing('taxi-sama.html', 'Taxi en Sama (Langreo) 24 horas · Radio Taxi Langreo', 'Taxi en Sama de Langreo las 24 horas. Llame al 985 67 33 33 y le recogemos en su puerta en Sama, Ciaño y alrededores.',
 'Taxi en Sama', 'Taxi en Sama, las 24 horas.',
 'Le recogemos en Sama, Ciaño y alrededores y le llevamos a cualquier punto del concejo o de Asturias.',
 [['reloj', 'Servicio 24 horas', 'Día y noche, todos los días del año.'],
  ['cal', 'Viajes reservados', 'Díganos fecha, hora y dirección y tendrá su taxi a la hora acordada.'],
  ['avion', 'Aeropuerto y larga distancia', 'Viajes al aeropuerto de Asturias y a cualquier destino.'],
  ['pago', 'Pago cómodo', 'Efectivo, tarjeta de crédito o débito y Bizum.']]);
landing('tarifas.html', 'Tarifas del taxi en Langreo · Radio Taxi Langreo', 'Cómo se calcula el precio del taxi en Langreo: tarifas oficiales, taxímetro y recibo. Pida un precio orientativo llamando al 985 67 33 33.',
 'Tarifas', 'Tarifas oficiales, sin sorpresas.',
 'Todos nuestros taxis cobran según las tarifas oficiales aprobadas por la administración. Si quiere saber cuánto le costará un viaje, llámenos y le damos un precio orientativo.',
 [['factura', 'Tarifas oficiales', 'Los viajes dentro del concejo siguen la tarifa urbana aprobada para Langreo. Los viajes a otros concejos siguen la tarifa interurbana del Principado de Asturias.'],
  ['reloj', 'Taxímetro', 'El precio lo marca el taxímetro según la distancia, el tiempo y la tarifa vigente en cada momento.'],
  ['tel', 'Precio orientativo', 'Antes de viajar, llame al 985 67 33 33 y díganos el origen y el destino. Le diremos un precio aproximado.'],
  ['pago', 'Recibo', 'Puede pagar en efectivo, con tarjeta o por Bizum, y pedir siempre el recibo de su viaje.']],
 '<section class="sec sec-gris"><div class="wrap estrecho"><div class="titulo"><h2>Sus derechos como viajero</h2></div><div class="faq"><details><summary>¿El precio lo marca el taxímetro?</summary><div class="resp"><p>Sí. En los servicios con taxímetro, el precio es el que marca el aparato según la tarifa oficial.</p></div></details><details><summary>¿Me pueden dar recibo?</summary><div class="resp"><p>Sí. Pídalo al conductor al terminar el viaje.</p></div></details><details><summary>¿Dónde puedo reclamar?</summary><div class="resp"><p>Puede escribirnos a ' + MAIL + '. También tiene a su disposición las hojas de reclamaciones oficiales.</p></div></details></div></div></section>');

F['404.html'] = (head('Página no encontrada · Radio Taxi Langreo', 'La página que busca no existe.', '404.html', '<meta name="robots" content="noindex">\n') + cab('') + `<main id="principal"><section class="hero hero-int"><div class="wrap"><div class="hero-txt">
 <p class="desde">Error 404</p>
 <h1>Esta página no existe.</h1>
 <p class="lead">Puede que el enlace esté mal escrito o que la página se haya movido. Si necesita un taxi, llámenos directamente.</p>
 <div class="acciones"><a class="btn btn-prim btn-xl" href="tel:+34985673333">${i('tel')}Llamar al 985 67 33 33</a><a class="btn btn-sec" href="./">Ir al inicio</a></div>
</div></div></section></main>
` + pie()).replace(/(href|src)="(?!https?:|tel:|mailto:|#|data:)(\.\/)?/g, '$1="/radiotaxilangreo/');
F['manifest.webmanifest'] = JSON.stringify({ name: 'Radio Taxi Langreo', short_name: 'Taxi Langreo', start_url: './', display: 'browser', background_color: '#ffffff', theme_color: '#12355b', icons: [{ src: 'icono-180.png', sizes: '180x180', type: 'image/png' }, { src: 'icono-512.png', sizes: '512x512', type: 'image/png' }] }, null, 1) + '\n';
F['robots.txt'] = 'User-agent: *\nAllow: /\nSitemap: ' + URL + 'sitemap.xml\n';

var P = function (t) { return '<span class="pendiente">[' + t + ']</span>'; };
function legal(slug, t, d, body) {
 F[slug] = head(t + ' · Radio Taxi Langreo', d, slug, '<meta name="robots" content="noindex, follow">\n') + cab('') + '<main id="principal" class="doc"><div class="wrap estrecho">\n<h1>' + t + '</h1>\n<p class="act">Última actualización: 10 de diciembre de 2026</p>\n' + body + '\n</div></main>\n' + pie();
}
legal('aviso-legal.html', 'Aviso legal', 'Aviso legal e información del titular de la web de Radio Taxi Langreo, S. Coop.', `
<p>En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se facilitan los datos del titular de este sitio web.</p>
<h2>1. Titular</h2>
<table>
<tr><th>Denominación</th><td>Radio Taxi Langreo, Sociedad Cooperativa</td></tr>
<tr><th>CIF</th><td>F33443144</td></tr>
<tr><th>Domicilio social</th><td>C/ Julián Duro, 1, 33930 La Felguera (Langreo), Asturias</td></tr>
<tr><th>Inscripción</th><td>Registro de Sociedades Cooperativas del Principado de Asturias. N.º de inscripción: ${P('PENDIENTE')}</td></tr>
<tr><th>Teléfono</th><td>${TEL}</td></tr>
<tr><th>Correo electrónico</th><td>${MAIL}</td></tr>
</table>
<h2>2. Objeto</h2>
<p>Esta web informa sobre el servicio de taxi de Radio Taxi Langreo y sus formas de contacto. No se contratan ni se pagan servicios a través de ella: los servicios se piden por teléfono o por correo electrónico.</p>
<h2>3. Condiciones de uso</h2>
<p>Al navegar por la web acepta usarla de forma lícita y no dañar su funcionamiento. El titular puede cambiar sus contenidos en cualquier momento.</p>
<h2>4. Precios del servicio</h2>
<p>Los servicios de taxi se cobran según las tarifas oficiales vigentes aprobadas por la administración competente. Puede pedir al conductor información sobre la tarifa aplicada y el recibo de su viaje.</p>
<h2>5. Propiedad intelectual</h2>
<p>Los textos, fotografías, logotipos y diseño de esta web pertenecen al titular o se usan con permiso. No pueden copiarse ni reutilizarse sin autorización.</p>
<h2>6. Enlaces externos</h2>
<p>La web enlaza con Instagram, Facebook y Google Maps. Esas páginas tienen sus propias condiciones y políticas de privacidad, de las que el titular no es responsable.</p>
<h2>7. Responsabilidad</h2>
<p>El titular procura que la información sea correcta y esté actualizada, pero no garantiza la ausencia de errores ni que la web esté disponible en todo momento.</p>
<h2>8. Legislación aplicable</h2>
<p>Este aviso se rige por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales que correspondan según la ley; si el usuario es consumidor, a los de su domicilio.</p>`);

legal('privacidad.html', 'Política de privacidad', 'Cómo trata Radio Taxi Langreo los datos personales, conforme al RGPD y la LOPDGDD.', `
<p>Esta política explica cómo se tratan sus datos personales, conforme al Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD).</p>
<h2>1. Responsable del tratamiento</h2>
<p>Radio Taxi Langreo, Sociedad Cooperativa (CIF F33443144). Correo: ${MAIL}. Teléfono: 985 67 33 33. Más datos en el <a href="aviso-legal.html">aviso legal</a>.</p>
<h2>2. Esta web no recoge datos</h2>
<p>La web no tiene formularios, registro de usuarios ni herramientas de analítica. Solo tratamos sus datos si usted nos llama o nos escribe.</p>
<h2>3. Qué datos tratamos y para qué</h2>
<table>
<tr><th>Cuando nos llama para pedir un taxi</th><td>Número de teléfono, nombre y direcciones de recogida y destino, para prestarle el servicio. Base legal: ejecución del contrato de transporte (art. 6.1.b RGPD).</td></tr>
<tr><th>Cuando nos escribe por correo</th><td>Su dirección de correo y lo que nos cuente, para responderle. Base legal: gestión de su solicitud (art. 6.1.b RGPD).</td></tr>
<tr><th>Clientes de empresa</th><td>Datos de contacto y de facturación, para gestionar los servicios y facturar. Base legal: contrato y obligaciones fiscales (art. 6.1.b y 6.1.c RGPD).</td></tr>
</table>
<p>No usamos sus datos para enviarle publicidad ni para crear perfiles.</p>
<h2>4. Cuánto tiempo los guardamos</h2>
<p>El tiempo necesario para prestar el servicio o responderle. Los datos de facturación se guardan durante los plazos que fija la ley.</p>
<h2>5. A quién se comunican</h2>
<p>No cedemos sus datos a terceros salvo obligación legal (por ejemplo, a la Agencia Tributaria o a jueces y tribunales). Tampoco los vendemos.</p>
<h2>6. Alojamiento y servicios externos</h2>
<p>La web está alojada en GitHub Pages (GitHub, Inc., EE. UU.), que registra datos técnicos como su dirección IP para servir la página y por seguridad. GitHub está adherida al Marco de Privacidad de Datos UE-EE. UU. El mapa de Google solo se carga si usted pulsa «Cargar mapa»; en ese momento Google recibe su dirección IP.</p>
<h2>7. Sus derechos</h2>
<p>Puede pedir el acceso, la rectificación o la supresión de sus datos, así como la limitación del tratamiento, la oposición y la portabilidad. Escriba a ${MAIL} indicando qué derecho quiere ejercer.</p>
<p>Si cree que no hemos tratado bien sus datos, puede reclamar ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" target="_blank" rel="noopener">www.aepd.es</a>).</p>`);

legal('cookies.html', 'Política de cookies', 'Política de cookies de la web de Radio Taxi Langreo.', `
<h2>Esta web no instala cookies</h2>
<p>La web de Radio Taxi Langreo no instala cookies propias ni de analítica o publicidad. Por eso no le mostramos un aviso de cookies al entrar.</p>
<h2>Mapa de Google</h2>
<p>El mapa de la parada no se carga automáticamente. Solo si pulsa «Cargar mapa», Google Maps se mostrará dentro de la página y Google podrá instalar sus propias cookies según su <a href="https://policies.google.com/technologies/cookies?hl=es" target="_blank" rel="noopener">política de cookies</a>. Si no pulsa el botón, no se carga nada de Google.</p>
<h2>Enlaces a redes sociales</h2>
<p>Los enlaces a Instagram, Facebook y Google Maps son enlaces normales. Si los abre, esas webs pueden instalar sus propias cookies.</p>
<h2>Cómo gestionar las cookies</h2>
<p>Puede ver y borrar las cookies desde los ajustes de privacidad de su navegador (Chrome, Firefox, Safari o Edge).</p>`);

F['sitemap.xml'] = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n<url><loc>' + URL + '</loc><lastmod>2026-12-10</lastmod></url>\n' + ['empresas.html', 'tarifas.html', 'aeropuerto.html', 'taxi-la-felguera.html', 'taxi-sama.html'].map(function (p) { return '<url><loc>' + URL + p + '</loc><lastmod>2026-12-10</lastmod></url>\n'; }).join('') + '</urlset>\n';

F['app.js'] = `(function () {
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
`;

F['style.css'] = `@font-face{font-family:"Barlow";src:url(barlow-400.woff2) format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Barlow";src:url(barlow-600.woff2) format("woff2");font-weight:600;font-display:swap}
@font-face{font-family:"Barlow Condensed";src:url(barlowc-600.woff2) format("woff2");font-weight:600;font-display:swap}
:root{--azul:#297cc2;--azul-osc:#1f67a6;--marino:#12355b;--amarillo:#fce700;--texto:#1d2b3a;--gris:#566577;--linea:#dde5ee;--fondo:#f4f7fa;--blanco:#fff;--r:12px;--ancho:1160px;
--f:"Barlow",system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;--fc:"Barlow Condensed","Arial Narrow",Arial,sans-serif}
*,*:before,*:after{box-sizing:border-box;margin:0;padding:0}
html{-webkit-text-size-adjust:100%;text-size-adjust:100%;scroll-behavior:smooth;scroll-padding-top:90px}
body{font-family:var(--f);font-size:1.0625rem;line-height:1.6;color:var(--texto);background:var(--blanco);-webkit-font-smoothing:antialiased;overflow-x:hidden}
img{display:block;max-width:100%;height:auto}
a{color:var(--azul-osc)}
a:hover{color:var(--marino)}
:focus-visible{outline:3px solid var(--azul);outline-offset:3px;border-radius:4px}
.wrap{width:100%;max-width:var(--ancho);margin:0 auto;padding:0 clamp(18px,4vw,32px)}
.estrecho{max-width:860px}
.saltar{position:absolute;left:-9999px;top:8px;z-index:300;background:var(--marino);color:#fff;padding:10px 16px}
.saltar:focus{left:8px}
h1,h2,h3{color:var(--marino);font-weight:600;line-height:1.15;letter-spacing:-.01em}
h1{font-size:clamp(2.1rem,4.4vw,3.2rem);letter-spacing:-.025em}
h2{font-size:clamp(1.75rem,3.4vw,2.4rem)}
h3{font-size:1.2rem}
.i{width:24px;height:24px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:0 24px;border-radius:10px;font:600 1.05rem/1 var(--f);text-decoration:none;border:1.5px solid transparent;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background-color .2s,border-color .2s,color .2s,box-shadow .2s}
.btn .i{width:20px;height:20px;stroke-width:2.2}
.btn-prim{background:var(--azul);color:#fff}
.btn-prim:hover{background:var(--azul-osc);color:#fff;box-shadow:0 6px 18px -8px rgba(18,53,91,.6)}
.btn-sec{background:#fff;color:var(--marino);border-color:#c5d3e2}
.btn-sec:hover{border-color:var(--marino);color:var(--marino)}
.btn-xl{min-height:56px;font-size:1.12rem;padding:0 28px}
.franja{background:var(--marino);color:#d4e2f0;font-size:.85rem}
.franja .wrap{display:flex;justify-content:space-between;gap:16px;padding-top:7px;padding-bottom:7px}
.franja a{color:#fff;text-decoration:none}
.franja a:hover{text-decoration:underline;color:#fff}
.cab{position:sticky;top:0;z-index:100;background:rgba(255,255,255,.96);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-bottom:1px solid var(--linea)}
.cab .wrap{display:flex;align-items:center;justify-content:space-between;gap:24px;height:76px}
.logo{display:flex;align-items:center;gap:12px;text-decoration:none;color:var(--marino)}
.logo b{display:grid;place-items:center;width:44px;height:44px;border-radius:10px;background:var(--azul);color:#fff;font:600 1.15rem/1 var(--f);position:relative}
.logo b:after{content:"";position:absolute;left:8px;right:8px;bottom:6px;height:3px;border-radius:2px;background:var(--amarillo)}
.logo span{display:flex;flex-direction:column;font-weight:600;font-size:1.12rem;line-height:1.1}
.logo small{font-weight:400;font-size:.8rem;color:var(--gris)}
.menu{display:flex;gap:30px}
.menu a{color:var(--texto);text-decoration:none;font-weight:600;font-size:.98rem;padding:6px 0;border-bottom:2px solid transparent;transition:border-color .2s,color .2s}
.menu a:hover,.menu a[aria-current]{color:var(--azul-osc);border-color:var(--azul)}
.btn-cab{min-height:44px;padding:0 18px}
.hero{background:linear-gradient(180deg,var(--fondo),#fff);padding:clamp(40px,7vw,88px) 0 clamp(48px,7vw,88px);border-bottom:1px solid var(--linea)}
.hero .wrap{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:clamp(32px,5vw,64px);align-items:center}
.hero-int .wrap{grid-template-columns:minmax(0,1fr)}
.hero-int .hero-txt{max-width:760px}
.desde{display:inline-flex;align-items:center;gap:10px;font-weight:600;color:var(--azul-osc);margin-bottom:18px}
.desde:before{content:"";width:28px;height:3px;border-radius:2px;background:var(--amarillo)}
.lead{font-size:clamp(1.08rem,1.6vw,1.22rem);color:var(--gris);margin-top:18px;max-width:34em}
.acciones{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}
.hero-foto{position:relative;isolation:isolate}
.hero-foto img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:16px;box-shadow:0 30px 60px -30px rgba(18,53,91,.45);background:#dfe7ef}
.hero-foto:before{content:"";position:absolute;left:-14px;bottom:-14px;width:40%;height:40%;border-radius:16px;background:var(--amarillo);z-index:-1}
.js .hero-txt>*,.js .hero-foto{opacity:0;transform:translateY(12px)}
.listo .hero-txt>*,.listo .hero-foto{opacity:1;transform:none;transition:opacity .7s ease,transform .7s ease}
.listo .hero-txt>:nth-child(2){transition-delay:.06s}.listo .hero-txt>:nth-child(3){transition-delay:.12s}.listo .hero-txt>:nth-child(4){transition-delay:.18s}.listo .hero-foto{transition-delay:.15s}
.datos{border-bottom:1px solid var(--linea)}
.datos .wrap{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}
.datos .wrap>div{padding:28px 24px;border-left:1px solid var(--linea)}
.datos .wrap>div:first-child{border-left:0;padding-left:0}
.datos strong{display:block;font:600 2.6rem/1 var(--fc);color:var(--azul-osc)}
.datos span{display:block;margin-top:6px;color:var(--gris);font-size:.95rem}
.sec{padding:clamp(56px,8vw,96px) 0}
.sec-gris{background:var(--fondo)}
.titulo{margin-bottom:36px;max-width:40em}
.titulo p{color:var(--gris);margin-top:10px;font-size:1.08rem}
.servicios{list-style:none;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 48px}
.servicios li{display:flex;gap:18px;padding:24px 0;border-top:1px solid var(--linea)}
.servicios li>.i{width:44px;height:44px;padding:10px;border-radius:10px;background:#e6f0fa;color:var(--azul-osc)}
.servicios p{color:var(--gris);margin-top:4px}
.cobertura{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(32px,5vw,56px);align-items:start}
.zonas{list-style:none;display:flex;flex-wrap:wrap;gap:8px}
.zonas li{background:#fff;border:1px solid var(--linea);border-radius:8px;padding:8px 14px;font-weight:600;font-size:.97rem}
.zonas .zona-mas{background:var(--marino);border-color:var(--marino);color:#fff}
.parada{display:flex;gap:14px;margin-top:28px;padding:20px;background:#fff;border:1px solid var(--linea);border-radius:var(--r)}
.parada>.i{color:var(--azul-osc);margin-top:2px}
.parada p{color:var(--gris)}
.parada a{font-weight:600}
.mapa{position:relative;aspect-ratio:4/3;border-radius:var(--r);overflow:hidden;border:1px solid var(--linea);background:linear-gradient(135deg,#e7eef5 25%,transparent 25%) 0 0/24px 24px,linear-gradient(225deg,#e7eef5 25%,transparent 25%) 0 0/24px 24px,#eef3f8}
.mapa iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.mapa-aviso{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:24px}
.mapa-aviso>.i{width:40px;height:40px;color:var(--azul-osc)}
.mapa-aviso p{max-width:22em;color:var(--gris);font-size:.95rem}
.opiniones{padding-top:0;padding-bottom:0}
.opiniones .wrap{padding-top:clamp(40px,6vw,64px);padding-bottom:clamp(40px,6vw,64px)}
.opi{display:flex;align-items:center;gap:22px;padding:28px 32px;border:1px solid var(--linea);border-radius:16px}
.opi>.i{width:52px;height:52px;padding:12px;border-radius:50%;background:#fff8c2;color:#8a7300;fill:var(--amarillo)}
.opi div{flex:1}
.opi p{color:var(--gris);margin-top:4px}
.faq details{border-bottom:1px solid var(--linea)}
.faq details:first-child{border-top:1px solid var(--linea)}
.faq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:18px;padding:20px 0;font-weight:600;font-size:1.1rem;color:var(--marino)}
.faq summary::-webkit-details-marker{display:none}
.faq summary:after{content:"";flex:none;width:10px;height:10px;border-right:2px solid var(--azul);border-bottom:2px solid var(--azul);transform:rotate(45deg) translateY(-3px);transition:transform .25s}
.faq details[open] summary:after{transform:rotate(-135deg)}
.faq summary:hover{color:var(--azul-osc)}
.resp{overflow:hidden}
.resp p{padding-bottom:20px;color:var(--gris);max-width:40em}
.pasos{list-style:none;counter-reset:p;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px}
.pasos li{counter-increment:p;background:#fff;border:1px solid var(--linea);border-radius:var(--r);padding:26px}
.pasos li:before{content:counter(p);display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:var(--marino);color:#fff;font-weight:600;margin-bottom:14px}
.pasos p{color:var(--gris);margin-top:6px}
.contacto{background:var(--marino);color:#d4e2f0;padding:clamp(48px,7vw,80px) 0}
.contacto .wrap{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:24px}
.contacto h2{color:#fff}
.contacto p{margin-top:6px}
.contacto a{color:#fff}
.contacto-acc{text-align:right}
.tel-grande{display:inline-block;font:600 clamp(2.6rem,7vw,4.2rem)/1 var(--fc);color:#fff;text-decoration:none;border-bottom:4px solid var(--amarillo);padding-bottom:4px}
.tel-grande:hover{color:var(--amarillo)}
footer{background:#0d2742;color:#a9bdd2;padding:56px 0 110px;font-size:.95rem}
.pie{display:grid;grid-template-columns:minmax(0,1.4fr) repeat(4,minmax(0,1fr));gap:28px}
.pie p{margin-top:14px;max-width:24em}
footer h2{font-size:1rem;color:#fff;margin-bottom:12px}
footer ul{list-style:none}
footer li{margin-bottom:6px}
footer a{color:#e2ecf6;text-decoration:none}
footer a:hover{color:var(--amarillo);text-decoration:underline}
.logo-claro,.logo-claro small{color:#fff}
.logo-claro small{opacity:.7}
.legal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;margin-top:40px;padding-top:20px;border-top:1px solid #23425f;font-size:.88rem}
.legal nav{display:flex;flex-wrap:wrap;gap:18px}
.barra-movil{display:none}
.doc{padding:clamp(40px,6vw,72px) 0 clamp(56px,8vw,96px)}
.doc h1{font-size:clamp(2rem,4.5vw,2.8rem)}
.doc .act{color:var(--gris);font-size:.92rem;margin:6px 0 28px}
.doc h2{font-size:1.35rem;margin:32px 0 10px}
.doc p+p{margin-top:10px}
.doc table{width:100%;border-collapse:collapse;margin:8px 0;font-size:.98rem}
.doc th,.doc td{border:1px solid var(--linea);padding:10px 12px;text-align:left;vertical-align:top}
.doc th{background:var(--fondo);width:32%;font-weight:600}
.pendiente{background:#fef9c3;border-bottom:2px dashed #ca8a04;padding:0 4px;font-weight:600}
.plano{background:#fff;border:1px solid var(--linea);border-radius:18px;box-shadow:0 30px 60px -36px rgba(15,44,76,.35);padding:16px 16px 12px}
.plano-cab{display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:.88rem;color:var(--gris);padding:2px 6px 10px;border-bottom:1px solid #eef2f6}
.vivo{display:flex;align-items:center;gap:8px;font-weight:600;color:var(--marino)}.vivo i{width:8px;height:8px;border-radius:50%;background:#22c55e;box-shadow:0 0 0 4px rgba(34,197,94,.2)}
.plano svg{display:block;width:100%;height:auto}.rio{fill:none;stroke:#e6f0fa;stroke-width:30;stroke-linecap:round}.calle{fill:none;stroke:#eef2f6;stroke-width:3}
.lin{fill:none;stroke:var(--azul);stroke-width:6;stroke-linecap:round;stroke-linejoin:round}.lin3{fill:none;stroke:var(--azul);stroke-width:3.5;stroke-linecap:round;stroke-linejoin:round;opacity:.55}.leyenda .esq{margin-left:auto;font-style:italic}
.lin2{fill:none;stroke:#c9a800;stroke-width:3;stroke-dasharray:6 8;stroke-linecap:round}
.est circle{fill:#fff;stroke:var(--marino);stroke-width:3.5}.est text{font:600 15px var(--f);fill:var(--marino);paint-order:stroke;stroke:var(--blanco);stroke-width:4px;stroke-linejoin:round}.est .p{fill:var(--azul);stroke:#fff;stroke-width:4}.est .aero{fill:var(--amarillo)}
.taxi{fill:var(--amarillo);stroke:var(--marino);stroke-width:2.5}
.leyenda{display:flex;flex-wrap:wrap;gap:8px 18px;font-size:.82rem;color:var(--gris);padding:10px 6px 2px;border-top:1px solid #eef2f6}.leyenda span{display:flex;align-items:center;gap:6px}.leyenda i{width:16px;height:4px;border-radius:2px;background:var(--azul)}.leyenda i.d{background:repeating-linear-gradient(90deg,#c9a800 0 5px,transparent 5px 9px)}.leyenda i.pp{width:10px;height:10px;border-radius:50%}
.confianza{display:flex;flex-wrap:wrap;gap:10px 22px;margin-top:28px;padding-top:22px;border-top:1px solid var(--linea);list-style:none;font-size:.93rem;color:#4b5d70}
.confianza li{display:flex;align-items:center;gap:8px}.confianza .i{width:18px;height:18px;stroke:var(--azul);stroke-width:2.6}
.nosotros{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:12px 56px;align-items:start}.nosotros .titulo{margin:0}
.nos-txt p{color:var(--gris)}.nos-txt p+p{margin-top:12px}
.cifras{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:36px;border-top:1px solid var(--linea)}
.cifras div{padding:24px 24px 0;border-left:1px solid var(--linea)}.cifras div:first-child{border-left:0;padding-left:0}
.cifras dt{color:var(--gris);font-size:.92rem}.cifras dd{font:600 2.6rem/1.1 var(--fc);color:var(--azul-osc)}
.aparece{opacity:0;transform:translateY(10px)}
.aparece.visto{opacity:1;transform:none;transition:opacity .6s ease,transform .6s ease}
@media (max-width:980px){
 .menu{display:none}
 .hero .wrap,.cobertura,.nosotros{grid-template-columns:minmax(0,1fr)}
 .plano{max-width:620px}
 .hero-foto{max-width:640px}
 .pie{grid-template-columns:1fr 1fr 1fr}
 .pie>div:first-child{grid-column:1/-1}
}
@media (max-width:700px){
 body{font-size:1rem}
 .franja-d{display:none}
 .btn-cab{width:46px;padding:0;font-size:0;gap:0}
 .cifras{grid-template-columns:1fr}
 .cifras div{border-left:0;border-top:1px solid var(--linea);padding:16px 0}
 .cifras div:first-child{border-top:0}
 h1{font-size:2.1rem}
 .cab .wrap{height:66px}
 .acciones .btn{flex:1 1 100%}
 .hero-foto:before{left:-8px;bottom:-8px}
 .datos .wrap{grid-template-columns:1fr}
 .datos .wrap>div{border-left:0;border-top:1px solid var(--linea);padding:18px 0}
 .datos .wrap>div:first-child{border-top:0}
 .servicios,.pasos{grid-template-columns:minmax(0,1fr)}
 .opi{flex-direction:column;align-items:flex-start;padding:24px}
 .opi .btn{width:100%}
 .contacto-acc{text-align:left}
 .pie{grid-template-columns:1fr}
 .doc th{width:40%}
 .barra-movil{display:flex;position:fixed;z-index:200;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));min-height:56px;box-shadow:0 12px 28px -10px rgba(0,0,0,.5);transform:translateY(160%);transition:transform .3s ease}
 .barra-movil.ver{transform:none}
}
@media (prefers-color-scheme:dark){
 :root{--blanco:#0f1a28;--fondo:#132338;--linea:#24384f;--texto:#d9e4ef;--gris:#9fb2c6;--marino:#eaf2fa;--azul-osc:#7fb8ec}
 .cab{background:rgba(15,26,40,.94)}
 .hero{background:linear-gradient(180deg,#132338,#0f1a28)}
 .btn-sec,.zonas li,.parada,.pasos li,.plano,.opi{background:#15253a;border-color:#2a4058}
 .btn-sec{color:#eaf2fa}
 .btn-sec:hover{border-color:#eaf2fa;color:#fff}
 .franja,.contacto{background:#0a1522}
 footer{background:#08111c}
 .zonas .zona-mas,.pasos li:before{background:var(--azul);border-color:var(--azul)}
 .servicios li>.i{background:#1a3350}
 .opi>.i{background:#3a3410}
 .mapa{background:#15253a}
 .calle{stroke:#1d3047}.est circle{fill:#0f1a28}.est .p{stroke:#0f1a28}
 .doc th{background:#15253a}
 .pendiente{background:#4a4210;color:#fff}
 a{color:#7fb8ec}
}
@media (prefers-reduced-motion:reduce){
 *,*:before,*:after{transition:none!important;animation:none!important;scroll-behavior:auto!important}
 .js .hero-txt>*,.js .hero-foto,.aparece{opacity:1;transform:none}
}
@media print{.cab,.franja,.barra-movil,.mapa{display:none}}
`;

if (typeof window === 'undefined') {
 var fs = require('fs');
 Object.keys(F).forEach(function (n) { fs.writeFileSync((process.env.OUT || '/home/claude/rtl/') + n, F[n]); });
 console.log(Object.keys(F).map(function (n) { return n + ':' + F[n].length; }).join(' '));
} else {
 window.__F = F;
}
