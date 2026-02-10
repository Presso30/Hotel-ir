window.Templates = {
  header: (site) => {
    const name = site?.nom_hotel || '[NOM_HOTEL]';
    return `
      <div class="site-header">
        <a class="brand" href="index.html">
          <img src="assets/logo/logo.svg" alt="${name}">
        </a>
        <button class="nav-toggle" aria-expanded="false" aria-controls="primary-nav">Menu</button>
        <nav id="primary-nav" class="site-nav">
          <a href="index.html" data-nav="home">Accueil</a>
          <a href="rooms.html" data-nav="rooms">Chambres</a>
          <a href="dining.html" data-nav="dining">Restaurant & Bar</a>
          <a href="contact.html" data-nav="contact">Contact</a>
        </nav>
      </div>
    `.trim();
  },
  footer: (site) => {
    const name = site?.nom_hotel || '[NOM_HOTEL]';
    const quartier = site?.quartier || '[QUARTIER]';
    const ville = site?.ville || '[VILLE]';
    const tel = site?.contacts?.tel || '[TEL]';
    const email = site?.contacts?.email || '[EMAIL]';
    const socials = site?.social || {};
    const socialsHtml = [
      socials.instagram ? `<a href="${socials.instagram}">Instagram</a>` : '',
      socials.facebook ? `<a href="${socials.facebook}">Facebook</a>` : '',
      socials.linkedin ? `<a href="${socials.linkedin}">LinkedIn</a>` : ''
    ].filter(Boolean).join('');

    return `
      <div class="site-footer">
        <div class="footer-brand">
          <img src="assets/logo/logo_white.svg" alt="${name}">
          <p>${name}, ${quartier}, ${ville}</p>
        </div>
        <div class="footer-links">
          <a href="rooms.html">Chambres</a>
          <a href="dining.html">Restaurant & Bar</a>
          <a href="contact.html">Contact</a>
          <a href="sitemap.xml">Sitemap</a>
          ${socialsHtml}
        </div>
        <div class="footer-meta">
          <span>${tel}</span>
          <span>${email}</span>
          <span id="year"></span>
        </div>
        <div class="footer-note">Demo — visuels provisoires</div>
      </div>
    `.trim();
  }
};
