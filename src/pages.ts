import { SITE, wa, WA_DEFAULT, VEHICLES, FILTERS, IMG } from './data';
import { icons } from './icons';
import { vehicleCard, ctaBanner } from './components';

const HERO_FLEET = '/static/images/hero-fleet.png';

const svc = (file: string) => `/static/service/${file}`;

const SVC_IMG = {
  airport: svc("airport-transport.webp"),
  outstation: svc("outstation-trips.webp"),
  corporate: svc("business-meetings.webp"),
  wedding: svc("wedding-cars.webp"),
  monthly: svc("monthly-rental.webp"),
  local: svc("local-rental.webp"),
  selfDrive: svc("self-drive.webp"),
  map: svc("maharashtra-map.png"),
};

function fleetHero(): string {
  return `
  <section class="page-header">
    <div class="container">
      <span class="eyebrow">Our Fleet</span>
      <h1 class="page-header__title">Premium Vehicles For Every Trip</h1>
      <p class="page-header__sub">Well-maintained cars with professional drivers — browse and book on WhatsApp.</p>
    </div>
  </section>`;
}

/* ============================================================
   HOME
   ============================================================ */
export function homePage(): string {
  const featured = ["innova-crysta", "ertiga", "swift-dzire"].map(s => VEHICLES.find(v => v.slug === s)!);

  const quickServices = [
    { icon: icons.road, label: "Local Trips" },
    { icon: icons.plane, label: "Airport Transfer" },
    { icon: icons.briefcase, label: "Corporate Travel" },
    { icon: icons.ring, label: "Wedding Cars" },
    { icon: icons.car, label: "Outstation" },
    { icon: icons.calendar, label: "Monthly Rental" },
    { icon: icons.key, label: "Self Drive" },
  ];

  const stats = [
    { icon: icons.car, num: `${VEHICLES.length}+`, label: "Vehicles in Fleet" },
    { icon: icons.user, num: "100%", label: "Verified Drivers" },
    { icon: icons.headset, num: "24/7", label: "Customer Support" },
    { icon: icons.pin, num: "Nashik", label: "Based & Ready to Serve", text: true },
  ];

  const features = [
    { icon: icons.user, title: "Professional Drivers", text: "Experienced, verified and polite drivers ensuring your safety and comfort." },
    { icon: icons.shield, title: "Clean Cars", text: "Well maintained and regularly serviced vehicles for a pleasant journey." },
    { icon: icons.clock, title: "On-Time Service", text: "Punctual pickups and reliable timing for every single trip you take." },
    { icon: icons.rupee, title: "Affordable Pricing", text: "Transparent pricing with no hidden charges. Best value for your money." },
  ];

  const steps = [
    { icon: icons.car, title: "Choose Vehicle", text: "Browse our fleet and pick the car that suits your trip." },
    { icon: icons.arrow, title: "View Details", text: "Check seats, AC, fuel type and full vehicle specs." },
    { icon: icons.whatsapp, title: "Contact On WhatsApp", text: "Tap WhatsApp and share your travel date & route." },
    { icon: icons.checkCircle, title: "Confirm Trip", text: "We confirm availability, price and booking details." },
    { icon: icons.pin, title: "Pickup Location", text: "Share your pickup point — we arrive on time." },
    { icon: icons.flag, title: "Enjoy Journey", text: "Sit back, relax and travel in comfort with trust." },
  ];

  const testimonials = [
    { name: "Rahul Deshmukh", role: "Outstation Trip", text: "Excellent service! The Innova was spotless and the driver was very professional. Booked easily over WhatsApp for our Shirdi trip." },
    { name: "Sneha Patil", role: "Wedding Cars", text: "We hired the wedding car for our function and the experience was premium. On time, well decorated and very comfortable." },
    { name: "Amit Joshi", role: "Airport Transfer", text: "Reliable airport pickup at midnight. Fair pricing and a courteous driver. Highly recommend Piyush Car Rental in Nashik." },
  ];

  const faqs = [
    { q: "How do I book a vehicle?", a: "Simply click any WhatsApp button on this site, send us your trip details, and our team will confirm your booking instantly. There is no online payment or registration required." },
    { q: "Is driver included?", a: "Most rentals include an experienced, verified and professional driver. Self-drive options are also available on select vehicles — contact us on WhatsApp for details." },
    { q: "Do you offer self-drive cars?", a: "Yes. Self-drive rental is available on select vehicles from our fleet. You can drive the car yourself for local trips, outstation travel or personal use. Message us on WhatsApp to check available models, rates and booking slots." },
    { q: "What documents are needed for self-drive?", a: "For self-drive booking you need a valid Indian driving licence, Aadhaar or government ID proof, and a security deposit as per the vehicle. Our team will share full details and terms on WhatsApp when you enquire." },
    { q: "Do you provide airport transfers?", a: "Absolutely. We provide timely pickup and drop services to all major airports with professional drivers and clean vehicles." },
    { q: "What documents are required?", a: "For chauffeur-driven trips, no documents are needed from your side — just share pickup details on WhatsApp. For self-drive, a valid driving licence and ID proof are required." },
    { q: "Do you provide outstation trips?", a: "Yes, we offer comfortable outstation trips to Mumbai, Pune, Shirdi and all major cities across Maharashtra and beyond." },
  ];

  return `
  <!-- HERO -->
  <section class="hero hero--home">
    <div class="hero__bg"></div>
    <div class="container">
      <div class="hero__inner">
        <div class="hero__content reveal in">
          <span class="eyebrow">Premium Car Rental Services In Nashik</span>
          <h1 class="h-hero"><span class="hero__title-line">Travel In Comfort</span><span class="hero__title-line">Reach With Trust.</span></h1>
          <p class="lead">Local Trips, Outstation, Airport Transfers, Wedding Cars, Corporate Travel and Self Drive — We've got you covered.</p>
          <div class="hero__cta">
            <a href="${WA_DEFAULT}" target="_blank" rel="noopener" class="btn btn--dark">${icons.whatsapp} WhatsApp Now</a>
            <a href="/fleet" class="btn btn--outline">View Our Fleet</a>
          </div>
        </div>
        <div class="hero__media reveal in">
          <img src="${HERO_FLEET}" alt="Premium fleet — Innova Crysta, Dzire and Ertiga" fetchpriority="high" />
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
            <span class="quick-item__label">${s.label}</span>
          </a>`).join('')}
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
            <div class="stat__num${s.text ? ' stat__num--text' : ''}">${s.num}</div>
            <div class="stat__label">${s.label}</div>
          </div>`).join('')}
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
        ${["thar-roxx", "scorpio-n", "innova-crysta", "mercedes"].map(s => vehicleCard(VEHICLES.find(v => v.slug === s)!)).join('')}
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
      <div class="journey-track reveal">
        <div class="journey-track__line" aria-hidden="true"></div>
        <div class="journey-steps">
          ${steps.map((s, i) => `
            <div class="journey-step">
              <div class="journey-step__node">
                <span class="journey-step__num">${i + 1}</span>
                <span class="journey-step__icon">${s.icon}</span>
              </div>
              <div class="journey-step__body">
                <h4>${s.title}</h4>
                <p>${s.text}</p>
              </div>
            </div>`).join('')}
        </div>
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
    all: icons.car, sedan: icons.car, premium: icons.gem, wedding: icons.ring,
  };
  const helpMsg = wa("Hello, I need help choosing the right vehicle for my trip. Please assist.");
  const checklist = ["Best Price Guarantee", "Well Maintained Cars", "Professional Drivers", "24/7 Customer Support"];

  return `
  ${fleetHero()}

  <section class="section--tight section--fleet-list">
    <div class="container">
      <div class="filters reveal">
        ${FILTERS.map((f, i) => `
          <button class="filter-pill ${i === 0 ? 'is-active' : ''}" data-filter="${f.id}">${filterIcons[f.id] || icons.car} ${f.label}</button>
        `).join('')}
      </div>
      <div class="fleet-grid">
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
        <div class="cta-banner__car"><img src="${IMG.crysta}" alt="Toyota Innova Crysta" loading="lazy" /></div>
      </div>
    </div>
  </section>`;
}

/* ============================================================
   SERVICES
   ============================================================ */
export function servicesPage(): string {
  const services = [
    { icon: icons.plane, title: "Airport Transfer", text: "Timely pickup and drop to all major airports with professional service.", img: SVC_IMG.airport },
    { icon: icons.road, title: "Outstation Trips", text: "Comfortable outstation trips to Mumbai, Pune, Shirdi and all major cities.", img: SVC_IMG.outstation },
    { icon: icons.briefcase, title: "Corporate Travel", text: "Reliable travel solutions for businesses, meetings and corporate events.", img: SVC_IMG.corporate },
    { icon: icons.ring, title: "Wedding Cars", text: "Make your special day more memorable with our premium wedding cars.", img: SVC_IMG.wedding },
    { icon: icons.key, title: "Self Drive", text: "Drive yourself with well-maintained cars. Valid licence and ID proof required.", img: SVC_IMG.selfDrive },
    { icon: icons.pin, title: "Local Trips", text: "Nashik local sightseeing, temple visits, events and daily travel.", img: SVC_IMG.local },
  ];

  const benefits = [
    { icon: icons.car, title: "Well Maintained Vehicles", text: "Clean, safe and comfortable cars for every journey." },
    { icon: icons.user, title: "Professional Drivers", text: "Experienced, verified and polite drivers you can trust." },
    { icon: icons.clock, title: "24/7 Availability", text: "Book anytime — we are ready when you need us." },
    { icon: icons.rupee, title: "Affordable Pricing", text: "Transparent rates with no hidden charges." },
  ];

  const steps = [
    { num: "01", icon: icons.car, title: "Choose Service", text: "Pick the travel service that fits your trip." },
    { num: "02", icon: icons.whatsapp, title: "Contact Us", text: "Message us on WhatsApp with your details." },
    { num: "03", icon: icons.checkCircle, title: "Confirm Booking", text: "We confirm availability, price and pickup." },
    { num: "04", icon: icons.flag, title: "Enjoy Your Ride", text: "Sit back and travel in comfort with trust." },
  ];

  const cities = ["Nashik", "Mumbai", "Pune", "Shirdi", "Aurangabad", "Trimbakeshwar"];

  const bookMsg = wa("Hello, I need a vehicle today. Please share availability and pricing.");

  return `
  <div class="services-page">

  <!-- HERO -->
  <section class="svc-hero">
    <div class="svc-hero__bg"></div>
    <div class="container">
      <div class="svc-hero__inner reveal">
        <div class="svc-hero__content">
          <span class="eyebrow">Our Services</span>
          <h1 class="h-hero svc-hero__title">Travel Solutions<br/>For Every Journey</h1>
          <p class="lead">From airport transfers to wedding cars and self-drive — premium vehicles with professional drivers across Nashik and Maharashtra.</p>
          <div class="svc-hero__cta">
            <a href="${WA_DEFAULT}" target="_blank" rel="noopener" class="btn btn--dark">${icons.whatsapp} WhatsApp Now</a>
            <a href="tel:+${SITE.phoneIntl}" class="btn btn--outline svc-btn-outline">${icons.phone} ${SITE.phone}</a>
          </div>
        </div>
        <div class="svc-hero__collage">
          <div class="svc-collage__main"><img src="${SVC_IMG.airport}" alt="Airport transfer service" fetchpriority="high" /></div>
          <div class="svc-collage__tile"><img src="${SVC_IMG.outstation}" alt="Outstation trips" loading="lazy" /></div>
          <div class="svc-collage__tile"><img src="${SVC_IMG.corporate}" alt="Corporate travel" loading="lazy" /></div>
          <div class="svc-collage__tile"><img src="${SVC_IMG.wedding}" alt="Wedding cars" loading="lazy" /></div>
        </div>
      </div>
    </div>
  </section>

  <!-- SERVICES WE OFFER -->
  <section class="svc-offer section">
    <div class="container">
      <div class="svc-section-head center reveal">
        <span class="eyebrow">What We Do</span>
        <h2 class="h-section">Services We Offer</h2>
        <p class="lead mx-auto">Complete travel solutions for individuals, families and businesses — book instantly on WhatsApp.</p>
      </div>
      <div class="svc-offer-grid reveal">
        ${services.map(s => `
          <article class="svc-offer-card">
            <div class="svc-offer-card__media">
              <img src="${s.img}" alt="${s.title}" loading="lazy" />
              <span class="svc-offer-card__badge">${s.icon}</span>
            </div>
            <div class="svc-offer-card__body">
              <h3>${s.title}</h3>
              <p>${s.text}</p>
            </div>
          </article>`).join('')}
      </div>
    </div>
  </section>

  <!-- WHY CHOOSE US -->
  <section class="svc-why section section--alt">
    <div class="container">
      <div class="svc-section-head center reveal">
        <span class="eyebrow">Why Choose Us</span>
        <h2 class="h-section">Your Comfort, Our Priority</h2>
        <p class="lead mx-auto">Every trip is backed by clean cars, trusted drivers and round-the-clock support.</p>
      </div>
      <div class="svc-benefit-grid reveal">
        ${benefits.map(b => `
          <div class="svc-benefit-card">
            <div class="svc-benefit-card__icon">${b.icon}</div>
            <h3>${b.title}</h3>
            <p>${b.text}</p>
          </div>`).join('')}
      </div>
    </div>
  </section>

  <!-- HOW IT WORKS -->
  <section class="svc-steps section">
    <div class="container">
      <div class="svc-section-head center reveal">
        <span class="eyebrow">Simple Process</span>
        <h2 class="h-section">How It Works</h2>
        <p class="lead mx-auto">Book your ride in four easy steps — no complicated forms or online payment.</p>
      </div>
      <div class="svc-step-track reveal">
        <div class="svc-step-track__line" aria-hidden="true"></div>
        <div class="svc-step-grid">
          ${steps.map(s => `
            <div class="svc-step">
              <div class="svc-step__node">
                <span class="svc-step__icon">${s.icon}</span>
                <span class="svc-step__num">${s.num}</span>
              </div>
              <div class="svc-step__body">
                <h4>${s.title}</h4>
                <p>${s.text}</p>
              </div>
            </div>`).join('')}
        </div>
      </div>
    </div>
  </section>

  <!-- WE SERVE -->
  <section class="svc-serve section section--alt">
    <div class="container">
      <div class="svc-serve__inner reveal">
        <div class="svc-serve__map">
          <img src="${SVC_IMG.map}" alt="Maharashtra service coverage map" class="svc-map__img" loading="lazy" />
        </div>
        <div class="svc-serve__content">
          <span class="eyebrow">Coverage Area</span>
          <h2 class="h-section">We Serve</h2>
          <p class="lead">Local and outstation travel across Nashik and major destinations in Maharashtra — reliable pickup and drop wherever you need.</p>
          <ul class="svc-cities">
            ${cities.map(c => `<li><span class="svc-cities__dot"></span>${c}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- BOTTOM CTA -->
  <section class="svc-cta">
    <div class="svc-cta__bg"><img src="${SVC_IMG.local}" alt="" loading="lazy" aria-hidden="true" /></div>
    <div class="container">
      <div class="svc-cta__inner reveal">
        <div class="svc-cta__content">
          <h2>Need A Vehicle Today?</h2>
          <p>Call or WhatsApp us now — we confirm availability and pricing instantly.</p>
          <div class="svc-cta__actions">
            <a href="tel:+${SITE.phoneIntl}" class="btn svc-cta__btn svc-cta__btn--phone">${icons.phone} ${SITE.phone}</a>
            <a href="${bookMsg}" target="_blank" rel="noopener" class="btn svc-cta__btn svc-cta__btn--wa">${icons.whatsapp} WhatsApp Now</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  </div>`;
}

/* ============================================================
   ABOUT
   ============================================================ */
export function aboutPage(): string {
  const stats = [
    { icon: icons.car, num: `${VEHICLES.length}+`, label: "Vehicles in Fleet" },
    { icon: icons.user, num: "100%", label: "Verified Drivers" },
    { icon: icons.headset, num: "24/7", label: "Customer Support" },
    { icon: icons.pin, num: "Nashik", label: "Based & Ready to Serve", text: true },
  ];
  const whyChoose = [
    "Well-maintained and sanitized vehicles",
    "Professional and experienced drivers",
    "24/7 customer support",
    "Affordable and transparent pricing",
    "On-time pickup and drop services",
    "Local and outstation travel solutions",
    "Customized travel packages for families, tourists, and businesses",
  ];
  const gallery = ["innova-crysta", "ertiga", "swift-dzire", "thar-roxx", "creta", "kia-seltos", "scorpio-n", "mercedes"];

  return `
  <!-- INTRO -->
  <section class="section section--page-start">
    <div class="container">
      <div class="story-grid reveal">
        <img src="${HERO_FLEET}" alt="Piyush Rental Cars Nashik fleet" loading="lazy" />
        <div class="about-intro">
          <span class="eyebrow">About Us</span>
          <h1 class="h-section">Piyush Rental Cars Nashik</h1>
          <p>Welcome to Piyush Rental Cars Nashik, your trusted partner for reliable, comfortable, and affordable car rental services in Nashik. We are committed to providing safe, convenient, and professional transportation solutions for individuals, families, tourists, and corporate clients.</p>
          <p>With a strong focus on customer satisfaction, we offer a wide range of well-maintained vehicles driven by experienced and courteous chauffeurs. Whether you need a local city ride, airport transfer, outstation trip, business travel, or a customized tour package, we ensure a smooth and hassle-free travel experience.</p>
          <p>At Piyush Rental Cars Nashik, we understand that every journey matters. That's why we prioritize punctuality, safety, comfort, and transparent pricing in every service we provide. Our dedicated team works tirelessly to deliver exceptional service and make your travel experience memorable.</p>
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
            <div class="stat__num${s.text ? ' stat__num--text' : ''}">${s.num}</div>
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
        <h2 class="h-section">The Piyush Rental Cars Advantage</h2>
      </div>
      <ul class="checklist-grid reveal">
        ${whyChoose.map(item => `
          <li class="checklist-item">
            <span class="checklist-item__icon">${icons.checkCircle}</span>
            <span>${item}</span>
          </li>`).join('')}
      </ul>
    </div>
  </section>

  <!-- MISSION & VISION -->
  <section class="section section--alt">
    <div class="container">
      <div class="mv-grid reveal">
        <article class="mv-card">
          <span class="eyebrow">Our Mission</span>
          <p>To provide dependable, safe, and high-quality transportation services that exceed customer expectations while making travel convenient and enjoyable.</p>
        </article>
        <article class="mv-card">
          <span class="eyebrow">Our Vision</span>
          <p>To become Nashik's most trusted and preferred car rental service by consistently delivering excellence, reliability, and customer satisfaction.</p>
        </article>
      </div>
      <p class="about-tagline reveal">Piyush Rental Cars Nashik — Your Journey, Our Responsibility.</p>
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
        ${gallery.map(slug => {
          const v = VEHICLES.find(x => x.slug === slug)!;
          return `<div class="g-item"><img src="${v.image}" alt="${v.name}" loading="lazy" /></div>`;
        }).join('')}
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
  <section class="section--tight section--page-start">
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
                <option>Self Drive</option>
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
