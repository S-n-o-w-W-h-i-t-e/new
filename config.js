/* =====================================================================
   CLIENT CONFIG — the ONLY file you edit for a new business.
   Everything (shop details, colours, products, prices) lives here.
   ===================================================================== */

window.SITE = {
  name: "Varassiar",
  tagline: "Authentic Kerala chips & traditional snacks",
  description:
    "Buy authentic Kerala snacks & chips from Varassiar! Order online and get fresh homemade banana chips, murukku, and more.",
  url: "https://varassiar.in",
  storageKey: "varassiar-cart",      // unique per client so carts never mix

  // Contact. whatsappNumber must include country code, digits only.
  phoneDisplay: "9074807045",
  phoneTel: "+919074807045",
  whatsappNumber: "919074807045",

  // Images (paths relative to the site root)
  logo: "images/diflogo.webp",
  favicon: "images/favicon.ico",

  // Colours -> become CSS variables
  colors: {
    primary: "#8b0000",     // shop name, headings
    headerBg: "#FFFAF0",
    accent: "#FF5733",      // buttons
    accentHover: "#E74C3C",
    slideshowBg: "#1B1212",
    themeColor: "#E5D9F2"   // browser bar colour on mobile
  },

  // Delivery rule shown in the cart
  freeDeliveryMin: 500,

  // Optional one-time popup per session
  popup: { enabled: false, image: "images/popup.webp" },

  slides: [
    { img: "images/sarkaravaraty.webp", alt: "Sarkaravaratty" },
    { img: "images/mixture.webp", alt: "Mixture" },
    { img: "images/bananaedited.webp", alt: "Banana chips" }
  ],

  // "About" blocks on the home page
  about: [
    {
      title: "What makes us special?",
      text: "Varassiar is a renowned brand celebrated for its authentic Kerala chips and traditional snacks. The journey of this brand began with Mrs. Nirmala Varassiar, who, after retiring from her temple job, decided to channel her passion for making traditional Kerala delicacies into a business. Starting from her home kitchen, she gained popularity for the rich, authentic taste of her snacks. One of the unique aspects of Varassiar snacks is the exclusive use of coconut oil in their preparation.",
      image: "images/ammuma.webp",
      alt: "Founder"
    },
    {
      title: "Restoring Purity and Authenticity",
      text: "To restore this sacredness and purity, Varassiar committed to producing adulteration-free food, prepared with the love and care of a mother. By prioritizing quality and purity, the brand aims to honor the timeless tradition of treating food as life itself and to ensure every bite carries the essence of authenticity and trust.",
      image: "images/ammuma2.webp",
      alt: "Founder opening a new outlet"
    },
    {
      title: "Commitment to Quality and Hygiene",
      text: "Varassiar places a strong emphasis on hygiene and quality at every stage of production. Vegetables like banana, tapioca and taro are sourced from local marketplaces or directly from farmers to ensure freshness and support local communities. Other ingredients, such as gram, chili, and rice, are carefully procured, washed, dried, and powdered in-house to maintain control over quality. Advanced equipment is used for peeling and cutting, ensuring uniform size, enhanced hygiene, and precision in preparation.",
      image: "images/fry.webp",
      alt: "Banana chips being fried"
    }
  ],

  // Map section
  outletsText:
    "We have outlets at Karunagapally, Mavelikara, Kulanada, Adoor, Chengannur, Haripad and Thiruvalla. For precise location, refer to the map below.",
  mapEmbed:
    "https://www.google.com/maps/d/embed?mid=14-j3KWqd5TCZ4JsgjNgdCPETcwWOSRM&ehbc=2E312F&noprof=1",

  social: {
    instagram: "https://www.instagram.com/varassiar_chips",
    facebook: "https://www.facebook.com/varassiarchips",
    whatsapp: true,                // uses whatsappNumber above
    icons: {
      instagram: "images/insta.webp",
      facebook: "images/facebook.webp",
      whatsapp: "images/whatsapp.webp"
    }
  },

  footerLines: [
    "FSSAI Lic no: 11324002000018",
    "© 2026 Varassiar Chips. All rights reserved.",
    "Website developed by Madhav.S",
    "© 2026 Varassiar Chips. All rights reserved. The material on this site may not be reproduced, distributed, transmitted, cached or otherwise used, except with the prior written permission of Varassiar Chips.© 2026 Varassiar Chips."
  ]
};

/* Category order on the product page. id must match product.category */
window.CATEGORIES = [
  { id: "banana", label: "Banana Products" },
  { id: "sweet", label: "Sweet Products" },
  { id: "kappa", label: "Kappa Products" },
  { id: "murukk", label: "Murukk Products" },
  { id: "kadalamavu", label: "Kadalamavu Products" },
  { id: "special", label: "Special Products" },
  { id: "other", label: "Other Products" },
  { id: "curry", label: "Curry Powder" }
];

/* Products.
   variants: [{ label, price }]. The default selected variant is `def`
   (index) if given, else the 2nd variant when there are several.
   featured: true -> shown on the home page strip. */
window.PRODUCTS = [
  // banana
  { name: "Banana Chips", category: "banana", image: "catalog/banana/banana.webp",
    variants: [{ label: "80g", price: 90 }, { label: "250g", price: 240 }, { label: "350g", price: 330 }] },
  { name: "Sweet Banana Chips", category: "banana", image: "catalog/banana/sweet-banana.webp",
    variants: [{ label: "80g", price: 90 }, { label: "250g", price: 240 }] },
  { name: "Kayanurukk", category: "banana", image: "catalog/banana/kayanurukk.webp",
    variants: [{ label: "100g", price: 115 }, { label: "300g", price: 290 }, { label: "400g", price: 375 }] },
  { name: "Sarkaravaratty", category: "banana", image: "catalog/banana/sarkaravaratty.webp", featured: true,
    variants: [{ label: "100g", price: 120 }, { label: "350g", price: 360 }, { label: "500g", price: 500 }] },

  // sweet
  { name: "Maladu", category: "sweet", image: "catalog/sweet/maladu.webp",
    variants: [{ label: "100g", price: 110 }] },
  { name: "Avalose Unda", category: "sweet", image: "catalog/sweet/avaloseunda.webp",
    variants: [{ label: "150g", price: 120 }] },
  { name: "Avalose Podi With Sugar", category: "sweet", image: "catalog/special/avalosepodi.webp",
    variants: [{ label: "200g", price: 120 }] },

  // kappa
  { name: "Kappa Plain", category: "kappa", image: "catalog/kappa/kappaplain.webp",
    variants: [{ label: "150g", price: 160 }] },
  { name: "Kappa Chilli", category: "kappa", image: "catalog/kappa/kappachilly.webp", featured: true,
    variants: [{ label: "150g", price: 165 }] },
  { name: "Kappa Papadam", category: "kappa", image: "catalog/kappa/kappapappadam.webp",
    variants: [{ label: "120g", price: 120 }] },
  { name: "Kappa Kolli", category: "kappa", image: "catalog/kappa/kappakolli.webp",
    variants: [{ label: "200g", price: 175 }] },

  // murukk
  { name: "Murukk", category: "murukk", image: "catalog/murukk/murukk.webp", featured: true,
    variants: [{ label: "80g", price: 70 }, { label: "250g", price: 210 }] },

  // kadalamavu
  { name: "Mixture Plain", category: "kadalamavu", image: "catalog/kadalamavu/mixtureplain.webp",
    variants: [{ label: "100g", price: 100 }, { label: "350g", price: 280 }] },
  { name: "Mixture Spicy", category: "kadalamavu", image: "catalog/kadalamavu/mixturespicy.webp",
    variants: [{ label: "100g", price: 100 }, { label: "350g", price: 280 }] },
  { name: "Mixture Garlic", category: "kadalamavu", image: "catalog/kadalamavu/mixturegarlic.webp",
    variants: [{ label: "100g", price: 110 }, { label: "350g", price: 290 }] },
  { name: "Pakkavada", category: "kadalamavu", image: "catalog/kadalamavu/pakkavada.webp", featured: true,
    variants: [{ label: "200g", price: 180 }] },

  // special
  { name: "Avalose Podi Sugarless", category: "special", image: "catalog/special/avalosepodisugarless.webp",
    variants: [{ label: "200g", price: 115 }] },
  { name: "Chamanthi Podi", category: "special", image: "catalog/special/chammanthipodi.webp", featured: true, def: 0,
    variants: [{ label: "200g", price: 250 }, { label: "750g", price: 900 }] },
  { name: "Chembu Chips", category: "special", image: "catalog/special/chemb.webp", featured: true,
    variants: [{ label: "180g", price: 220 }] },
  { name: "Dosapodi", category: "special", image: "catalog/special/Dosapodi.webp",
    variants: [{ label: "200g", price: 140 }] },
  { name: "Kaliyadakka", category: "special", image: "catalog/special/kaliyadakka.webp",
    variants: [{ label: "125g", price: 115 }, { label: "400g", price: 320 }] },
  { name: "Kuzhalappam", category: "special", image: "catalog/special/kuzhalappam.webp",
    variants: [{ label: "225g", price: 200 }] },

  // other
  { name: "Ellu Vilayichathu", category: "other", image: "catalog/other/ellu.webp",
    variants: [{ label: "100g", price: 95 }] },
  { name: "Ellunda", category: "other", image: "catalog/other/elluunda.webp",
    variants: [{ label: "140g", price: 150 }] },
  { name: "Pappadam", category: "other", image: "catalog/other/pappadam.webp",
    variants: [{ label: "10 piece", price: 30 }, { label: "25 piece", price: 75 }] },
  { name: "Spicy Roasted Peanut", category: "other", image: "catalog/other/peanut.webp",
    variants: [{ label: "150g", price: 90 }] },

  // curry
  { name: "Rasam Podi", category: "curry", image: "catalog/curry/rasampodi.webp",
    variants: [{ label: "100g", price: 130 }] },
  { name: "Sambar Podi", category: "curry", image: "catalog/curry/sambarpodi.webp",
    variants: [{ label: "100g", price: 140 }] },
  { name: "Theeyal Kootu", category: "curry", image: "catalog/curry/theeyalkootu.webp",
    variants: [{ label: "100g", price: 120 }] }
];
