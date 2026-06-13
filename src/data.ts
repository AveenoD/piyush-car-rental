// ============ Central business data ============
export const SITE = {
  name: "Piyush Car Rental Nashik",
  shortName: "Piyush Car Rental",
  phone: "8080213127",
  phoneIntl: "918080213127",
  email: "piyushcarrentalnashik@gmail.com",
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
  category: string[]; // suv, mpv, sedan, traveller, premium, wedding
};

export const VEHICLES: Vehicle[] = [
  { slug: "innova-crysta", name: "Innova Crysta", image: "/static/images/innova-crysta.png", seats: "7 Seater", ac: "AC", fuel: "Diesel", category: ["mpv", "premium", "wedding"] },
  { slug: "ertiga", name: "Ertiga", image: "/static/images/ertiga.png", seats: "7 Seater", ac: "AC", fuel: "Petrol", category: ["mpv", "wedding"] },
  { slug: "maruti-dzire", name: "Maruti Dzire", image: "/static/images/dzire.png", seats: "4 Seater", ac: "AC", fuel: "Petrol", category: ["sedan", "wedding"] },
  { slug: "toyota-fortuner", name: "Toyota Fortuner", image: "/static/images/fortuner.png", seats: "7 Seater", ac: "AC", fuel: "Diesel", category: ["suv", "premium", "wedding"] },
  { slug: "innova-hycross", name: "Toyota Innova Hycross", image: "/static/images/innova-hycross.png", seats: "7 Seater", ac: "AC", fuel: "Petrol", category: ["mpv", "premium"] },
  { slug: "honda-amaze", name: "Honda Amaze", image: "/static/images/dzire.png", seats: "4 Seater", ac: "AC", fuel: "Petrol", category: ["sedan"] },
  { slug: "tempo-traveller", name: "Tempo Traveller", image: "/static/images/ertiga.png", seats: "12 Seater", ac: "AC", fuel: "Diesel", category: ["traveller"] },
  { slug: "mercedes-e-class", name: "Mercedes-Benz E-Class", image: "/static/images/fortuner.png", seats: "4 Seater", ac: "AC", fuel: "Diesel", category: ["premium", "sedan", "wedding"] },
];

export const FILTERS = [
  { id: "all", label: "All Vehicles" },
  { id: "suv", label: "SUV" },
  { id: "mpv", label: "MPV" },
  { id: "sedan", label: "Sedan" },
  { id: "traveller", label: "Traveller" },
  { id: "premium", label: "Premium" },
  { id: "wedding", label: "Wedding Cars" },
];
