import { Hono } from 'hono'
import { layout } from './components'
import { homePage, fleetPage, servicesPage, aboutPage, contactPage } from './pages'
import { SITE } from './data'

const app = new Hono()

const html = (c: any, page: string) =>
  c.html(page)

app.get('/', (c) =>
  html(c, layout({
    title: `${SITE.name} | Premium Car Rental Services In Nashik`,
    description: 'Piyush Car Rental Nashik offers premium car rental for local trips, outstation, airport transfers, wedding cars and corporate travel. Travel in comfort, reach with trust. Book on WhatsApp.',
    active: 'home',
    path: '/',
    body: homePage(),
  }))
)

app.get('/fleet', (c) =>
  html(c, layout({
    title: `Our Fleet | ${SITE.name}`,
    description: 'Choose the perfect vehicle for your journey — Innova Crysta, Ertiga, Dzire, Fortuner, Tempo Traveller, Mercedes E-Class and more. Well-maintained cars with professional drivers in Nashik.',
    active: 'fleet',
    path: '/fleet',
    body: fleetPage(),
  }))
)

app.get('/services', (c) =>
  html(c, layout({
    title: `Our Services | ${SITE.name}`,
    description: 'Travel solutions for every need — airport transfers, outstation trips, corporate travel, wedding cars, monthly rental and local trips across Nashik and Maharashtra.',
    active: 'services',
    path: '/services',
    body: servicesPage(),
  }))
)

app.get('/about', (c) =>
  html(c, layout({
    title: `About Us | ${SITE.name}`,
    description: 'Piyush Car Rental Nashik — your trusted travel partner. Driven by trust and committed to you with well-maintained cars, professional drivers and 24/7 support.',
    active: 'about',
    path: '/about',
    body: aboutPage(),
  }))
)

app.get('/contact', (c) =>
  html(c, layout({
    title: `Contact Us | ${SITE.name}`,
    description: "We're here to help you. Contact Piyush Car Rental Nashik anytime by phone, WhatsApp or email to book your vehicle. Open 7 days a week with 24/7 support.",
    active: 'contact',
    path: '/contact',
    body: contactPage(),
  }))
)

export default app
