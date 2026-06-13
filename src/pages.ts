import { SITE, wa, WA_DEFAULT, VEHICLES, FILTERS } from './data';
import { icons } from './icons';
import { vehicleCard, ctaBanner } from './components';

const skyline = `style="background-image:url('/static/images/hero-showcase.jpg')"`;

/* ============================================================
   HERO (shared markup helper for inner pages)
   ============================================================ */
function innerHero(eyebrow: string, title: string, sub: string, crumb: string, image = '/static/images/hero-showcase.jpg', showImage = true) {
  return `
  <section class="hero hero--inner">
    <div class="hero__bg"></div>
    <div class="container">
      <div class="hero__inner">
        <div class="hero__content">
          <span class="eyebrow">${eyebrow}</span>
          <h1 class="h-hero">${title}</h1>
          <p class="lead">${sub}</p>
          <div class="hero__cta">
            <a href="${WA_DEFAULT}" target="_blank" rel="noopener" class="btn btn--dark">${icons.whatsapp} Chat On WhatsApp</a>
          </div>
          <p class="breadcrumb"><a href="/">Home</a><span class="sep">›</span><span class="cur">${crumb}</span></p>
        </div>
        ${showImage ? `<div class="hero__media"><img src="${image}" alt="${SITE.name} fleet" /></div>` : ''}
      </div>
    </div>
  </section>`;
}

/* ============================================================
   HOME
   ============================================================ */
export function homePage(): string {
  const featured = ["innova-crysta", "ertiga", "maruti-dzire"].map(s => VEHICLES.find(v => v.slug === s)!);

  const quickServices = [
    { icon: icons.road, label: "Local Trips" },
    { icon: icons.plane, label: "Airport Transfer" },
    { icon: icons.briefcase, label: "Corporate Travel" },
    { icon: icons.ring, label: "Wedding Cars" },
    { icon: icons.car, label: "Outstation" },
    { icon: icons.calendar, label: "Monthly Rental" },
  ];

  const stats = [
    { num: "5000+", label: "Trips Completed" },
    { num: "1000+", label: "Happy Customers" },
    { num: "24/7", label: "Support" },
    { num: "100%", label: "Verified Drivers" },
  ];

  const features = [
    { icon: icons.user, title: "Professional Drivers", text: "Experienced, verified and polite drivers ensuring your safety and comfort." },
    { icon: icons.shield, title: "Clean Cars", text: "Well maintained and regularly serviced vehicles for a pleasant journey." },
    { icon: icons.clock, title: "On-Time Service", text: "Punctual pickups and reliable timing for every single trip you take." },
    { icon: icons.rupee, title: "Affordable Pricing", text: "Transparent pricing with no hidden charges. Best value for your money." },
  ];

  const steps = [
    "Choose Vehicle", "View Details", "Contact On WhatsApp", "Confirm Trip", "Pickup Location", "Enjoy Journey"
  ];

  const testimonials = [
    { name: "Rahul Deshmukh", role: "Outstation Trip", text: "Excellent service! The Innova was spotless and the driver was very professional. Booked easily over WhatsApp for our Shirdi trip." },
    { name: "Sneha Patil", role: "Wedding Cars", text: "We hired the wedding car for our function and the experience was premium. On time, well decorated and very comfortable." },
    { name: "Amit Joshi", role: "Airport Transfer", text: "Reliable airport pickup at midnight. Fair pricing and a courteous driver. Highly recommend Piyush Car Rental in Nashik." },
  ];

  const faqs = [
    { q: "How do I book a vehicle?", a: "Simply click any WhatsApp button on this site, send us your trip details, and our team will confirm your booking instantly. There is no online payment or registration required." },
    { q: "Is driver included?", a: "Yes. Every vehicle comes with an experienced, verified and professional driver. We do not offer self-drive options." },
    { q: "Do you provide airport transfers?", a: "Absolutely. We provide timely pickup and drop services to all major airports with professional drivers and clean vehicles." },
    { q: "What documents are required?", a: "For local and outstation trips no documents are needed for the customer. Just share your pickup details on WhatsApp and you're set." },
    { q: "Do you provide outstation trips?", a: "Yes, we offer comfortable outstation trips to Mumbai, Pune, Shirdi and all major cities across Maharashtra and beyond." },
  ];

  return `
  <!-- HERO -->
  <section class="hero">
    <div class="hero__bg"></div>
    <div class="hero__skyline" ${skyline}></div>
    <div class="container">
      <div class="hero__inner">
        <div class="hero__content reveal in">
          <span class="eyebrow">Premium Car Rental Services In Nashik</span>
          <h1 class="h-hero">Travel In Comfort,<br/>Reach With Trust.</h1>
          <p class="lead">Local Trips, Outstation, Airport Transfers, Wedding Cars and Corporate Travel — We've got you covered.</p>
          <div class="hero__cta">
            <a href="${WA_DEFAULT}" target="_blank" rel="noopener" class="btn btn--dark">${icons.whatsapp} WhatsApp Now</a>
            <a href="/fleet" class="btn btn--outline">View Our Fleet</a>
          </div>
        </div>
        <div class="hero__media reveal in">
          <img src="/static/images/hero-showcase.jpg" alt="Premium fleet — Innova Crysta, Dzire and Ertiga" fetchpriority="high" />
        </div>
      </div>
    </div>
  </section>

  <!-- QUICK SERVICES -->
  <section class="section--tight">
    <div class="container">
      <div class="quick-grid reveal">
        ${quickServices.map(s => `
          <a href="/services" class="quick-item">
            <span class="quick-item__icon">${s.icon}</span>
            <span>${s.label}</span>
          </a>`).join('')}
      </div>
    </div>
  </section>

  <!-- STATS -->
  <section class="section--tight section--alt">
    <div class="container">
      <div class="stats-grid reveal">
        ${stats.map(s => `<div class="stat"><div class="stat__num">${s.num}</div><div class="stat__label">${s.label}</div></div>`).join('')}
      </div>
    </div>
  </section>

  <!-- FLEET PREVIEW -->
  <section class="section">
    <div class="container">
      <div class="section-head center reveal">
        <span class="eyebrow">Our Fleet</span>
        <h2 class="h-section">A Glimpse Of Our Premium Fleet</h2>
        <p class="lead mx-auto">Well-maintained cars with professional drivers, ready for your next journey.</p>
      </div>
      <div class="fleet-grid fleet-grid--3 reveal">
        ${featured.map(vehicleCard).join('')}
      </div>
      <div class="center" style="margin-top:36px">
        <a href="/fleet" class="btn btn--dark">View All Vehicles ${icons.arrow}</a>
      </div>
    </div>
  </section>

  <!-- WHY CHOOSE US -->
  <section class="section section--alt">
    <div class="container">
      <div class="section-head center reveal">
        <span class="eyebrow">Why Choose Us</span>
        <h2 class="h-section">Luxury Meets Reliability</h2>
        <p class="lead mx-auto">Every detail is designed to make your travel safe, comfortable and completely hassle-free.</p>
      </div>
      <div class="feature-grid reveal">
        ${features.map(f => `
          <div class="feature-card">
            <div class="feature-card__icon">${f.icon}</div>
            <h3>${f.title}</h3>
            <p>${f.text}</p>
          </div>`).join('')}
      </div>
    </div>
  </section>

  <!-- TOP PICKS / CAROUSEL -->
  <section class="section">
    <div class="container">
      <div class="section-head center reveal">
        <span class="eyebrow">Top Picks</span>
        <h2 class="h-section">Featured Vehicles</h2>
        <p class="lead mx-auto">Our most requested vehicles, loved by customers across Nashik.</p>
      </div>
      <div class="fleet-grid reveal">
        ${["toyota-fortuner","innova-hycross","tempo-traveller","mercedes-e-class"].map(s => vehicleCard(VEHICLES.find(v => v.slug === s)!)).join('')}
      </div>
    </div>
  </section>

  <!-- HOW IT WORKS -->
  <section class="section section--alt">
    <div class="container">
      <div class="section-head center reveal">
        <span class="eyebrow">How It Works</span>
        <h2 class="h-section">Simple. Fast. Hassle-Free.</h2>
      </div>
      <div class="steps-grid reveal">
        ${steps.map((s, i) => `
          <div class="step">
            <div class="step__num">${i + 1}</div>
            <h4>${s}</h4>
          </div>`).join('')}
      </div>
    </div>
  </section>

  <!-- TESTIMONIALS -->
  <section class="section">
    <div class="container">
      <div class="section-head center reveal">
        <span class="eyebrow">Testimonials</span>
        <h2 class="h-section">What Our Customers Say</h2>
      </div>
      <div class="testi-grid reveal">
        ${testimonials.map(t => `
          <div class="testi-card">
            <div class="stars">${'★★★★★'}</div>
            <p>"${t.text}"</p>
            <div class="testi-author">
              <div class="testi-avatar">${t.name.charAt(0)}</div>
              <div><strong>${t.name}</strong><span>${t.role}</span></div>
            </div>
          </div>`).join('')}
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section class="section section--alt">
    <div class="container">
      <div class="section-head center reveal">
        <span class="eyebrow">FAQ</span>
        <h2 class="h-section">Frequently Asked Questions</h2>
      </div>
      <div class="faq reveal">
        ${faqs.map(f => `
          <div class="faq-item">
            <button class="faq-q" type="button">${f.q} ${icons.plus}</button>
            <div class="faq-a"><div class="faq-a-inner">${f.a}</div></div>
          </div>`).join('')}
      </div>
    </div>
  </section>

  ${ctaBanner()}`;
}

/* ============================================================
   FLEET
   ============================================================ */
export function fleetPage(): string {
  const filterIcons: Record<string, string> = {
    all: icons.car, suv: icons.suv, mpv: icons.car, sedan: icons.car,
    traveller: icons.van, premium: icons.gem, wedding: icons.ring,
  };
  const helpMsg = wa("Hello, I need help choosing the right vehicle for my trip. Please assist.");
  const checklist = ["Best Price Guarantee", "Well Maintained Cars", "Professional Drivers", "24/7 Customer Support"];

  return `
  ${innerHero(
    "Our Fleet",
    "Choose The Perfect Vehicle For Your Journey",
    "Well-maintained cars, professional drivers and unmatched comfort — all at affordable prices.",
    "Fleet"
  )}

  <section class="section--tight">
    <div class="container">
      <div class="filters reveal">
        ${FILTERS.map((f, i) => `
          <button class="filter-pill ${i === 0 ? 'is-active' : ''}" data-filter="${f.id}">${filterIcons[f.id] || icons.car} ${f.label}</button>
        `).join('')}
      </div>
      <div class="fleet-grid reveal">
        ${VEHICLES.map(vehicleCard).join('')}
      </div>
    </div>
  </section>

  <!-- Help banner -->
  <section class="section">
    <div class="container">
      <div class="cta-banner reveal">
        <div>
          <h3>Can't Decide Which One?</h3>
          <p>Our team will help you choose the best vehicle as per your requirement.</p>
        </div>
        <div class="cta-banner__center">
          <a href="${helpMsg}" target="_blank" rel="noopener" class="btn btn--light">${icons.whatsapp} Chat On WhatsApp</a>
          <ul style="margin-top:20px;display:grid;gap:10px;text-align:left">
            ${checklist.map(c => `<li style="display:flex;gap:9px;align-items:center;color:rgba(255,255,255,0.85);font-size:0.9rem"><span style="color:var(--accent);display:inline-flex">${icons.checkCircle}</span>${c}</li>`).join('')}
          </ul>
        </div>
        <div class="cta-banner__car"><img src="/static/images/innova-crysta.png" alt="Toyota Innova Crysta" loading="lazy" /></div>
      </div>
    </div>
  </section>`;
}

/* ============================================================
   SERVICES
   ============================================================ */
export function servicesPage(): string {
  const services = [
    { icon: icons.plane, title: "Airport Transfer", text: "Timely pickup and drop to all major airports with professional service.", img: "/static/images/dzire.png" },
    { icon: icons.road, title: "Outstation Trips", text: "Comfortable outstation trips to Mumbai, Pune, Shirdi and all major cities.", img: "/static/images/fortuner.png" },
    { icon: icons.briefcase, title: "Corporate Travel", text: "Reliable travel solutions for businesses, meetings and corporate events.", img: "/static/images/fortuner.png" },
    { icon: icons.ring, title: "Wedding Cars", text: "Make your special day more memorable with our premium wedding cars.", img: "/static/images/innova-crysta.png" },
    { icon: icons.calendar, title: "Monthly Rental", text: "Long-term car rental solutions for individuals and businesses.", img: "/static/images/ertiga.png" },
    { icon: icons.pin, title: "Local Trips", text: "Nashik local sightseeing, temple visits, events and daily travel.", img: "/static/images/innova-hycross.png" },
  ];

  const benefits = [
    { icon: icons.shield, title: "Well Maintained Cars", text: "Clean, safe & comfortable vehicles." },
    { icon: icons.user, title: "Professional Drivers", text: "Experienced & verified drivers." },
    { icon: icons.rupee, title: "Affordable Pricing", text: "Best prices with no hidden charges." },
    { icon: icons.headset, title: "24/7 Support", text: "We are always here to help you." },
  ];

  return `
  ${innerHero(
    "Our Services",
    "Travel Solutions For Every Need",
    "Reliable and comfortable transportation services across Nashik and Maharashtra — from local trips to outstation journeys.",
    "Services"
  )}

  <section class="section--tight">
    <div class="container">
      <div class="service-grid reveal">
        ${services.map(s => {
          const msg = wa(`Hello, I'm interested in your ${s.title} service. Please share details.`);
          return `
          <article class="service-card">
            <div class="service-card__media"><img src="${s.img}" alt="${s.title}" loading="lazy" /></div>
            <div class="service-card__body">
              <div class="service-card__icon">${s.icon}</div>
              <h3>${s.title}</h3>
              <p>${s.text}</p>
              <a href="${msg}" target="_blank" rel="noopener" class="btn btn--dark btn--sm">${icons.whatsapp} WhatsApp Now</a>
            </div>
          </article>`;
        }).join('')}
      </div>
    </div>
  </section>

  <section class="section section--alt">
    <div class="container">
      <div class="section-head center reveal">
        <span class="eyebrow">Why Travel With Us</span>
        <h2 class="h-section">The Piyush Advantage</h2>
      </div>
      <div class="feature-grid reveal">
        ${benefits.map(b => `
          <div class="feature-card">
            <div class="feature-card__icon">${b.icon}</div>
            <h3>${b.title}</h3>
            <p>${b.text}</p>
          </div>`).join('')}
      </div>
    </div>
  </section>

  ${ctaBanner()}`;
}

/* ============================================================
   ABOUT
   ============================================================ */
export function aboutPage(): string {
  const stats = [
    { icon: icons.calendar, num: "5+", label: "Years of Experience" },
    { icon: icons.users, num: "5000+", label: "Happy Customers" },
    { icon: icons.pin, num: "100+", label: "Destinations" },
    { icon: icons.headset, num: "24/7", label: "Customer Support" },
  ];
  const features = [
    { icon: icons.shield, title: "Well Maintained Cars", text: "Clean, safe and regularly serviced vehicles for a comfortable journey." },
    { icon: icons.user, title: "Professional Drivers", text: "Experienced, verified and polite drivers to ensure your safety and comfort." },
    { icon: icons.rupee, title: "Affordable Pricing", text: "Transparent pricing with no hidden charges. Best value for your money." },
    { icon: icons.headset, title: "24/7 Support", text: "We are always here to assist you before, during and after your trip." },
  ];
  const timeline = [
    { year: "2019", title: "Started Our Journey", text: "Began serving customers in Nashik." },
    { year: "1000+", title: "Happy Customers", text: "Trusted by families & businesses." },
    { year: "5000+", title: "Trips Completed", text: "Across Maharashtra and beyond." },
    { year: "Today", title: "Growing Every Day", text: "Expanding our premium fleet." },
  ];
  const gallery = ["innova-crysta", "ertiga", "dzire", "fortuner", "innova-hycross", "innova-crysta", "ertiga", "fortuner"];

  return `
  ${innerHero(
    "About Us",
    "Piyush Car Rental Nashik",
    "Your trusted travel partner for comfortable, safe and unforgettable journeys.",
    "About Us"
  )}

  <!-- STORY -->
  <section class="section">
    <div class="container">
      <div class="story-grid reveal">
        <img src="/static/images/hero-showcase.jpg" alt="Piyush Car Rental fleet" loading="lazy" />
        <div>
          <span class="eyebrow">Our Story</span>
          <h2 class="h-section">Driven By Trust, Committed To You</h2>
          <p>Piyush Car Rental Nashik was founded with a simple goal — to provide reliable, comfortable and affordable car rental services for everyone. From local travel within Nashik to outstation journeys across Maharashtra and beyond, we ensure a smooth and hassle-free experience for every customer.</p>
          <p>With a well-maintained fleet of vehicles, professional drivers and dedicated customer support, we make every journey safe, pleasant and memorable.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- STATS -->
  <section class="section--tight section--alt">
    <div class="container">
      <div class="stats-grid reveal">
        ${stats.map(s => `
          <div class="stat">
            <div class="feature-card__icon" style="margin:0 auto 14px">${s.icon}</div>
            <div class="stat__num">${s.num}</div>
            <div class="stat__label">${s.label}</div>
          </div>`).join('')}
      </div>
    </div>
  </section>

  <!-- WHY CHOOSE -->
  <section class="section">
    <div class="container">
      <div class="section-head center reveal">
        <span class="eyebrow">Why Choose Us</span>
        <h2 class="h-section">The Piyush Car Rental Advantage</h2>
      </div>
      <div class="feature-grid reveal">
        ${features.map(f => `
          <div class="feature-card">
            <div class="feature-card__icon">${f.icon}</div>
            <h3>${f.title}</h3>
            <p>${f.text}</p>
          </div>`).join('')}
      </div>
    </div>
  </section>

  <!-- TIMELINE -->
  <section class="section section--alt">
    <div class="container">
      <div class="section-head center reveal">
        <span class="eyebrow">Our Journey</span>
        <h2 class="h-section">Growing With Trust Every Day</h2>
      </div>
      <div class="timeline reveal">
        ${timeline.map(t => `
          <div class="timeline-item">
            <div class="year">${t.year}</div>
            <h4>${t.title}</h4>
            <p>${t.text}</p>
          </div>`).join('')}
      </div>
    </div>
  </section>

  <!-- FLEET GALLERY -->
  <section class="section">
    <div class="container">
      <div class="section-head center reveal">
        <span class="eyebrow">Our Fleet</span>
        <h2 class="h-section">A Glimpse Of Our Vehicles</h2>
      </div>
      <div class="gallery-grid reveal">
        ${gallery.map(g => `<div class="g-item"><img src="/static/images/${g}.png" alt="Fleet vehicle" loading="lazy" /></div>`).join('')}
      </div>
      <div class="center" style="margin-top:36px">
        <a href="/fleet" class="btn btn--dark">View Full Fleet ${icons.arrow}</a>
      </div>
    </div>
  </section>

  ${ctaBanner()}`;
}

/* ============================================================
   CONTACT
   ============================================================ */
export function contactPage(): string {
  const waChat = wa("Hello, I have a question about renting a vehicle.");
  return `
  ${innerHero(
    "Contact Us",
    "We're Here To Help You",
    "Have questions or need to book a ride? Contact us anytime — we are just a call or message away.",
    "Contact"
  )}

  <section class="section--tight">
    <div class="container">
      <div class="contact-grid reveal">
        <!-- INFO -->
        <aside class="info-card">
          <h2>Contact Information</h2>
          <div class="info-row">
            <span class="info-row__icon">${icons.phone}</span>
            <div><strong>Phone</strong><p><a href="tel:+${SITE.phoneIntl}">${SITE.phone}</a></p></div>
          </div>
          <div class="info-row">
            <span class="info-row__icon">${icons.whatsapp}</span>
            <div><strong>WhatsApp</strong><p>${SITE.phone}</p><a class="wa-link" href="${waChat}" target="_blank" rel="noopener">(Chat with us on WhatsApp)</a></div>
          </div>
          <div class="info-row">
            <span class="info-row__icon">${icons.mail}</span>
            <div><strong>Email</strong><p><a href="mailto:${SITE.email}">${SITE.email}</a></p></div>
          </div>
          <div class="info-row">
            <span class="info-row__icon">${icons.pin}</span>
            <div><strong>Address</strong><p>${SITE.address}<br/>(Serving all areas in Nashik)</p></div>
          </div>
          <div class="info-row">
            <span class="info-row__icon">${icons.clock}</span>
            <div><strong>Working Hours</strong><p>Open 7 Days a Week<br/>24/7 Customer Support</p></div>
          </div>
        </aside>

        <!-- FORM -->
        <div class="form-card">
          <h2>Send Us a Message</h2>
          <p class="muted">Fill out the form and we will get back to you as soon as possible.</p>
          <form id="contactForm">
            <div class="form-row">
              <div class="field"><input type="text" name="name" placeholder="Your Name" required /></div>
              <div class="field"><input type="tel" name="phone" placeholder="Phone Number" required /></div>
            </div>
            <div class="field"><input type="email" name="email" placeholder="Email Address" /></div>
            <div class="field">
              <select name="service" required>
                <option value="" disabled selected>Service Required</option>
                <option>Local Trips</option>
                <option>Outstation Trips</option>
                <option>Airport Transfer</option>
                <option>Wedding Cars</option>
                <option>Corporate Travel</option>
                <option>Monthly Rental</option>
              </select>
            </div>
            <div class="field"><textarea name="message" placeholder="Your Message"></textarea></div>
            <button type="submit" class="btn btn--dark btn--block">${icons.send} Send Message</button>
          </form>
        </div>
      </div>
    </div>
  </section>

  <!-- MAP -->
  <section class="section--tight">
    <div class="container">
      <div class="map-card location-grid reveal">
        <div class="location-info">
          <h2>Our Location</h2>
          <div class="loc-row">${icons.pin}<div><strong>${SITE.name}</strong><p class="muted" style="margin:4px 0 0">${SITE.address}<br/>(Serving all areas in Nashik)</p></div></div>
          <a href="https://www.google.com/maps/search/?api=1&query=Nashik+Maharashtra" target="_blank" rel="noopener" class="btn btn--outline">${icons.arrow} Get Directions</a>
        </div>
        <iframe class="map-embed" title="Piyush Car Rental Nashik location"
          loading="lazy" referrerpolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps?q=Nashik,Maharashtra&output=embed"></iframe>
      </div>
    </div>
  </section>

  ${ctaBanner()}`;
}
