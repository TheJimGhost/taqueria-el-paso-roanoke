import type { ImageMetadata } from "astro";

import truckExterior from "../assets/shop/truck-exterior.jpg";
import menuBoard from "../assets/shop/menu-board.jpg";
import streetTacos from "../assets/shop/street-tacos.jpg";
import steakMontado from "../assets/shop/steak-montado.jpg";
import sweetPlantains from "../assets/shop/sweet-plantains.jpg";
import beefBurrito from "../assets/shop/beef-burrito.jpg";
import grilledQuesadillas from "../assets/shop/grilled-quesadillas.jpg";
import tacoSalsas from "../assets/shop/taco-salsas.jpg";

export const SHOP_IMAGES = {
  truckExterior,
  menuBoard,
  streetTacos,
  steakMontado,
  sweetPlantains,
  beefBurrito,
  grilledQuesadillas,
  tacoSalsas,
};

export const BUSINESS = {
  name: "Taquería El Paso",
  shortName: "El Paso",
  owner: "Josue Vazquez",
  category: "Mexican & Honduran Street Kitchen",
  tagline: "Tacos · Pupusas · Tortas · Homemade Salsas",
  phoneDisplay: "(540) 240-7981",
  phoneHref: "tel:+15402407981",
  phoneE164: "+15402407981",
  street: "4804 Williamson Rd",
  streetFull: "4804 Williamson Rd NW",
  city: "Roanoke",
  state: "VA",
  zip: "24012",
  fullAddress: "4804 Williamson Rd, Roanoke, VA 24012",
  plusCode: "828W+26 Roanoke, Virginia",
  socialHandle: "@Taqueriaelpaso",
  priceRange: "$10–$20",
  lat: 37.3151,
  lng: -79.9544,
  rating: "4.7",
  reviewCount: 437,
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Taqueria+El+Paso+4804+Williamson+Rd+Roanoke+VA+24012",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=4804+Williamson+Rd,+Roanoke,+VA+24012",
  osmEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=-79.9608%2C37.3114%2C-79.9480%2C37.3188&layer=mapnik&marker=37.3151%2C-79.9544",
};

export interface HoursRow {
  dayIndex: number;
  i18nKey: string;
  label: string;
  hours: string;
}

export const HOURS_ROWS: HoursRow[] = [
  { dayIndex: 1, i18nKey: "dayMon", label: "Monday", hours: "9:00 AM – 9:00 PM" },
  { dayIndex: 2, i18nKey: "dayTue", label: "Tuesday", hours: "9:00 AM – 9:00 PM" },
  { dayIndex: 3, i18nKey: "dayWed", label: "Wednesday", hours: "9:00 AM – 9:00 PM" },
  { dayIndex: 4, i18nKey: "dayThu", label: "Thursday", hours: "9:00 AM – 9:00 PM" },
  { dayIndex: 5, i18nKey: "dayFri", label: "Friday", hours: "9:00 AM – 9:00 PM" },
  { dayIndex: 6, i18nKey: "daySat", label: "Saturday", hours: "9:00 AM – 9:00 PM" },
  { dayIndex: 0, i18nKey: "daySun", label: "Sunday", hours: "9:00 AM – 9:00 PM" },
];

export type MenuCategory = "tacos" | "pupusas" | "tortas" | "specialties";

export interface MenuItem {
  id: string;
  category: MenuCategory;
  nameKey: string;
  descKey: string;
  tagKey: string;
  name: string;
  price: string;
  tag: string;
  desc: string;
  metaKey?: string;
  meta?: string;
  orderValue: string;
}

export const MENU_ITEMS: MenuItem[] = [
  // TACOS (3)
  {
    id: "mexican-tacos",
    category: "tacos",
    nameKey: "m1Name",
    descKey: "m1Desc",
    tagKey: "tagBestSeller",
    metaKey: "m1Meta",
    name: "Mexican Street Tacos (Order)",
    price: "$15.00",
    tag: "Most Popular",
    desc: "Warm corn tortillas piled high with fresh onion, cilantro, lime, and our fiery red & mild green salsas. Choose Asada, Pastor with pineapple, Pollo, Chorizo, Carnitas, or crispy Tripa.",
    meta: "Asada · Pastor · Pollo · Chorizo · Carnitas · Tripa",
    orderValue: "Mexican Street Tacos ($15)",
  },
  {
    id: "tacos-lengua",
    category: "tacos",
    nameKey: "m2Name",
    descKey: "m2Desc",
    tagKey: "tagTraditional",
    metaKey: "m2Meta",
    name: "Tacos de Lengua (Order)",
    price: "$20.00",
    tag: "Traditional",
    desc: "Slow-braised, melt-in-your-mouth beef tongue seared on the flat-top and tucked into double corn tortillas with diced white onion, fresh cilantro, lime, and house salsas.",
    meta: "Slow-braised beef tongue · House salsas",
    orderValue: "Tacos de Lengua ($20)",
  },
  {
    id: "tacos-dorados",
    category: "tacos",
    nameKey: "m3Name",
    descKey: "m3Desc",
    tagKey: "tagCrispy",
    metaKey: "m3Meta",
    name: "Crispy Tacos Dorados",
    price: "$15.00",
    tag: "Crispy Classic",
    desc: "Golden-fried seasoned chicken tacos crowned with finely shredded cabbage, vibrant house pico de gallo, fresh cilantro, a splash of lime, and creamy traditional dressing.",
    meta: "Seasoned chicken · Cabbage · Pico · Dressing",
    orderValue: "Tacos Dorados ($15)",
  },

  // PUPUSAS (3)
  {
    id: "pupusa-chicharron-queso",
    category: "pupusas",
    nameKey: "m4Name",
    descKey: "m4Desc",
    tagKey: "tagFanFav",
    metaKey: "m4Meta",
    name: "Pork & Cheese Pupusas",
    price: "$15.00",
    tag: "Fan Favorite",
    desc: "Hand-patted thick corn masa griddled until blistered and stuffed with savory chicharrón pork and melted queso. Served with crisp cabbage curtido, pickled onions, and house sauces.",
    meta: "Chicharrón y Queso · Curtido & Encurtido",
    orderValue: "Pork & Cheese Pupusas ($15)",
  },
  {
    id: "pupusa-queso",
    category: "pupusas",
    nameKey: "m5Name",
    descKey: "m5Desc",
    tagKey: "tagHandmade",
    metaKey: "m5Meta",
    name: "Melted Cheese Pupusas",
    price: "$15.00",
    tag: "Handmade Masa",
    desc: "Freshly pressed golden masa cakes oozing with warm stretches of rich melted cheese. Paired with our tangy cabbage salad, pickled red onions, and mild green or spicy red salsa.",
    meta: "Queso · Vegetarian · Curtido & Salsa",
    orderValue: "Cheese Pupusas ($15)",
  },
  {
    id: "pupusa-frijoles",
    category: "pupusas",
    nameKey: "m6Name",
    descKey: "m6Desc",
    tagKey: "tagHandmade",
    metaKey: "m6Meta",
    name: "Seasoned Bean Pupusas",
    price: "$15.00",
    tag: "Handmade Masa",
    desc: "Warm griddled masa filled with velvety slow-simmered refried beans (ask to add cheese for revuelta style), finished on the comal and served with crisp curtido and house salsas.",
    meta: "Frijoles · Served hot off the comal",
    orderValue: "Bean Pupusas ($15)",
  },

  // TORTAS & WRAPS (3)
  {
    id: "torta-cubana",
    category: "tortas",
    nameKey: "m7Name",
    descKey: "m7Desc",
    tagKey: "tagHouseKing",
    metaKey: "m7Meta",
    name: "Torta Cubana",
    price: "$17.00",
    tag: "Loaded Specialty",
    desc: "Our towering street-style Mexican sandwich stacked with refried beans, fried egg, melted mozzarella, ham, grilled steak, sliced franks, crisp lettuce, tomato, mayo, and jalapeño.",
    meta: "Steak · Ham · Egg · Mozzarella · Jalapeño",
    orderValue: "Torta Cubana ($17)",
  },
  {
    id: "torta-clasica",
    category: "tortas",
    nameKey: "m8Name",
    descKey: "m8Desc",
    tagKey: "tagWithFries",
    metaKey: "m8Meta",
    name: "Torta Clásica & Fries",
    price: "$15.00",
    tag: "Served w/ Fries",
    desc: "Warm, crusty toasted telera roll filled with your choice of meat (Al Pastor con jamón, Asada, Pollo, Chorizo, or Carnitas), sweet caramelized onions, lettuce, tomato, and melted cheese.",
    meta: "Choice of meat · Grilled onions · French fries",
    orderValue: "Torta Clásica & Fries ($15)",
  },
  {
    id: "quesadilla-burrito",
    category: "tortas",
    nameKey: "m9Name",
    descKey: "m9Desc",
    tagKey: "tagComfort",
    metaKey: "m9Meta",
    name: "Grilled Quesadilla or Burrito",
    price: "$15.00",
    tag: "Hearty Plate",
    desc: "Large flour tortilla toasted golden on the griddle and stuffed with steak, chicken, chorizo, or pork, caramelized onions, and melted cheese. Served with seasoned rice and fresh salad.",
    meta: "Choice of meat · Served w/ rice & salad",
    orderValue: "Quesadilla or Burrito ($15)",
  },

  // SPECIALTIES (3)
  {
    id: "carne-asada-plate",
    category: "specialties",
    nameKey: "m10Name",
    descKey: "m10Desc",
    tagKey: "tagSignature",
    metaKey: "m10Meta",
    name: "Carne Asada Platter",
    price: "$18.00",
    tag: "Cantina Signature",
    desc: "Marinated, flame-seared steak served with four warm corn tortillas, velvety refried beans, seasoned rice, fresh sliced avocado, queso, pico de gallo, and fresh lime.",
    meta: "4 corn tortillas · Rice · Beans · Avocado",
    orderValue: "Carne Asada Platter ($18)",
  },
  {
    id: "pollo-con-tajadas",
    category: "specialties",
    nameKey: "m11Name",
    descKey: "m11Desc",
    tagKey: "tagHonduran",
    metaKey: "m11Meta",
    name: "Pollo con Tajadas",
    price: "$15.00",
    tag: "Honduran Classic",
    desc: "Crispy golden seasoned fried chicken piled over freshly fried green plantain slices (tajadas), finished with crunchy cabbage slaw, bright pico de gallo, and signature Honduran dressing.",
    meta: "Crispy chicken · Green plantains · House dressing",
    orderValue: "Pollo con Tajadas ($15)",
  },
  {
    id: "yuca-con-chicharron",
    category: "specialties",
    nameKey: "m12Name",
    descKey: "m12Desc",
    tagKey: "tagHonduran",
    metaKey: "m12Meta",
    name: "Yuca con Chicharrón",
    price: "$15.00",
    tag: "Honduran Classic",
    desc: "Tender boiled yuca topped with crackling crispy pork chicharrón, shredded cabbage, fresh pico de gallo, tangy pickled onions (encurtido), savory tomato salsa, and house dressing.",
    meta: "Yuca · Crispy pork · Encurtido · House salsa",
    orderValue: "Yuca con Chicharrón ($15)",
  },
];

export interface GalleryPhoto {
  image: ImageMetadata;
  category: "tacos" | "plates" | "truck";
  label: string;
  labelEs: string;
  caption: string;
  captionEs: string;
  alt: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    image: streetTacos,
    category: "tacos",
    label: "Foil-Wrapped Street Tacos",
    labelEs: "Tacos Callejeros",
    caption: "Corn tortilla street tacos topped with fresh cilantro, onions, lime wedges, and three homemade salsa cups.",
    captionEs: "Tacos en tortilla de maíz con cilantro fresco, cebolla, limón y tres salsas hechas en casa.",
    alt: "Foil-wrapped street tacos on warm corn tortillas with cilantro, onions, lime, and salsa cups at Taquería El Paso",
  },
  {
    image: tacoSalsas,
    category: "tacos",
    label: "Steak Taco & Fiery Red Salsa",
    labelEs: "Taco de Asada y Salsa Roja",
    caption: "Loaded corn tortilla steak taco served alongside our famous spicy Salsa Roja and bright mild salsa.",
    captionEs: "Taco de carne asada en tortilla de maíz acompañado de nuestra famosa Salsa Roja picante y salsa suave.",
    alt: "Close-up of a folded corn tortilla steak taco held above cups of spicy red salsa at Taquería El Paso",
  },
  {
    image: truckExterior,
    category: "truck",
    label: "Williamson Rd Truck & Patio",
    labelEs: "Food Truck y Mesas",
    caption: "Our red-and-yellow Taquería El Paso food truck at 4804 Williamson Rd NW with shaded red-umbrella picnic tables.",
    captionEs: "Nuestro food truck rojo y amarillo en 4804 Williamson Rd NW con mesas de picnic y sombrillas rojas.",
    alt: "Red-and-yellow Taquería El Paso food truck with OPEN sign, phone number (540) 240-7981, and red umbrella picnic tables on Williamson Rd",
  },
  {
    image: steakMontado,
    category: "plates",
    label: "Steak Montado & Beans",
    labelEs: "Bistec Montado y Frijoles",
    caption: "Grilled steak topped with two fried eggs, creamy refried black beans, crema, queso fresco, and sliced avocado.",
    captionEs: "Carne a la plancha con dos huevos fritos, frijoles refritos, crema, queso fresco y aguacate.",
    alt: "Plated steak montado topped with two fried eggs alongside refried black beans, crema, queso fresco, and avocado",
  },
  {
    image: beefBurrito,
    category: "plates",
    label: "Cheesy Beef & Rice Burrito",
    labelEs: "Burrito de Carne y Arroz",
    caption: "Hearty seasoned beef and rice burrito topped with melted cheese, savory red sauce, and fresh chopped cilantro.",
    captionEs: "Burrito abundante de carne sazonada y arroz bañado en salsa roja, queso derretido y cilantro fresco.",
    alt: "Takeout box filled with a seasoned beef and rice burrito topped with melted cheese, red sauce, and cilantro",
  },
  {
    image: grilledQuesadillas,
    category: "tacos",
    label: "Griddled Quesadillas",
    labelEs: "Quesadillas a la Plancha",
    caption: "Two golden-toasted flour tortilla quesadillas served with fresh lime wedges and sweet caramelized onions.",
    captionEs: "Dos quesadillas doradas a la plancha servidas con limones frescos y cebollas caramelizadas.",
    alt: "Two golden grilled flour tortilla quesadillas served with fresh lime wedges and caramelized onions",
  },
  {
    image: sweetPlantains,
    category: "plates",
    label: "Golden Plátanos Maduros",
    labelEs: "Plátanos Maduros Fritos",
    caption: "Caramelized fried sweet plantains served warm alongside silky refried black beans and Honduran-style crema.",
    captionEs: "Plátanos maduros dorados servidos calientitos con frijoles refritos cremosos y crema fresca.",
    alt: "Plate of golden-brown fried sweet plantains served alongside refried black beans and crema",
  },
  {
    image: menuBoard,
    category: "truck",
    label: "Roanoke Sidewalk Menu Board",
    labelEs: "Menú en Williamson Rd",
    caption: "Our full Roanoke truck menu featuring Mexican tacos, pupusas, tortas, pollo con tajadas, and Honduran specials.",
    captionEs: "Nuestro menú completo en Roanoke con tacos mexicanos, pupusas, tortas, pollo con tajadas y especialidades hondureñas.",
    alt: "Taquería El Paso sidewalk A-frame menu board listing Mexican and Honduran specialties with prices at 4804 Williamson Rd NW",
  },
];

export interface ReviewItem {
  author: string;
  initials: string;
  stars: number;
  highlight: string;
  highlightEs: string;
  text: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    author: "Gissell HL",
    initials: "GH",
    stars: 5,
    highlight: "Best Tacos in Roanoke",
    highlightEs: "Los Mejores Tacos de Roanoke",
    text: "10/10 The tacos are super delicious, the best in Roanoke! It's my favorite place, the food quality is the best!!!",
  },
  {
    author: "Kelly Babcock",
    initials: "KB",
    stars: 5,
    highlight: "Asada, Torta & Fiery Hot Sauce",
    highlightEs: "Asada, Torta y Salsa Picante",
    text: "One of my favorite places in the area. Always delicious, always fresh. Super nice folks. Highly recommend. Asada tacos and torta special. Beware… The hot sauce will light you up 😉",
  },
  {
    author: "Sai Karyala",
    initials: "SK",
    stars: 5,
    highlight: "Pupusas, Tripa & Both Salsas",
    highlightEs: "Pupusas, Tripa y Dos Salsas",
    text: "Everything from their limited menu is tasty. The Pork and Cheese Papusa and authentic Tripa (Tripe) Mexican Taco... so good. The Papusa comes with cabbage salad and pickled onions. There is very hot red and mild green sauces. I slather mine with lot of green sauce and a little bit of red.",
  },
  {
    author: "Eric West",
    initials: "EW",
    stars: 5,
    highlight: "Pineapple Pastor & Salsa Verde",
    highlightEs: "Tacos al Pastor con Piña",
    text: "This is essentially the same restaurant that owner Josue Vazquez operated inside Tienda Latina Emily in Christiansburg. My beloved pineapple-y Pastor Tacos with caramelized onions and salsa verde are still on the menu... the outdoor seating is very nice.",
  },
  {
    author: "Victor Zimbardi",
    initials: "VZ",
    stars: 5,
    highlight: "San Diego–Level Authenticity",
    highlightEs: "Auténtico Sabor Mexicano",
    text: "Couldn't give this place enough stars! I was born and raised in San Diego where I was able to enjoy a lot of true authentic Mexican food, and this place has it! Go ahead and press the navigate button and head over there!",
  },
  {
    author: "Dorecia",
    initials: "DO",
    stars: 5,
    highlight: "Roanoke's Favorite Gem",
    highlightEs: "Joya Favorita en Roanoke",
    text: "Mouth watering good food. Customer service excellent. Definitely new fave gem.",
  },
];

export const AMENITIES = [
  { key: "am1", label: "Shaded Umbrella Picnic Seating" },
  { key: "am2", label: "Free Parking Lot & Street Parking" },
  { key: "am3", label: "Wheelchair Accessible Lot & Seating" },
  { key: "am4", label: "Dine-In, Takeout & Delivery" },
  { key: "am5", label: "Credit & Debit Cards Accepted" },
  { key: "am6", label: "Good for Kids & Groups" },
];
