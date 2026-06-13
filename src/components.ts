import { SITE, wa, WA_DEFAULT, Vehicle } from './data';
import { icons } from './icons';

const navItems = [
  { href: "/", label: "Home", key: "home" },
  { href: "/fleet", label: "Fleet", key: "fleet" },
  { href: "/services", label: "Services", key: "services" },
  { href: "/about", label: "About Us", key: "about" },
  { href: "/contact", label: "Contact", key: "contact" },
];

export function navbar(active: string): string {
  const links = navItems
    .map(n => `<a href="${n.href}" class="nav__link ${active === n.key ? 'is-active' : ''}">${n.label}</a>`)
    .join('');
  const mobileLinks = navItems
    .map(n => `<a href="${n.href}" class="nav__link ${active === n.key ? 'is-active' : ''}">${n.label}</a>`)
    .join('');

  return `
  <header class="nav">
    <div class="container nav__inner">
      <a href="/" class="nav__logo" aria-label="${SITE.name} home">
        <img src="/static/images/logo.png" alt="${SITE.name} logo" width="160" height="46" />
      </a>
      <nav class="nav__links" aria-label="Primary">${links}</nav>
      <div class="nav__right">
        <a href="tel:+${SITE.phoneIntl}" class="nav__phone desktop-phone">${icons.phone}${SITE.phone}</a>
        <a href="${WA_DEFAULT}" target="_blank" rel="noopener" class="btn btn--dark">${icons.whatsapp} WhatsApp Us</a>
        <button class="nav__toggle" id="navToggle" aria-label="Open menu" aria-expanded="false">${icons.menu}</button>
      </div>
    </div>
    <div class="nav__mobile" id="navMobile">
      ${mobileLinks}
      <a href="tel:+${SITE.phoneIntl}" class="nav__phone">${icons.phone}${SITE.phone}</a>
      <a href="${WA_DEFAULT}" target="_blank" rel="noopener" class="btn btn--dark">${icons.whatsapp} WhatsApp Us</a>
    </div>
  </header>`;
}

export function vehicleCard(v: Vehicle): string {
  const msg = wa(`Hello, I'm interested in booking the ${v.name} with Piyush Car Rental Nashik. Please share details.`);
  return `
  <article class="car-card" data-category="${v.category.join(' ')}">
    <div class="car-card__img"><img src="${v.image}" alt="${v.name}" loading="lazy" /></div>
    <h3 class="car-card__name">${v.name}</h3>
    <div class="car-card__specs">
      <span class="spec">${icons.users}${v.seats}</span>
      <span class="spec">${icons.snowflake}${v.ac}</span>
      <span class="spec">${icons.fuel}${v.fuel}</span>
    </div>
    <span class="car-card__driver">${icons.user} Driver Included</span>
    <div class="car-card__actions">
      <a href="${msg}" target="_blank" rel="noopener" class="btn btn--outline btn--sm">View Details</a>
      <a href="${msg}" target="_blank" rel="noopener" class="btn btn--dark btn--sm">${icons.whatsapp} WhatsApp</a>
    </div>
  </article>`;
}

export function ctaBanner(): string {
  const msg = wa("Hello, I need a vehicle today. Please assist me with booking.");
  return `
  <section class="section">
    <div class="container">
      <div class="cta-banner reveal">
        <div>
          <h3>Need a Vehicle Today?</h3>
          <p>Book your ride instantly on WhatsApp and travel in comfort.</p>
        </div>
        <div class="cta-banner__center">
          <a href="${msg}" target="_blank" rel="noopener" class="btn btn--light">${icons.whatsapp} Chat on WhatsApp · ${SITE.phone}</a>
        </div>
        <div class="cta-banner__car">
          <img src="/static/images/innova-crysta.png" alt="Toyota Innova Crysta" loading="lazy" />
        </div>
      </div>
    </div>
  </section>`;
}

export function footer(): string {
  return `
  <footer class="footer">
    <div class="container">
      <div class="footer__grid">
        <div class="footer__logo">
          <img src="/static/images/logo.png" alt="${SITE.name}" />
          <p class="footer__about">Your trusted travel partner for comfortable, safe and reliable journeys in Nashik and beyond.</p>
          <div class="footer__social">
            <a href="${WA_DEFAULT}" target="_blank" rel="noopener" aria-label="WhatsApp">${icons.whatsapp}</a>
            <a href="#" aria-label="Facebook">${icons.facebook}</a>
            <a href="#" aria-label="Instagram">${icons.instagram}</a>
          </div>
        </div>
        <div class="footer__col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/fleet">Fleet</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact Us</a></li>
          </ul>
        </div>
        <div class="footer__col">
          <h4>Our Services</h4>
          <ul>
            <li><a href="/services">Local Trips</a></li>
            <li><a href="/services">Outstation Trips</a></li>
            <li><a href="/services">Airport Transfer</a></li>
            <li><a href="/services">Wedding Cars</a></li>
            <li><a href="/services">Corporate Travel</a></li>
            <li><a href="/services">Monthly Rental</a></li>
          </ul>
        </div>
        <div class="footer__col">
          <h4>Contact</h4>
          <div class="footer__contact-row">${icons.phone}<a href="tel:+${SITE.phoneIntl}">${SITE.phone}</a></div>
          <div class="footer__contact-row">${icons.whatsapp}<a href="${WA_DEFAULT}" target="_blank" rel="noopener">Chat on WhatsApp</a></div>
          <div class="footer__contact-row">${icons.mail}<a href="mailto:${SITE.email}">${SITE.email}</a></div>
          <div class="footer__contact-row">${icons.pin}<span>${SITE.address}</span></div>
        </div>
        <div class="footer__col">
          <h4>Get In Touch</h4>
          <p class="footer__about" style="margin-bottom:16px">Click below to connect with us on WhatsApp for quick assistance.</p>
          <a href="${WA_DEFAULT}" target="_blank" rel="noopener" class="btn btn--dark">${icons.whatsapp} WhatsApp Us</a>
        </div>
      </div>
      <div class="footer__bottom">
        <span>© 2024 ${SITE.name}. All rights reserved.</span>
        <div>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms &amp; Conditions</a>
        </div>
      </div>
    </div>
  </footer>`;
}

export function waFloat(): string {
  return `<a href="${WA_DEFAULT}" target="_blank" rel="noopener" class="wa-float" aria-label="Chat on WhatsApp">${icons.whatsapp}</a>`;
}

// Whole-page document wrapper
export function layout(opts: {
  title: string;
  description: string;
  active: string;
  body: string;
  path: string;
}): string {
  const url = `https://piyushcarrentalnashik.pages.dev${opts.path}`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${opts.title}</title>
  <meta name="description" content="${opts.description}" />
  <meta name="theme-color" content="#FFFFFF" />
  <link rel="canonical" href="${url}" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${opts.title}" />
  <meta property="og:description" content="${opts.description}" />
  <meta property="og:image" content="/static/images/hero-showcase.jpg" />
  <meta property="og:url" content="${url}" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" type="image/png" href="/static/images/logo.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Manrope:wght@600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/static/styles.css" />
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    "name": "${SITE.name}",
    "telephone": "+${SITE.phoneIntl}",
    "email": "${SITE.email}",
    "areaServed": "Nashik, Maharashtra",
    "address": { "@type": "PostalAddress", "addressLocality": "Nashik", "addressRegion": "Maharashtra", "postalCode": "422001", "addressCountry": "IN" },
    "openingHours": "Mo-Su 00:00-24:00"
  }
  </script>
</head>
<body>
  ${navbar(opts.active)}
  <main>${opts.body}</main>
  ${footer()}
  ${waFloat()}
  <script src="/static/app.js" defer></script>
</body>
</html>`;
}
