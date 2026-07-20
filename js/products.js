/* Alight Spa — catálogo de la tienda.
   Los 9 productos Dermalogica reales del sitio actual, con textos de venta
   en inglés y español. Las categorías alimentan los filtros de store.html
   y product.html pinta la ficha leyendo ?p=<slug>. */

var CATALOG = [
  {
    slug: 'precleanse',
    name: 'Precleanse',
    price: 49,
    cat: 'cleansers',
    catLabel: { en: 'Cleansers', es: 'Limpiadores' },
    short: {
      en: 'Deep-cleansing oil that melts away makeup, sunscreen and pollution — the first step of the double cleanse.',
      es: 'Aceite limpiador que disuelve maquillaje, protector solar y contaminación: el primer paso de la doble limpieza.'
    },
    benefits: {
      en: ['Dissolves oil-based impurities without stripping the skin', 'Prepares skin for your regular cleanser', 'Suitable for all skin conditions, even oily'],
      es: ['Disuelve impurezas grasas sin resecar la piel', 'Prepara la piel para tu limpiador habitual', 'Apto para todo tipo de piel, incluso grasa']
    },
    use: {
      en: 'Apply to dry skin, massage in circles, add water to emulsify and rinse. Follow with your cleanser.',
      es: 'Aplica sobre piel seca, masajea en círculos, añade agua para emulsionar y aclara. Continúa con tu limpiador.'
    }
  },
  {
    slug: 'skin-resurfacing-cleanser',
    name: 'Skin Resurfacing Cleanser',
    price: 48,
    cat: 'cleansers',
    catLabel: { en: 'Cleansers', es: 'Limpiadores' },
    short: {
      en: 'Dual-action exfoliating cleanser with lactic acid that smooths and brightens while it cleans.',
      es: 'Limpiador exfoliante de doble acción con ácido láctico: alisa e ilumina mientras limpia.'
    },
    benefits: {
      en: ['Gently exfoliates with lactic acid', 'Evens skin tone and softens texture', 'Ideal for skin showing first signs of aging'],
      es: ['Exfolia suavemente con ácido láctico', 'Unifica el tono y suaviza la textura', 'Ideal para pieles con primeros signos de edad']
    },
    use: {
      en: 'Massage over damp face and neck, avoiding the eye area. Rinse thoroughly. Use morning and night.',
      es: 'Masajea sobre rostro y cuello húmedos evitando el contorno de ojos. Aclara bien. Úsalo mañana y noche.'
    }
  },
  {
    slug: 'rapid-reveal-peel',
    name: 'Rapid Reveal Peel',
    price: 79,
    cat: 'serums',
    catLabel: { en: 'Serums & Treatment', es: 'Sérums y tratamiento' },
    short: {
      en: 'Professional-grade at-home peel with AHAs and pumpkin enzyme for maximum radiance.',
      es: 'Peeling de nivel profesional para casa, con AHAs y enzima de calabaza para un brillo máximo.'
    },
    benefits: {
      en: ['Reveals brighter, smoother skin in minutes', 'Weekly boost between spa treatments', '10 single-dose tubes'],
      es: ['Piel más luminosa y lisa en minutos', 'Refuerzo semanal entre tratamientos de spa', '10 monodosis']
    },
    use: {
      en: 'Once a week, apply one tube to clean skin, leave 3–5 minutes and rinse.',
      es: 'Una vez por semana, aplica una monodosis sobre piel limpia, deja actuar 3–5 minutos y aclara.'
    }
  },
  {
    slug: 'redness-relief-essence',
    name: 'Redness Relief Essence',
    price: 52,
    cat: 'serums',
    catLabel: { en: 'Serums & Treatment', es: 'Sérums y tratamiento' },
    short: {
      en: 'Calming toning essence that soothes sensitive, redness-prone skin and strengthens its barrier.',
      es: 'Esencia calmante que alivia las pieles sensibles con rojeces y refuerza su barrera.'
    },
    benefits: {
      en: ['Instantly cools and comforts', 'Reduces the look of redness over time', 'Alcohol-free, fragrance-free'],
      es: ['Refresca y reconforta al instante', 'Reduce las rojeces con el uso continuado', 'Sin alcohol y sin perfume']
    },
    use: {
      en: 'After cleansing, press into skin with palms, morning and night, before your serum.',
      es: 'Tras la limpieza, aplícala presionando con las palmas, mañana y noche, antes del sérum.'
    }
  },
  {
    slug: 'age-bright-clearing-serum',
    name: 'AGE Bright Clearing Serum',
    price: 77,
    cat: 'serums',
    catLabel: { en: 'Serums & Treatment', es: 'Sérums y tratamiento' },
    short: {
      en: 'Two-in-one serum that clears breakouts and reduces visible signs of aging with salicylic acid.',
      es: 'Sérum dos en uno: trata los brotes y reduce los signos de edad con ácido salicílico.'
    },
    benefits: {
      en: ['Clears and helps prevent breakouts', 'Brightens post-blemish marks', 'Hydrates while it treats'],
      es: ['Elimina y ayuda a prevenir brotes', 'Atenúa las marcas posteriores', 'Hidrata mientras trata']
    },
    use: {
      en: 'Apply a thin layer over clean skin morning and night, alone or under moisturizer.',
      es: 'Aplica una capa fina sobre la piel limpia mañana y noche, solo o bajo tu crema.'
    }
  },
  {
    slug: 'phyto-nature-firming-serum',
    name: 'Phyto Nature Firming Serum',
    price: 155,
    cat: 'serums',
    catLabel: { en: 'Serums & Treatment', es: 'Sérums y tratamiento' },
    short: {
      en: 'Our most advanced dual-phase serum: lifts, firms and revitalizes mature skin from day one.',
      es: 'Nuestro sérum bifásico más avanzado: reafirma, tensa y revitaliza la piel madura desde el primer día.'
    },
    benefits: {
      en: ['Visibly firms and lifts', 'Reduces fine lines and wrinkles', 'Doubles skin’s hyaluronic acid in the first hour'],
      es: ['Reafirma y tensa visiblemente', 'Reduce líneas y arrugas', 'Duplica el ácido hialurónico de la piel en la primera hora']
    },
    use: {
      en: 'Shake to activate both phases. Apply morning and night before moisturizer.',
      es: 'Agita para activar las dos fases. Aplica mañana y noche antes de la crema.'
    }
  },
  {
    slug: 'age-reversal-eye-complex',
    name: 'Age Reversal Eye Complex',
    price: 79,
    cat: 'eyes',
    catLabel: { en: 'Eye Care', es: 'Contorno de ojos' },
    short: {
      en: 'Retinol eye cream that smooths fine lines, wrinkles and uneven tone around the eyes.',
      es: 'Contorno de ojos con retinol que alisa líneas, arrugas y tono irregular alrededor de los ojos.'
    },
    benefits: {
      en: ['Microencapsulated retinol, gentle on the eye area', 'Firms and brightens', 'Softens crow’s feet over time'],
      es: ['Retinol microencapsulado, suave con el contorno', 'Reafirma e ilumina', 'Suaviza las patas de gallo con el uso']
    },
    use: {
      en: 'Pat a small amount around the eye area nightly. Use SPF during the day.',
      es: 'Aplica una pequeña cantidad alrededor del ojo cada noche. Usa protección solar de día.'
    }
  },
  {
    slug: 'multivitamin-power-firm',
    name: 'Multivitamin Power Firm',
    price: 69,
    cat: 'eyes',
    catLabel: { en: 'Eye Care', es: 'Contorno de ojos' },
    short: {
      en: 'Vitamin-packed firming complex for the delicate eye zone, with antioxidant protection.',
      es: 'Complejo reafirmante cargado de vitaminas para la delicada zona del ojo, con protección antioxidante.'
    },
    benefits: {
      en: ['Firms with vitamins A, C and E', 'Shields against environmental damage', 'Smooths fine dehydration lines'],
      es: ['Reafirma con vitaminas A, C y E', 'Protege del daño ambiental', 'Alisa las líneas de deshidratación']
    },
    use: {
      en: 'Gently pat around the eyes morning and night.',
      es: 'Aplica con suaves toques alrededor de los ojos, mañana y noche.'
    }
  },
  {
    slug: 'stress-positive-eye-lift',
    name: 'Stress Positive Eye Lift',
    price: 76,
    cat: 'eyes',
    catLabel: { en: 'Eye Care', es: 'Contorno de ojos' },
    short: {
      en: 'Cooling masque-in-treatment that de-puffs, brightens dark circles and lifts tired eyes.',
      es: 'Tratamiento-mascarilla efecto frío: reduce bolsas, ilumina ojeras y despierta la mirada cansada.'
    },
    benefits: {
      en: ['Instantly cools and de-puffs', 'Brightens the look of dark circles', 'Use as cream or 3-minute masque'],
      es: ['Refresca y deshincha al instante', 'Ilumina las ojeras', 'Úsalo como crema o mascarilla de 3 minutos']
    },
    use: {
      en: 'Apply with the cooling applicator around the eyes; leave on, or rinse after 3–5 minutes as a masque.',
      es: 'Aplica con el aplicador frío alrededor de los ojos; déjalo puesto o aclara a los 3–5 minutos como mascarilla.'
    }
  }
];

/* Pinta la cuadrícula de la tienda (store.html) */
function renderStore(filter) {
  var grid = document.getElementById('store-grid');
  if (!grid) return;
  var es = document.documentElement.classList.contains('es');
  var items = CATALOG.filter(function (p) { return filter === 'all' || p.cat === filter; });
  grid.innerHTML = items.map(function (p) {
    return '<a class="product" href="product.html?p=' + p.slug + '">' +
      '<div class="ph">' + p.name + '</div>' +
      '<div class="info">' +
        '<div class="name">' + p.name + '</div>' +
        '<div class="cat">' + (es ? p.catLabel.es : p.catLabel.en) + '</div>' +
        '<div class="price">$' + p.price.toFixed(2) + '</div>' +
      '</div></a>';
  }).join('');
}

/* Pinta la ficha (product.html?p=slug) */
function renderProduct() {
  var host = document.getElementById('pdp-host');
  if (!host) return;
  var slug = new URLSearchParams(location.search).get('p') || CATALOG[0].slug;
  var p = CATALOG.find(function (x) { return x.slug === slug; }) || CATALOG[0];
  var monthly = (p.price * 0.85).toFixed(2);

  function bi(en, es) { return '<span class="t-en">' + en + '</span><span class="t-es">' + es + '</span>'; }

  var related = CATALOG.filter(function (x) { return x.cat === p.cat && x.slug !== p.slug; }).slice(0, 3);

  host.innerHTML =
    '<div class="pdp wrap">' +
      '<div class="ph">' + p.name + '</div>' +
      '<div>' +
        '<span class="kicker">Dermalogica · ' + bi(p.catLabel.en, p.catLabel.es) + '</span>' +
        '<h1>' + p.name + '</h1>' +
        '<div class="price">$' + p.price.toFixed(2) + '</div>' +
        '<p>' + bi(p.short.en, p.short.es) + '</p>' +
        '<ul class="benefits">' + p.benefits.en.map(function (b, i) {
          return '<li>' + bi(b, p.benefits.es[i]) + '</li>';
        }).join('') + '</ul>' +
        '<div class="sub-offer">' + bi(
          '<b>Subscribe & save 15%</b> — $' + monthly + ' every 2 months, cancel anytime.',
          '<b>Suscríbete y ahorra un 15%</b> — $' + monthly + ' cada 2 meses, cancela cuando quieras.') +
        '</div>' +
        '<p><a class="btn" href="#">' + bi('Add to cart', 'Añadir al carrito') + '</a></p>' +
        '<div class="row-detail"><b>' + bi('How to use', 'Modo de uso') + '</b>' + bi(p.use.en, p.use.es) + '</div>' +
        '<div class="row-detail"><b>' + bi('Shipping & returns', 'Envíos y devoluciones') + '</b>' +
          bi('Free US shipping over $75. Unopened returns within 30 days.',
             'Envío gratis en EE. UU. a partir de $75. Devoluciones de productos sin abrir en 30 días.') +
        '</div>' +
      '</div>' +
    '</div>' +
    (related.length ?
      '<div class="wrap" style="padding-bottom:70px">' +
        '<h2>' + bi('Pairs well with', 'Combina con') + '</h2>' +
        '<div class="products">' + related.map(function (r) {
          return '<a class="product" href="product.html?p=' + r.slug + '">' +
            '<div class="ph">' + r.name + '</div>' +
            '<div class="info"><div class="name">' + r.name + '</div>' +
            '<div class="price">$' + r.price.toFixed(2) + '</div></div></a>';
        }).join('') + '</div></div>' : '');

  document.title = p.name + ' — Alight Spa';
}

document.addEventListener('DOMContentLoaded', function () {
  renderProduct();
  var grid = document.getElementById('store-grid');
  if (grid) {
    renderStore('all');
    document.querySelectorAll('.filters button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.filters button').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        renderStore(btn.dataset.cat);
      });
    });
    // repinta al cambiar de idioma para traducir las categorías
    document.addEventListener('click', function (ev) {
      if (ev.target.closest('.lang-toggle')) {
        var active = document.querySelector('.filters button.active');
        renderStore(active ? active.dataset.cat : 'all');
      }
    });
  }
});
