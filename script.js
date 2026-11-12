/* ============================================================
   Justicia 360° — Centro de Conciliación Extrajudicial
   ============================================================ */

/* Formulario: arma el mensaje y abre WhatsApp directo al número del centro */
var WHATSAPP = "51929762341";
var form = document.getElementById("f");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  var ok = true;
  var primeroVacio = null;

  form.querySelectorAll("[required]").forEach(function (el) {
    var vacio = !el.value.trim();
    el.classList.toggle("invalid", vacio);
    el.setAttribute("aria-invalid", vacio ? "true" : "false");
    if (vacio && !primeroVacio) { primeroVacio = el; ok = false; }
  });

  if (!ok) { primeroVacio.focus(); return; }

  var msg = [
    "Hola, Justicia 360°. Quisiera solicitar una consulta de conciliación.",
    "",
    "Nombres y apellidos: " + form.nombre.value.trim(),
    "Teléfono o correo: " + form.contacto.value.trim(),
    "Tipo de conflicto: " + form.tipo.value,
    "Resumen: " + form.detalle.value.trim()
  ].join("\n");

  document.getElementById("ok").classList.add("show");
  window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  form.reset();
});

/* Quita el marcado de error en cuanto el usuario escribe */
form.addEventListener("input", function (e) {
  var el = e.target;
  if (el.classList.contains("invalid") && el.value.trim()) {
    el.classList.remove("invalid");
    el.removeAttribute("aria-invalid");
  }
});

/* Cabecera fija: transparente sobre el hero, sólida al desplazarse */
var header = document.querySelector("header.top");

function syncHeader() {
  header.classList.toggle("solid", window.scrollY > 24);
  document.documentElement.style.setProperty("--header-h", header.offsetHeight + "px");
}
window.addEventListener("scroll", syncHeader, { passive: true });
window.addEventListener("resize", syncHeader);
window.addEventListener("load", syncHeader);
syncHeader();

/* Animación de aparición al hacer scroll */
(function () {
  var sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (sinMovimiento || !("IntersectionObserver" in window)) return;

  var items = document.querySelectorAll(
    "main section h2, main section .kicker, main section .intro, .service, ol.steps li, .faq details, .contact > *"
  );
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.15 });

  items.forEach(function (el) {
    var hermanos = Array.prototype.indexOf.call(el.parentNode.children, el);
    el.style.transitionDelay = (hermanos % 4) * 80 + "ms";
    el.classList.add("reveal");
    io.observe(el);
  });
})();

/* Menú del celular: abre y cierra con el botón ☰ */
(function () {
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  if (!btn || !menu) return;
  function cerrar() { menu.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'Abrir menú'); }
  btn.addEventListener('click', function () {
    var abierto = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    btn.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
  });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') cerrar(); });
  window.addEventListener('resize', function () { if (window.innerWidth > 760) cerrar(); });
})();

/* Celular: la barra se esconde al bajar y vuelve al subir, para no tapar el contenido */
(function () {
  var barra = document.querySelector('header.top');
  var menu = document.getElementById('menu');
  var ultimo = window.scrollY;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    var abierto = menu && menu.classList.contains('open');
    if (window.innerWidth <= 760 && !abierto && y > 120 && y > ultimo + 6) {
      barra.classList.add('hide');
    } else if (y < ultimo - 6 || y <= 120 || abierto) {
      barra.classList.remove('hide');
    }
    ultimo = y;
  }, { passive: true });
})();