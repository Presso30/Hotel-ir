const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');
const year = document.getElementById('year');

const WA_TEMPLATES = {
  standard_dates: 'Bonjour [NOM_HOTEL], je souhaite reserver une chambre Standard du [DATES] a [DATES]. Merci.',
  deluxe_dates: 'Bonjour [NOM_HOTEL], je souhaite reserver une chambre Deluxe du [DATES] a [DATES]. Merci.',
  suite_dates: 'Bonjour [NOM_HOTEL], je souhaite reserver la Suite Signature du [DATES] a [DATES]. Merci.',
  availability: 'Bonjour [NOM_HOTEL], avez-vous des disponibilites pour [DATES] ? Merci.',
  best_price: 'Bonjour [NOM_HOTEL], quel est votre meilleur tarif pour [DATES] ? Merci.',
  family: 'Bonjour [NOM_HOTEL], nous voyageons a deux adultes + enfants pour [DATES]. Quelles options conseillez-vous ?',
  parking: 'Bonjour [NOM_HOTEL], proposez-vous un parking pour [DATES] ? Merci.',
  late_arrival: 'Bonjour [NOM_HOTEL], nous arrivons tard le [DATES]. Est-ce possible ?',
  corporate: 'Bonjour [NOM_HOTEL], je souhaite un devis corporate pour [DATES]. Merci.',
  dining: 'Bonjour [NOM_HOTEL], je souhaite reserver une table au restaurant pour [DATES].'
};

function applyTemplate(text, vars) {
  return text.replace(/\[([A-Z_]+)\]/g, (_, key) => {
    if (vars[key]) return vars[key];
    return `[${key}]`;
  });
}

function buildWaUrl(templateKey, vars, waNumber) {
  const template = WA_TEMPLATES[templateKey] || WA_TEMPLATES.availability;
  const message = applyTemplate(template, vars);
  return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
}

function replacePlaceholders(root, map) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  textNodes.forEach((node) => {
    let value = node.nodeValue;
    Object.keys(map).forEach((key) => {
      value = value.split(key).join(map[key]);
    });
    node.nodeValue = value;
  });

  const elements = root.querySelectorAll('*');
  elements.forEach((el) => {
    [...el.attributes].forEach((attr) => {
      let value = attr.value;
      Object.keys(map).forEach((key) => {
        value = value.split(key).join(map[key]);
      });
      if (value !== attr.value) {
        el.setAttribute(attr.name, value);
      }
    });
  });

  const jsonLd = root.querySelectorAll('script[type="application/ld+json"]');
  jsonLd.forEach((script) => {
    let value = script.textContent;
    Object.keys(map).forEach((key) => {
      value = value.split(key).join(map[key]);
    });
    script.textContent = value;
  });
}

function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  const map = {
    'index.html': 'home',
    'rooms.html': 'rooms',
    'dining.html': 'dining',
    'contact.html': 'contact',
    'blog.html': 'blog'
  };
  const key = map[path];
  if (!key) return;
  const link = document.querySelector(`[data-nav="${key}"]`);
  if (link) link.classList.add('is-active');
}

function setupNavToggle() {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.site-nav');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }
}

function setupReveal() {
  const revealElements = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }
}

function setupWaButtons(site, map) {
  const waNumber = site?.contacts?.whatsapp || '[WHATSAPP]';
  const waButtons = document.querySelectorAll('[data-wa-template]');
  waButtons.forEach((btn) => {
    const templateKey = btn.getAttribute('data-wa-template');
    const dates = btn.getAttribute('data-dates') || '[DATES]';
    const vars = { ...map, DATES: dates };
    btn.setAttribute('href', buildWaUrl(templateKey, vars, waNumber));
  });
}

function setupWaForm(site, map) {
  const waForm = document.querySelector('[data-wa-form]');
  if (!waForm) return;
  const waNumber = site?.contacts?.whatsapp || '[WHATSAPP]';

  waForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(waForm);
    const name = formData.get('name') || '[NOM]';
    const dates = formData.get('dates') || '[DATES]';
    const room = formData.get('room') || '[CHAMBRE]';
    const message = formData.get('message') || '[MESSAGE]';
    const template = 'Bonjour [NOM_HOTEL], je souhaite reserver.\nNom: [NOM]\nDates: [DATES]\nChambre: [CHAMBRE]\nMessage: [MESSAGE]';
    const text = applyTemplate(template, {
      ...map,
      NOM: name,
      DATES: dates,
      CHAMBRE: room,
      MESSAGE: message
    });
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`, '_blank');
  });
}

async function initSite() {
  let site = null;
  let i18n = {};

  try {
    const res = await fetch('data/site.json');
    site = await res.json();
  } catch (err) {
    site = null;
  }

  const lang = document.documentElement.lang || 'fr';
  try {
    const res = await fetch(`data/i18n/${lang}.json`);
    i18n = await res.json();
  } catch (err) {
    i18n = {};
  }

  const map = {
    '[NOM_HOTEL]': site?.nom_hotel || '[NOM_HOTEL]',
    '[VILLE]': site?.ville || '[VILLE]',
    '[QUARTIER]': site?.quartier || '[QUARTIER]',
    '[URL_SITE]': site?.url_site || '[URL_SITE]',
    '[TEL]': site?.contacts?.tel || '[TEL]',
    '[WHATSAPP]': site?.contacts?.whatsapp || '[WHATSAPP]',
    '[EMAIL]': site?.contacts?.email || '[EMAIL]',
    '[ADRESSE]': site?.contacts?.adresse || '[ADRESSE]',
    '[REGION]': site?.contacts?.region || '[REGION]',
    '[CODE_POSTAL]': site?.contacts?.code_postal || '[CODE_POSTAL]',
    '[PAYS]': site?.contacts?.pays || '[PAYS]',
    '[LAT]': site?.contacts?.lat || '[LAT]',
    '[LNG]': site?.contacts?.lng || '[LNG]',
    '[PRIX_STANDARD]': site?.prix?.standard || '[PRIX_STANDARD]',
    '[PRIX_DELUXE]': site?.prix?.deluxe || '[PRIX_DELUXE]',
    '[PRIX_SUITE]': site?.prix?.suite || '[PRIX_SUITE]',
    '[PRIX_STARTER]': site?.prix_offres?.starter || '[PRIX_STARTER]',
    '[PRIX_PRO]': site?.prix_offres?.pro || '[PRIX_PRO]',
    '[PRIX_PREMIUM]': site?.prix_offres?.premium || '[PRIX_PREMIUM]'
  };

  if (window.Templates && document.getElementById('site-header')) {
    document.getElementById('site-header').innerHTML = window.Templates.header(site);
  }
  if (window.Templates && document.getElementById('site-footer')) {
    document.getElementById('site-footer').innerHTML = window.Templates.footer(site);
  }

  replacePlaceholders(document.documentElement, map);

  if (year) {
    year.textContent = `© ${new Date().getFullYear()} ${map['[NOM_HOTEL]']}`;
  }

  if (i18n.nav_home) {
    const navMap = {
      home: i18n.nav_home,
      rooms: i18n.nav_rooms,
      dining: i18n.nav_dining,
      contact: i18n.nav_contact
    };
    Object.keys(navMap).forEach((key) => {
      const el = document.querySelector(`[data-nav="${key}"]`);
      if (el && navMap[key]) el.textContent = navMap[key];
    });
  }

  setupNavToggle();
  setActiveNav();
  setupReveal();
  setupWaButtons(site, map);
  setupWaForm(site, map);
}

initSite();
