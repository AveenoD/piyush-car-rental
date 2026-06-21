// ============ Central business data ============
export const SITE = {
  name: "Piyush Car Rental Nashik",
  shortName: "Piyush Car Rental",
  phone: "8080213127",
  phoneIntl: "918080213127",
  email: "piyushcarrentalnashik@gmail.com",
  instagram: "https://www.instagram.com/piyush_carrentals_nashik?igsh=bTV0dTgzbXA5OXo5",
  address: "Nashik, Maharashtra 422001",
  waBase: "https://wa.me/918080213127",
};

export const wa = (text: string) =>
  `${SITE.waBase}?text=${encodeURIComponent(text)}`;

export const WA_DEFAULT = wa("Hello, I would like to book a vehicle with Piyush Car Rental Nashik.");

export type Vehicle = {
  slug: string;
  name: string;
  image: string;
  seats: string;
  ac: string;
  fuel: string;
  category: string[]; // sedan, premium, suv, mpv, wedding
};

const car = (file: string) => `/static/images/cars/${file}`;

export const IMG = {
  ertiga: car("ertiga.png"),
  xl6: car("xl6.png"),
  dzire: car("swift-dzire.png"),
  baleno: car("baleno.png"),
  aura: car("aura.png"),
  amaze: car("honda-amaze.png"),
  creta: car("creta.png"),
  sonet: car("kia-sonet.png"),
  seltos: car("kia-seltos.png"),
  carens: car("kia-carens.png"),
  premiumInnova: car("kia-carens.png"),
  tharRoxx: car("thar-roxx.png"),
  thar: car("thar.png"),
  scorpioN: car("scorpio-n.png"),
  crysta: car("innova-crysta.png"),
  jaguar: car("jaguar.png"),
  mercedes: car("mercedes.png"),
};

export const VEHICLES: Vehicle[] = [
  // —— Sedan cars ——
  { slug: "ertiga", name: "Maruti Ertiga", image: IMG.ertiga, seats: "6 Seater", ac: "AC", fuel: "CNG + Petrol", category: ["sedan", "mpv", "wedding"] },
  { slug: "xl6", name: "Maruti XL6", image: IMG.xl6, seats: "5 Seater", ac: "AC", fuel: "CNG + Petrol", category: ["sedan", "mpv"] },
  { slug: "swift-dzire", name: "Maruti Swift Dzire", image: IMG.dzire, seats: "5 Seater", ac: "AC", fuel: "CNG + Petrol", category: ["sedan", "wedding"] },
  { slug: "baleno", name: "Maruti Baleno", image: IMG.baleno, seats: "5 Seater", ac: "AC", fuel: "CNG + Petrol", category: ["sedan"] },
  { slug: "aura", name: "Hyundai Aura", image: IMG.aura, seats: "5 Seater", ac: "AC", fuel: "CNG + Petrol", category: ["sedan"] },
  { slug: "honda-amaze", name: "Honda Amaze", image: IMG.amaze, seats: "5 Seater", ac: "AC", fuel: "CNG + Petrol", category: ["sedan", "wedding"] },
  { slug: "creta", name: "Hyundai Creta", image: IMG.creta, seats: "5 Seater", ac: "AC", fuel: "CNG + Petrol", category: ["sedan", "suv"] },
  { slug: "kia-sonet", name: "Kia Sonet", image: IMG.sonet, seats: "5 Seater", ac: "AC", fuel: "CNG + Petrol", category: ["sedan", "suv"] },
  { slug: "kia-seltos", name: "Kia Seltos", image: IMG.seltos, seats: "5 Seater", ac: "AC", fuel: "CNG + Petrol", category: ["sedan", "suv"] },
  { slug: "kia-carens", name: "Kia Carens", image: IMG.carens, seats: "5 Seater", ac: "AC", fuel: "CNG + Petrol", category: ["sedan", "mpv"] },

  // —— Premium cars ——
  { slug: "premium-innova", name: "Premium Innova", image: IMG.premiumInnova, seats: "8 Seater", ac: "AC", fuel: "Diesel", category: ["premium", "mpv", "wedding"] },
  { slug: "thar-roxx", name: "Mahindra Thar ROXX", image: IMG.tharRoxx, seats: "5 Seater", ac: "AC", fuel: "Diesel", category: ["premium", "suv"] },
  { slug: "thar", name: "Mahindra Thar", image: IMG.thar, seats: "5 Seater", ac: "AC", fuel: "Diesel", category: ["premium", "suv", "wedding"] },
  { slug: "scorpio-n", name: "Mahindra Scorpio N", image: IMG.scorpioN, seats: "5 Seater", ac: "AC", fuel: "Diesel", category: ["premium", "suv", "wedding"] },
  { slug: "innova-crysta", name: "Toyota Innova Crysta", image: IMG.crysta, seats: "7 Seater", ac: "AC", fuel: "Diesel", category: ["premium", "mpv", "wedding"] },
  { slug: "jaguar", name: "Jaguar", image: IMG.jaguar, seats: "5 Seater", ac: "AC", fuel: "Diesel", category: ["premium", "sedan", "wedding"] },
  { slug: "mercedes", name: "Mercedes-Benz", image: IMG.mercedes, seats: "5 Seater", ac: "AC", fuel: "Diesel", category: ["premium", "sedan", "wedding"] },
];

export const FILTERS = [
  { id: "all", label: "All Vehicles" },
  { id: "sedan", label: "Sedan Cars" },
  { id: "premium", label: "Premium Cars" },
  { id: "wedding", label: "Wedding Cars" },
];
