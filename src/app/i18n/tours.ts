export const toursTranslations = {
  en: {
    eyebrow: "Mauritius Adventures",
    headingFirst: "Choose your",
    headingSecond: "Adventure",

    categories: {
      All: "All",
      Trekking: "Trekking",
      Canyoneering: "Canyoneering",
      Waterfalls: "Waterfalls",
    },

    tags: {
      Trekking: "Trekking",
      Canyoneering: "Canyoneering",
      Waterfall: "Waterfall",
    },

    featured: "Featured",
    price: "Price",
    hikingPrices: "Hiking Prices",
    canyoningPrice: "Canyoning Price",
    trekkingPrice: "Trekking Price",
    leMornePrices: "Le Morne Trekking Prices",
    halfLoop: "Half Loop",
    fullLoop: "Full Loop",
    standard: "Standard",
    sunrise: "Sunrise",
    sunset: "Sunset",
    perPerson: "Per person",
    bookAdventure: "Book This Adventure",

    bookingMessage: (title: string) =>
      `Hello HorizonMRU, I am interested in booking: ${title}. Please provide me with more information.`,
  },

  fr: {
    eyebrow: "Aventures à l'île Maurice",
    headingFirst: "Choisissez votre",
    headingSecond: "Aventure",

    categories: {
      All: "Toutes",
      Trekking: "Randonnée",
      Canyoneering: "Canyoning",
      Waterfalls: "Cascades",
    },

    tags: {
      Trekking: "Randonnée",
      Canyoneering: "Canyoning",
      Waterfall: "Cascade",
    },

    featured: "À découvrir",
    price: "Tarif",
    hikingPrices: "Tarifs randonnée",
    canyoningPrice: "Tarif canyoning",
    trekkingPrice: "Tarif randonnée",
    leMornePrices: "Tarifs randonnée Le Morne",
    halfLoop: "Petite boucle",
    fullLoop: "Boucle complète",
    standard: "Standard",
    sunrise: "Lever du soleil",
    sunset: "Coucher du soleil",
    perPerson: "Par personne",
    bookAdventure: "Réserver cette aventure",

    bookingMessage: (title: string) =>
      `Bonjour HorizonMRU, je souhaite réserver l'activité suivante : ${title}. Pourriez-vous me communiquer plus d'informations ?`,
  },

  de: {
    eyebrow: "Abenteuer auf Mauritius",
    headingFirst: "Wählen Sie Ihr",
    headingSecond: "Abenteuer",

    categories: {
      All: "Alle",
      Trekking: "Wandern",
      Canyoneering: "Canyoning",
      Waterfalls: "Wasserfälle",
    },

    tags: {
      Trekking: "Wandern",
      Canyoneering: "Canyoning",
      Waterfall: "Wasserfall",
    },

    featured: "Empfohlen",
    price: "Preis",
    hikingPrices: "Wanderpreise",
    canyoningPrice: "Canyoning-Preis",
    trekkingPrice: "Wanderpreis",
    leMornePrices: "Preise für die Le Morne Wanderung",
    halfLoop: "Kurze Rundtour",
    fullLoop: "Komplette Rundtour",
    standard: "Standard",
    sunrise: "Sonnenaufgang",
    sunset: "Sonnenuntergang",
    perPerson: "Pro Person",
    bookAdventure: "Dieses Abenteuer buchen",

    bookingMessage: (title: string) =>
      `Hallo HorizonMRU, ich interessiere mich für folgende Tour: ${title}. Könnten Sie mir bitte weitere Informationen geben?`,
  },
} as const;