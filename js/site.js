/* Alight Spa — interacción compartida: idioma EN/ES y menú móvil */

(function () {
  // Idioma: inglés por defecto, español con html.es. Se recuerda la elección.
  var saved = null;
  try { saved = localStorage.getItem('alight-lang'); } catch (e) {}
  if (saved === 'es') document.documentElement.classList.add('es');

  function refreshToggles() {
    var es = document.documentElement.classList.contains('es');
    document.querySelectorAll('.lang-toggle').forEach(function (b) {
      b.textContent = es ? 'English' : 'Español';
      b.setAttribute('aria-label', es ? 'Switch to English' : 'Cambiar a español');
    });
    document.documentElement.lang = es ? 'es' : 'en';
  }

  document.addEventListener('click', function (ev) {
    if (ev.target.closest('.lang-toggle')) {
      document.documentElement.classList.toggle('es');
      try {
        localStorage.setItem('alight-lang',
          document.documentElement.classList.contains('es') ? 'es' : 'en');
      } catch (e) {}
      refreshToggles();
    }
    if (ev.target.closest('.nav-toggle')) {
      var nav = document.querySelector('.nav');
      if (nav) nav.classList.toggle('open');
    }
  });

  document.addEventListener('DOMContentLoaded', refreshToggles);
})();
