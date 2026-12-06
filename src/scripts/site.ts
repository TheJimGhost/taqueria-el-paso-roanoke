/* ==========================================================================
   Taquería El Paso — Interactive Behavior & Bilingual Support (TS)
   4804 Williamson Rd NW, Roanoke, VA 24012 · (540) 240-7981
   ========================================================================== */

type Lang = "en" | "es";

interface I18nDict {
  [key: string]: string | ((timeStr: string) => string);
  statusOpen: (closeStr: string) => string;
  statusClosedToday: (openStr: string) => string;
  statusClosedNext: (openStr: string) => string;
  errName: string;
}

const SHOP_PHONE_E164 = "+15402407981";

// Open 7 days a week: 9:00 AM – 9:00 PM Eastern Time
const HOURS: Record<number, [number, number]> = {
  0: [9 * 60, 21 * 60],
  1: [9 * 60, 21 * 60],
  2: [9 * 60, 21 * 60],
  3: [9 * 60, 21 * 60],
  4: [9 * 60, 21 * 60],
  5: [9 * 60, 21 * 60],
  6: [9 * 60, 21 * 60],
};

const I18N: Record<Lang, I18nDict> = {
  en: {
    skip: "Skip to main content",
    brandSub: "Williamson Rd · Roanoke, VA",
    navMenu: "Menu",
    navSalsas: "Hot Sauce",
    navStory: "Our Story",
    navGallery: "Gallery",
    navReviews: "Reviews",
    navVisit: "Visit",
    orderPickup: "Order Ahead",
    langLabel: "Language / Idioma",
    callNow: "Call (540) 240-7981",
    openDirections: "Get Directions",

    heroReviewChip: "(437 Google Reviews)",
    heroEyebrow: "Bienvenidos · Mexican & Honduran Street Kitchen",
    heroTitle: "Fire-Kissed Tacos.<br /><em>Handmade Masa &amp; Soul.</em>",
    heroLead:
      "From warm corn-tortilla street tacos and griddled pork-and-cheese pupusas to loaded tortas, pollo con tajadas, and our legendary homemade red & green salsas—cooked fresh to order every day on Williamson Road.",
    exploreMenu: "Explore the Menu",
    callOrder: "Call (540) 240-7981",
    getDirectionsShort: "Directions",
    factLocationK: "Location",
    factHoursK: "Hours",
    factHoursV: "Open 7 Days · 9 AM – 9 PM",
    factPriceK: "Typical Meal",
    factPriceV: "$10–$20 · Dine-In, Takeout & Delivery",
    heroBadgeTop: "Williamson Rd Patio",
    heroBadgeBottom: "Shaded Picnic Tables & Free Parking",
    heroInsetCap: "Fresh Off the Comal · House Salsas",
    ribReviews: "437 verified Roanoke & NRV diners",
    ribDualTitle: "Mexican & Honduran Kitchen",
    ribDualSub: "Tacos, pupusas, tortas & tajadas",
    ribSalsaTitle: "Two Housemade Salsas",
    ribSalsaSub: "Fiery Salsa Roja & cool Salsa Verde",
    ribLangTitle: "English & Español",
    ribLangSub: "Cards accepted · Kids & groups welcome",

    menuEyebrow: "Cooked Fresh to Order",
    menuTitle: "Tacos, Pupusas, Tortas & Specialties",
    menuIntro:
      "Every order comes hot from the flat-top with fresh lime, cilantro, onions, and our famous housemade red and green sauces. Walk up to the window or call ahead for quick pickup.",
    tabAll: "All Menu",
    tabTacos: "Tacos",
    tabPupusas: "Pupusas",
    tabTortas: "Tortas",
    tabSpecialties: "Specialties",

    tagBestSeller: "Most Popular",
    tagTraditional: "Traditional",
    tagCrispy: "Crispy Classic",
    tagFanFav: "Fan Favorite",
    tagHandmade: "Handmade Masa",
    tagHouseKing: "Loaded Specialty",
    tagWithFries: "Served w/ Fries",
    tagComfort: "Hearty Plate",
    tagSignature: "Cantina Signature",
    tagHonduran: "Honduran Classic",

    m1Name: "Mexican Street Tacos (Order)",
    m1Desc:
      "Warm corn tortillas piled high with fresh onion, cilantro, lime, and our fiery red & mild green salsas. Choose Asada, Pastor with pineapple, Pollo, Chorizo, Carnitas, or crispy Tripa.",
    m1Meta: "Asada · Pastor · Pollo · Chorizo · Carnitas · Tripa",

    m2Name: "Tacos de Lengua (Order)",
    m2Desc:
      "Slow-braised, melt-in-your-mouth beef tongue seared on the flat-top and tucked into double corn tortillas with diced white onion, fresh cilantro, lime, and house salsas.",
    m2Meta: "Slow-braised beef tongue · House salsas",

    m3Name: "Crispy Tacos Dorados",
    m3Desc:
      "Golden-fried seasoned chicken tacos crowned with finely shredded cabbage, vibrant house pico de gallo, fresh cilantro, a splash of lime, and creamy traditional dressing.",
    m3Meta: "Seasoned chicken · Cabbage · Pico · Dressing",

    m4Name: "Pork & Cheese Pupusas",
    m4Desc:
      "Hand-patted thick corn masa griddled until blistered and stuffed with savory chicharrón pork and melted queso. Served with crisp cabbage curtido, pickled onions, and house sauces.",
    m4Meta: "Chicharrón y Queso · Curtido & Encurtido",

    m5Name: "Melted Cheese Pupusas",
    m5Desc:
      "Freshly pressed golden masa cakes oozing with warm stretches of rich melted cheese. Paired with our tangy cabbage salad, pickled red onions, and mild green or spicy red salsa.",
    m5Meta: "Queso · Vegetarian · Curtido & Salsa",

    m6Name: "Seasoned Bean Pupusas",
    m6Desc:
      "Warm griddled masa filled with velvety slow-simmered refried beans (ask to add cheese for revuelta style), finished on the comal and served with crisp curtido and house salsas.",
    m6Meta: "Frijoles · Served hot off the comal",

    m7Name: "Torta Cubana",
    m7Desc:
      "Our towering street-style Mexican sandwich stacked with refried beans, fried egg, melted mozzarella, ham, grilled steak, sliced franks, crisp lettuce, tomato, mayo, and jalapeño.",
    m7Meta: "Steak · Ham · Egg · Mozzarella · Jalapeño",

    m8Name: "Torta Clásica & Fries",
    m8Desc:
      "Warm, crusty toasted telera roll filled with your choice of meat (Al Pastor con jamón, Asada, Pollo, Chorizo, or Carnitas), sweet caramelized onions, lettuce, tomato, and melted cheese.",
    m8Meta: "Choice of meat · Grilled onions · French fries",

    m9Name: "Grilled Quesadilla or Burrito",
    m9Desc:
      "Large flour tortilla toasted golden on the griddle and stuffed with steak, chicken, chorizo, or pork, caramelized onions, and melted cheese. Served with seasoned rice and fresh salad.",
    m9Meta: "Choice of meat · Served w/ rice & salad",

    m10Name: "Carne Asada Platter",
    m10Desc:
      "Marinated, flame-seared steak served with four warm corn tortillas, velvety refried beans, seasoned rice, fresh sliced avocado, queso, pico de gallo, and fresh lime.",
    m10Meta: "4 corn tortillas · Rice · Beans · Avocado",

    m11Name: "Pollo con Tajadas",
    m11Desc:
      "Crispy golden seasoned fried chicken piled over freshly fried green plantain slices (tajadas), finished with crunchy cabbage slaw, bright pico de gallo, and signature Honduran dressing.",
    m11Meta: "Crispy chicken · Green plantains · House dressing",

    m12Name: "Yuca con Chicharrón",
    m12Desc:
      "Tender boiled yuca topped with crackling crispy pork chicharrón, shredded cabbage, fresh pico de gallo, tangy pickled onions (encurtido), savory tomato salsa, and house dressing.",
    m12Meta: "Yuca · Crispy pork · Encurtido · House salsa",

    orderThis: "Order Ahead →",
    cenaTag: "Honduran Dinner Feature · $15.00",
    cenaTitle: "Cena Típica Hondureña",
    cenaDesc:
      "Grilled carne asada, fried egg, velvety refried beans, caramelized sweet ripe plantains (plátano maduro), queso fresco, sliced avocado, and warm corn tortillas.",
    orderCena: "Order Cena Típica",

    salsaEyebrow: "Made Fresh Daily · Roanoke Legend",
    salsaTitle: "Homemade Hot Sauce Worth the Drive",
    salsaIntro:
      "Ask any regular on Williamson Road what makes Taquería El Paso unforgettable and they'll point straight to our two housemade salsas. Every order includes cups of both—so you can dial in your exact heat.",
    rojaBadge: "Very Hot · Fiery",
    rojaTitle: "Salsa Roja",
    rojaDesc:
      "Deep crimson, smoky roasted chilies with serious punch. A few drops wake up carne asada, tripa, and tortas instantly—respect the heat!",
    rojaQuote: "“Beware… The hot sauce will light you up.” — Kelly B., Google Review",
    verdeBadge: "Mild · Bright & Creamy",
    verdeTitle: "Salsa Verde",
    verdeDesc:
      "Cool, bright green salsa layered with fresh herbs and gentle tang. Pour it generously over pineapple al pastor tacos, quesadillas, and warm pupusas.",
    verdeQuote: "“I slather mine with a lot of green sauce and a little bit of red.” — Sai K., Google Review",
    salsaTipTag: "Pro Move",
    salsaTipText:
      "Order your tacos or pupusas with both salsas on the side—layer Salsa Verde first for freshness, then finish with a drizzle of Salsa Roja.",
    salsaPhotoCap:
      "Steak taco dipped straight into our smoky Salsa Roja — made fresh every morning.",

    storyEyebrow: "Our Roots · Owner Josue Vazquez",
    storyTitle: "From Humble Food Truck to Roanoke’s Favorite Corner",
    storyP1:
      "Longtime fans remember owner Josue Vazquez from the original taco truck in Christiansburg and the bustling counter inside Tienda Latina Emily. Today, those exact same beloved recipes—pineapple-kissed Pastor tacos, carne asada, handmade pupusas, and Honduran comfort plates—are sizzling daily at our vibrant red-and-yellow kitchen on Williamson Road.",
    storyP2:
      "Pull into our free lot, order straight from the window, and grab a seat under the red patio umbrellas—or call ahead at (540) 240-7981 so your tacos, tortas, and tajadas are piping hot the minute you arrive.",
    heritageLabel: "Reviews Across Roanoke & the NRV",
    am1: "Shaded Umbrella Picnic Seating",
    am2: "Free Parking Lot & Street Parking",
    am3: "Wheelchair Accessible Lot & Seating",
    am4: "Dine-In, Takeout & Delivery",
    am5: "Credit & Debit Cards Accepted",
    am6: "Good for Kids & Groups",
    visitWilliamson: "Navigate to 4804 Williamson Rd",

    galleryEyebrow: "Real Plates · Real Flavor",
    galleryTitle: "Straight Off the Plancha",
    galAll: "All Photos",
    galTacos: "Tacos & Salsas",
    galPlates: "Plates & Sides",
    galTruck: "Truck & Menu",

    reviewsEyebrow: "Verified Google Reviews",
    reviewsTitle: "Loved by 437+ Roanoke Diners",
    scoreMeta: "4.7 average across 437 Google reviews",
    readAllReviews: "Read All Reviews on Google Maps →",
    googleReviewer: "Verified Google Review",

    visitEyebrow: "Location & Hours",
    visitTitle: "Find Us on Williamson Road",
    addressHeading: "Address",
    parkingNote:
      "Free on-site parking lot & street parking · Wheelchair accessible · Plus Code 828W+26",
    phoneHeading: "Phone & Social",
    socialNote: "Follow us: @Taqueriaelpaso · No reservations needed — fast counter service",
    hoursHeading: "Hours of Operation",
    dayMon: "Monday",
    dayTue: "Tuesday",
    dayWed: "Wednesday",
    dayThu: "Thursday",
    dayFri: "Friday",
    daySat: "Saturday",
    daySun: "Sunday",
    mapCardTitle: "Look for the Red & Yellow Truck with Red Umbrellas",
    mapCardSub:
      "Right at 4804 Williamson Rd NW in Roanoke with pull-in parking and shaded outdoor picnic tables.",

    footerTag: "Mexican & Honduran Street Kitchen",
    footerDesc:
      "Authentic street tacos, handmade pupusas, loaded tortas, Honduran classics, and fresh homemade salsas served daily on Williamson Road in Roanoke, Virginia.",
    footerExplore: "Explore",
    footerVisit: "Visit & Contact",
    footerHours: "Open Daily · 9:00 AM – 9:00 PM",
    footerRights: "All rights reserved · Se habla Español.",
    backTop: "Back to top ↑",
    stickyCall: "Call",
    stickyMap: "Directions",

    modalEyebrow: "Taquería El Paso · 4804 Williamson Rd",
    modalTitle: "Quick Pickup / Call-Ahead Order",
    modalSub:
      "Build your order below and we'll prepare an instant text or direct call to our window at (540) 240-7981 so your food is sizzling hot when you pull up.",
    lblDish: "Main Dish",
    lblProtein: "Meat / Filling Choice",
    lblSalsa: "Homemade Salsa",
    lblPickup: "Pickup Timing",
    lblName: "Your Name",
    lblNotes: "Extra Notes (Optional)",
    prepareOrder: "Prepare Pickup Order",
    confirmEyebrow: "Ready for the Plancha",
    confirmTitle: "Your Order Summary Is Ready",
    confirmSub:
      "Send your pre-filled text directly to Taquería El Paso or call our window to confirm pickup right now.",
    sendSms: "Text Order to (540) 240-7981",
    callDirect: "Call (540) 240-7981 Directly",
    editOrder: "Edit Order Details",
    errName: "Please enter your name so we can label your pickup order.",

    statusOpen: (closeStr) => `Open Now · Closes ${closeStr}`,
    statusClosedToday: (openStr) => `Closed · Opens Today at ${openStr}`,
    statusClosedNext: (openStr) => `Closed · Opens Tomorrow at ${openStr}`,
  },
  es: {
    skip: "Saltar al contenido principal",
    brandSub: "Williamson Rd · Roanoke, VA",
    navMenu: "Menú",
    navSalsas: "Salsas",
    navStory: "Historia",
    navGallery: "Galería",
    navReviews: "Reseñas",
    navVisit: "Visítanos",
    orderPickup: "Pedir Para Llevar",
    langLabel: "Idioma / Language",
    callNow: "Llamar (540) 240-7981",
    openDirections: "Cómo Llegar",

    heroReviewChip: "(437 Reseñas en Google)",
    heroEyebrow: "Bienvenidos · Cocina Mexicana y Hondureña",
    heroTitle: "Tacos al Comal.<br /><em>Masa Hecha a Mano.</em>",
    heroLead:
      "Desde tacos callejeros en tortilla de maíz y pupusas calientitas de chicharrón y queso hasta tortas cubanas, pollo con tajadas y nuestras legendarias salsas roja y verde hechas en casa cada día en Williamson Road.",
    exploreMenu: "Ver el Menú",
    callOrder: "Llamar (540) 240-7981",
    getDirectionsShort: "Cómo Llegar",
    factLocationK: "Ubicación",
    factHoursK: "Horario",
    factHoursV: "Abierto 7 Días · 9 AM – 9 PM",
    factPriceK: "Precio Promedio",
    factPriceV: "$10–$20 · Para Comer Aquí, Llevar o Entrega",
    heroBadgeTop: "Patio en Williamson Rd",
    heroBadgeBottom: "Mesas con Sombrillas y Parqueo Gratis",
    heroInsetCap: "Recién Hechos · Salsas de la Casa",
    ribReviews: "437 clientes verificados en Roanoke y NRV",
    ribDualTitle: "Sabor Mexicano y Hondureño",
    ribDualSub: "Tacos, pupusas, tortas y tajadas",
    ribSalsaTitle: "Dos Salsas Hechas en Casa",
    ribSalsaSub: "Salsa Roja picante y Salsa Verde suave",
    ribLangTitle: "Español e Inglés",
    ribLangSub: "Aceptamos tarjetas · Ideal para familias",

    menuEyebrow: "Preparado al Momento",
    menuTitle: "Tacos, Pupusas, Tortas y Especialidades",
    menuIntro:
      "Cada orden sale caliente de la plancha con limón fresco, cilantro, cebolla y nuestras famosas salsas roja y verde hechas en casa. Pasa por la ventanilla o llama antes para recoger rápido.",
    tabAll: "Todo el Menú",
    tabTacos: "Tacos",
    tabPupusas: "Pupusas",
    tabTortas: "Tortas",
    tabSpecialties: "Especialidades",

    tagBestSeller: "Más Popular",
    tagTraditional: "Tradicional",
    tagCrispy: "Crujientes",
    tagFanFav: "Favorito",
    tagHandmade: "Masa a Mano",
    tagHouseKing: "Especialidad",
    tagWithFries: "Con Papas Fritas",
    tagComfort: "Plato Completo",
    tagSignature: "De la Casa",
    tagHonduran: "Clásico Hondureño",

    m1Name: "Tacos Mexicanos (La Orden)",
    m1Desc:
      "Tortillas de maíz calientes con cebolla, cilantro fresco, limón y nuestras salsas roja picante y verde suave. Elige Asada, Pastor con piña, Pollo, Chorizo, Carnitas o Tripa doradita.",
    m1Meta: "Asada · Pastor · Pollo · Chorizo · Carnitas · Tripa",

    m2Name: "Tacos de Lengua (La Orden)",
    m2Desc:
      "Lengua de res cocida lentamente hasta quedar suave y dorada en la plancha, servida en tortilla de maíz con cebolla blanca, cilantro fresco, limón y salsas de la casa.",
    m2Meta: "Lengua suave a la plancha · Salsas caseras",

    m3Name: "Tacos Dorados de Pollo",
    m3Desc:
      "Tacos dorados crujientes rellenos de jugoso pollo sazonado, coronados con repollo fresco picado, pico de gallo vibrante, cilantro, un toque de limón y aderezo tradicional.",
    m3Meta: "Pollo sazonado · Repollo · Pico · Aderezo",

    m4Name: "Pupusas de Chicharrón y Queso",
    m4Desc:
      "Masa gruesa de maíz hecha a mano y asada al comal, rellena de chicharrón sabroso y queso derretido. Servidas con ensalada de repollo (curtido), encurtido y salsas de la casa.",
    m4Meta: "Chicharrón y Queso · Curtido y Encurtido",

    m5Name: "Pupusas de Queso",
    m5Desc:
      "Pupusas doraditas rellenas de abundante queso derretido. Acompañadas de curtido fresco de repollo, cebolla encurtida y salsa verde suave o roja picante.",
    m5Meta: "Queso · Vegetariano · Curtido y Salsa",

    m6Name: "Pupusas de Frijoles",
    m6Desc:
      "Masa dorada en el comal rellena de frijoles refritos cremosos y bien sazonados (pídelas con queso si prefieres), servidas con curtido fresco y salsas caseras.",
    m6Meta: "Frijoles · Calientes directo del comal",

    m7Name: "Torta Cubana",
    m7Desc:
      "Nuestra torta mexicana gigante con frijoles refritos, huevo, queso mozzarella, jamón, carne asada, salchicha, lechuga, tomate, mayonesa y jalapeño.",
    m7Meta: "Asada · Jamón · Huevo · Mozzarella · Jalapeño",

    m8Name: "Torta Clásica con Papas",
    m8Desc:
      "Pan tostado relleno con tu carne favorita (Al Pastor con jamón, Asada, Pollo, Chorizo o Carnitas), cebolla asada caramelizada, lechuga, tomate y queso. Servida con papas fritas.",
    m8Meta: "Carne a elegir · Cebolla asada · Papas fritas",

    m9Name: "Quesadilla o Burrito a la Plancha",
    m9Desc:
      "Tortilla de harina grande dorada a la plancha y rellena de bistec, pollo, chorizo o cerdo, cebolla asada y queso derretido. Servida con arroz y ensalada fresca.",
    m9Meta: "Carne a elegir · Con arroz y ensalada",

    m10Name: "Plato de Carne Asada",
    m10Desc:
      "Carne asada marinada a la plancha servida con cuatro tortillas de maíz, frijoles refritos, arroz, aguacate fresco, queso, pico de gallo y limón.",
    m10Meta: "4 tortillas de maíz · Arroz · Frijoles · Aguacate",

    m11Name: "Pollo con Tajadas",
    m11Desc:
      "Pollo frito crujiente y sazonado sobre tajadas de plátano verde frito, acompañado de ensalada de repollo, pico de gallo fresco y aderezo tradicional hondureño.",
    m11Meta: "Pollo frito · Plátano verde · Aderezo tradicional",

    m12Name: "Yuca con Chicharrón",
    m12Desc:
      "Yuca suave servida con chicharrón crujiente, repollo fresco, pico de gallo, cebolla encurtida, salsa de tomate y nuestro aderezo especial de la casa.",
    m12Meta: "Yuca · Chicharrón · Encurtido · Salsa casera",

    orderThis: "Pedir Ahora →",
    cenaTag: "Plato Hondureño Especial · $15.00",
    cenaTitle: "Cena Típica Hondureña",
    cenaDesc:
      "Carne asada a la plancha, huevo frito, frijoles refritos, plátano maduro dulce, queso fresco, aguacate y tortillas de maíz calientitas.",
    orderCena: "Pedir Cena Típica",

    salsaEyebrow: "Hechas Cada Mañana · Leyenda en Roanoke",
    salsaTitle: "Salsas Caseras Que Valen el Viaje",
    salsaIntro:
      "Pregunta a cualquier cliente frecuente en Williamson Road qué hace inolvidable a Taquería El Paso y te hablará de nuestras dos salsas caseras. Cada orden lleva ambas para que ajustes tu nivel de picante.",
    rojaBadge: "Muy Picante · Brava",
    rojaTitle: "Salsa Roja",
    rojaDesc:
      "Chiles tostados con sabor ahumado y picor intenso. Unas gotas despiertan tus tacos de asada, tripa o tortas al instante — ¡pica sabroso!",
    rojaQuote: "“Cuidado… La salsa picante te va a encender.” — Kelly B., Reseña en Google",
    verdeBadge: "Suave · Fresca y Cremosa",
    verdeTitle: "Salsa Verde",
    verdeDesc:
      "Fresca, suave y llena de sabor natural. Ideal para bañar generosamente los tacos al pastor con piña, quesadillas y pupusas calientes.",
    verdeQuote: "“Le pongo mucha salsa verde y un toque de roja.” — Sai K., Reseña en Google",
    salsaTipTag: "Tip de la Casa",
    salsaTipText:
      "Pide tus tacos o pupusas con ambas salsas aparte: agrega Salsa Verde primero por su frescura y termina con unas gotas de Salsa Roja.",
    salsaPhotoCap:
      "Taco de carne asada listo para nuestra Salsa Roja ahumada — preparada fresca cada mañana.",

    storyEyebrow: "Nuestras Raíces · Dueño Josue Vazquez",
    storyTitle: "De Food Truck a Rincón Favorito de Roanoke",
    storyP1:
      "Quienes nos conocen desde hace años recuerdan a Josue Vazquez desde la troca original en Christiansburg y la cocina dentro de Tienda Latina Emily. Hoy esas mismas recetas — tacos al pastor con piña, carne asada, pupusas hechas a mano y platos hondureños — se preparan cada día en nuestro food truck rojo y amarillo en Williamson Road.",
    storyP2:
      "Estaciónate gratis en nuestro lote, ordena directo en la ventanilla y disfruta bajo las sombrillas rojas — o llama antes al (540) 240-7981 para que tu pedido salga caliente en cuanto llegues.",
    heritageLabel: "Reseñas en Roanoke y el NRV",
    am1: "Mesas de Picnic con Sombrillas",
    am2: "Estacionamiento Gratis en Lote y Calle",
    am3: "Acceso y Mesas Para Silla de Ruedas",
    am4: "Comer Aquí, Para Llevar y Entrega",
    am5: "Aceptamos Tarjetas de Crédito y Débito",
    am6: "Ideal para Niños y Grupos",
    visitWilliamson: "Cómo llegar a 4804 Williamson Rd",

    galleryEyebrow: "Platos Reales · Sabor Auténtico",
    galleryTitle: "Directo de la Plancha",
    galAll: "Todas",
    galTacos: "Tacos y Salsas",
    galPlates: "Platos y Acompañantes",
    galTruck: "Food Truck y Menú",

    reviewsEyebrow: "Reseñas Verificadas en Google",
    reviewsTitle: "Recomendados por 437+ Clientes",
    scoreMeta: "4.7 promedio en 437 reseñas de Google",
    readAllReviews: "Ver Todas las Reseñas en Google Maps →",
    googleReviewer: "Reseña Verificada en Google",

    visitEyebrow: "Ubicación y Horario",
    visitTitle: "Encuéntranos en Williamson Road",
    addressHeading: "Dirección",
    parkingNote:
      "Estacionamiento gratis en lote y calle · Acceso para silla de ruedas · Plus Code 828W+26",
    phoneHeading: "Teléfono y Redes",
    socialNote: "Síguenos: @Taqueriaelpaso · Sin reservación — servicio rápido en ventanilla",
    hoursHeading: "Horario de Atención",
    dayMon: "Lunes",
    dayTue: "Martes",
    dayWed: "Miércoles",
    dayThu: "Jueves",
    dayFri: "Viernes",
    daySat: "Sábado",
    daySun: "Domingo",
    mapCardTitle: "Busca el Food Truck Rojo y Amarillo con Sombrillas Rojas",
    mapCardSub:
      "En 4804 Williamson Rd NW en Roanoke con estacionamiento cómodo y mesas de picnic al aire libre.",

    footerTag: "Cocina Mexicana y Hondureña",
    footerDesc:
      "Tacos callejeros auténticos, pupusas hechas a mano, tortas, especialidades hondureñas y salsas frescas hechas en casa todos los días en Williamson Road, Roanoke, VA.",
    footerExplore: "Explorar",
    footerVisit: "Visítanos y Contacto",
    footerHours: "Abierto Todos los Días · 9:00 AM – 9:00 PM",
    footerRights: "Todos los derechos reservados · English & Español.",
    backTop: "Volver arriba ↑",
    stickyCall: "Llamar",
    stickyMap: "Cómo Llegar",

    modalEyebrow: "Taquería El Paso · 4804 Williamson Rd",
    modalTitle: "Pedido Rápido Para Recoger",
    modalSub:
      "Arma tu orden abajo y prepararemos un mensaje de texto o llamada directa a la ventanilla al (540) 240-7981 para que tu comida esté lista al llegar.",
    lblDish: "Plato Principal",
    lblProtein: "Carne / Relleno",
    lblSalsa: "Salsa Casera",
    lblPickup: "Hora de Recogida",
    lblName: "Tu Nombre",
    lblNotes: "Notas Extras (Opcional)",
    prepareOrder: "Preparar Pedido",
    confirmEyebrow: "Listo para la Plancha",
    confirmTitle: "Tu Resumen de Pedido Está Listo",
    confirmSub:
      "Envía el texto prellenado directo a Taquería El Paso o llama a la ventanilla para confirmar tu recogida.",
    sendSms: "Enviar Texto al (540) 240-7981",
    callDirect: "Llamar al (540) 240-7981",
    editOrder: "Editar Pedido",
    errName: "Por favor escribe tu nombre para etiquetar tu orden.",

    statusOpen: (closeStr) => `Abierto Ahora · Cierra ${closeStr}`,
    statusClosedToday: (openStr) => `Cerrado · Abre Hoy a las ${openStr}`,
    statusClosedNext: (openStr) => `Cerrado · Abre Mañana a las ${openStr}`,
  },
};

export function initSite(): void {
  let currentLang: Lang = "en";

  function formatMinutes(totalMins: number): string {
    const h24 = Math.floor(totalMins / 60);
    const m = totalMins % 60;
    const suffix = h24 >= 12 ? "PM" : "AM";
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
  }

  function getRoanokeClock(): { day: number; mins: number } {
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).formatToParts(now);

      const map: Record<string, string> = {};
      parts.forEach((p) => {
        map[p.type] = p.value;
      });
      const dayLookup: Record<string, number> = {
        Sun: 0,
        Mon: 1,
        Tue: 2,
        Wed: 3,
        Thu: 4,
        Fri: 5,
        Sat: 6,
      };
      const day = dayLookup[map.weekday] ?? now.getDay();
      const hour = Number(map.hour) % 24;
      const minute = Number(map.minute);
      return { day, mins: hour * 60 + minute };
    } catch {
      const now = new Date();
      return { day: now.getDay(), mins: now.getHours() * 60 + now.getMinutes() };
    }
  }

  function updateOpenStatus(): void {
    const { day, mins } = getRoanokeClock();
    const [openMins, closeMins] = HOURS[day];
    const tomorrowDay = (day + 1) % 7;
    const [tomorrowOpen] = HOURS[tomorrowDay];
    const dict = I18N[currentLang];

    let isOpen = false;
    let label = "";

    if (mins >= openMins && mins < closeMins) {
      isOpen = true;
      label = dict.statusOpen(formatMinutes(closeMins));
    } else if (mins < openMins) {
      isOpen = false;
      label = dict.statusClosedToday(formatMinutes(openMins));
    } else {
      isOpen = false;
      label = dict.statusClosedNext(formatMinutes(tomorrowOpen));
    }

    document.querySelectorAll(".js-open-status").forEach((pill) => {
      pill.classList.toggle("is-closed", !isOpen);
      const txt = pill.querySelector(".js-status-text");
      if (txt) txt.textContent = label;
    });

    document.querySelectorAll<HTMLElement>("#hours-list .hours-row").forEach((row) => {
      row.classList.toggle("is-today", Number(row.dataset.day) === day);
    });
  }

  function applyLanguage(lang: Lang): void {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = I18N[lang];

    document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      const val = dict[key];
      if (typeof val === "string") el.textContent = val;
    });

    document.querySelectorAll<HTMLElement>("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (!key) return;
      const val = dict[key];
      if (typeof val === "string") el.innerHTML = val;
    });

    // Update gallery labels
    document.querySelectorAll<HTMLButtonElement>("#gallery-grid .gallery-item").forEach((item) => {
      const lbl = item.querySelector(".js-gal-label");
      const text = lang === "es" ? item.dataset.labelEs : item.dataset.labelEn;
      if (lbl && text) lbl.textContent = text;
    });

    // Update review highlight pills
    document.querySelectorAll<HTMLElement>(".js-rev-highlight").forEach((pill) => {
      const text = lang === "es" ? pill.dataset.hlEs : pill.dataset.hlEn;
      if (text) pill.textContent = text;
    });

    document.querySelectorAll<HTMLButtonElement>(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    updateOpenStatus();
  }

  document.querySelectorAll<HTMLButtonElement>(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.lang === "es" ? "es" : "en";
      applyLanguage(target);
    });
  });

  // Sticky Header
  const header = document.getElementById("site-header");
  const onScroll = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 36);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile Drawer
  const drawer = document.getElementById("mobile-drawer");
  const navToggle = document.getElementById("nav-toggle");

  function setDrawerOpen(open: boolean): void {
    if (!drawer || !navToggle) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    navToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("no-scroll", open);
  }

  navToggle?.addEventListener("click", () => {
    setDrawerOpen(!drawer?.classList.contains("is-open"));
  });

  document.querySelectorAll("[data-close-drawer]").forEach((el) => {
    el.addEventListener("click", () => setDrawerOpen(false));
  });

  // Interactive Menu Tabs (All, Tacos, Pupusas, Tortas, Specialties)
  const menuTabs = document.querySelectorAll<HTMLButtonElement>("[data-menu-filter]");
  const menuCards = document.querySelectorAll<HTMLElement>("#menu-grid .menu-card");

  menuTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.menuFilter ?? "all";
      menuTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      menuCards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Gallery Filtering & Keyboard Lightbox
  const galleryFilters = document.querySelectorAll<HTMLButtonElement>("[data-gallery-filter]");
  const galleryItems = Array.from(
    document.querySelectorAll<HTMLButtonElement>("#gallery-grid .gallery-item")
  );

  galleryFilters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.galleryFilter ?? "all";
      galleryFilters.forEach((b) => b.classList.toggle("is-active", b === btn));
      galleryItems.forEach((item) => {
        const show = filter === "all" || item.dataset.cat === filter;
        item.classList.toggle("is-hidden", !show);
      });
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img") as HTMLImageElement | null;
  const lbCaption = document.getElementById("lightbox-caption");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");
  let activeGalleryIndex = 0;

  function visibleGalleryItems(): HTMLButtonElement[] {
    return galleryItems.filter((item) => !item.classList.contains("is-hidden"));
  }

  function renderLightbox(index: number): void {
    const items = visibleGalleryItems();
    if (!items.length || !lbImg || !lbCaption) return;
    activeGalleryIndex = (index + items.length) % items.length;
    const item = items[activeGalleryIndex];
    lbImg.src = item.dataset.full || "";
    lbImg.alt = item.querySelector("img")?.alt || "";
    const cap =
      currentLang === "es"
        ? item.dataset.captionEs || item.dataset.captionEn || ""
        : item.dataset.captionEn || "";
    lbCaption.textContent = cap;
  }

  function openLightbox(item: HTMLButtonElement): void {
    const items = visibleGalleryItems();
    const idx = items.indexOf(item);
    renderLightbox(idx >= 0 ? idx : 0);
    lightbox?.classList.add("is-open");
    lightbox?.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeLightbox(): void {
    lightbox?.classList.remove("is-open");
    lightbox?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => openLightbox(item));
  });

  lbPrev?.addEventListener("click", () => renderLightbox(activeGalleryIndex - 1));
  lbNext?.addEventListener("click", () => renderLightbox(activeGalleryIndex + 1));
  document.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  // Pickup Order Modal
  const modal = document.getElementById("order-modal");
  const orderForm = document.getElementById("order-form") as HTMLFormElement | null;
  const formView = document.getElementById("order-form-view");
  const confirmView = document.getElementById("order-confirm-view");
  const confirmSummary = document.getElementById("confirm-summary");
  const smsLaunchBtn = document.getElementById("sms-launch-btn") as HTMLAnchorElement | null;
  const resetBtn = document.getElementById("order-reset-btn");
  const errEl = document.getElementById("order-error");
  const dishSelect = document.getElementById("ord-dish") as HTMLSelectElement | null;

  function openOrderModal(preselectedDish?: string): void {
    if (!modal) return;
    if (preselectedDish && dishSelect) {
      const matched = Array.from(dishSelect.options).some((o) => o.value === preselectedDish);
      if (matched) dishSelect.value = preselectedDish;
    }
    if (formView && confirmView) {
      formView.hidden = false;
      confirmView.hidden = true;
    }
    if (errEl) errEl.textContent = "";
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeOrderModal(): void {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  document.querySelectorAll<HTMLElement>(".js-open-order").forEach((btn) => {
    btn.addEventListener("click", () => openOrderModal(btn.dataset.dish));
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeOrderModal);
  });

  resetBtn?.addEventListener("click", () => {
    if (formView && confirmView) {
      formView.hidden = false;
      confirmView.hidden = true;
    }
  });

  orderForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(orderForm);
    const dish = String(data.get("dish") || "");
    const protein = String(data.get("protein") || "");
    const salsa = String(data.get("salsa") || "");
    const pickup = String(data.get("pickup") || "");
    const name = String(data.get("name") || "").trim();
    const notes = String(data.get("notes") || "").trim();

    if (!name) {
      if (errEl) errEl.textContent = I18N[currentLang].errName;
      document.getElementById("ord-name")?.focus();
      return;
    }

    if (errEl) errEl.textContent = "";

    const notesPart = notes ? (currentLang === "es" ? ` | Notas: ${notes}` : ` | Notes: ${notes}`) : "";
    const smsBody =
      currentLang === "es"
        ? `Hola Taquería El Paso! Soy ${name}. Quisiera pedir para recoger (${pickup}): ${dish} — Carne/Relleno: ${protein} — Salsa: ${salsa}${notesPart}.`
        : `Hi Taquería El Paso! This is ${name}. I'd like to place a pickup order (${pickup}): ${dish} — Choice: ${protein} — Salsa: ${salsa}${notesPart}.`;

    if (smsLaunchBtn) {
      smsLaunchBtn.href = `sms:${SHOP_PHONE_E164}?body=${encodeURIComponent(smsBody)}`;
    }

    if (confirmSummary) {
      confirmSummary.innerHTML = "";
      const rows: [string, string][] = [
        [currentLang === "es" ? "Nombre" : "Name", name],
        [currentLang === "es" ? "Plato" : "Dish", dish],
        [currentLang === "es" ? "Carne / Relleno" : "Choice", protein],
        [currentLang === "es" ? "Salsa Casera" : "Homemade Salsa", salsa],
        [currentLang === "es" ? "Recogida" : "Pickup", pickup],
      ];
      if (notes) {
        rows.push([currentLang === "es" ? "Notas" : "Notes", notes]);
      }
      rows.forEach(([label, val]) => {
        const div = document.createElement("div");
        const strong = document.createElement("strong");
        strong.textContent = `${label}: `;
        div.appendChild(strong);
        div.appendChild(document.createTextNode(val));
        confirmSummary.appendChild(div);
      });
    }

    if (formView && confirmView) {
      formView.hidden = true;
      confirmView.hidden = false;
    }
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox?.classList.contains("is-open")) closeLightbox();
      else if (modal?.classList.contains("is-open")) closeOrderModal();
      else if (drawer?.classList.contains("is-open")) setDrawerOpen(false);
    } else if (lightbox?.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") renderLightbox(activeGalleryIndex - 1);
      if (e.key === "ArrowRight") renderLightbox(activeGalleryIndex + 1);
    }
  });

  // Scroll Reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Copyright Year & Live Open Status
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));
  }

  updateOpenStatus();
  window.setInterval(updateOpenStatus, 60000);
}
