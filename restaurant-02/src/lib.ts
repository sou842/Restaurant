export const img = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}`;

export const I = {
  bg: "1506905925346-21bda4d32df4",
  plate: "1546069901-ba9599a7e63c",
  kebab: "1555939594-58d7cb561ad1",
  bowl: "1512621776951-a57141f2eefd",
  board: "1504674900247-0877df9cc836",
  orange: "1432139555190-58524dae6a55",
  dining: "1559339352-11d035aa65de",
  risotto: "1473093295043-cdd812d0e601",
  burrata: "1540189549336-e6e99c3679fe",
  bass: "1467003909585-2f8a72700288",
  pasta: "1551183053-bf91a1d81141",
  farm: "1464226184884-fa280b87c399",
  garden: "1414235077428-338989a2e8c0",
  table: "1528605248644-14dd04022da1",
  tomato: "1592924357228-91a4daadcfea",
  lunch: "1517248135467-4c7edcad34c4",
  cake: "1565958011703-44f9829ba187",
  night: "1555396273-367ea4eb4db5",
};

export const menuTabs: Record<string, { name: string; desc: string; price: string; img: string; tag?: string }[]> = {
  "Seasonal favorites": [
    { name: "Garden green risotto", desc: "Spring peas, asparagus, pecorino", price: "$28", img: I.risotto },
    { name: "Heirloom & burrata", desc: "Stone fruit, basil, aged balsamic", price: "$19", img: I.burrata, tag: "Vegetarian" },
    { name: "Wood-fired sea bass", desc: "Fennel, lemon butter, coastal herbs", price: "$36", img: I.bass },
    { name: "Charred spring greens", desc: "Whipped feta, almond, lemon", price: "$17", img: I.bowl, tag: "Vegan" },
  ],
  Lunch: [
    { name: "Market sandwich", desc: "Roasted veg, pesto, focaccia", price: "$16", img: I.lunch },
    { name: "Citrus grain bowl", desc: "Farro, avocado, orange, herbs", price: "$18", img: I.bowl, tag: "Vegan" },
    { name: "Tagliatelle al limone", desc: "Fresh pasta, lemon, parmesan", price: "$22", img: I.pasta },
  ],
  Dinner: [
    { name: "Slow-roasted lamb", desc: "Spring onion, mint salsa verde", price: "$42", img: I.kebab },
    { name: "Wood-fired sea bass", desc: "Fennel, lemon butter, coastal herbs", price: "$36", img: I.bass },
    { name: "Garden green risotto", desc: "Spring peas, asparagus, pecorino", price: "$28", img: I.risotto },
  ],
  "Wine & drinks": [
    { name: "Orchard spritz", desc: "Pear, elderflower, sparkling wine", price: "$14", img: I.orange },
    { name: "Local pinot noir", desc: "Glass · bottle from the valley", price: "$16", img: I.night },
    { name: "Lemon cake", desc: "Olive oil, whipped cream", price: "$11", img: I.cake },
  ],
};

export const values = [
  { icon: "sprout", title: "Local by nature", desc: "We work with small farms, responsible fisheries and makers who care as much as we do." },
  { icon: "leaf", title: "Less waste, more taste", desc: "Whole-ingredient cooking turns every harvest into something worth lingering over." },
  { icon: "heart", title: "Made with care", desc: "Our skilled team completes the picture, from the first prep to the last pour." },
  { icon: "sun", title: "Seasonal always", desc: "The menu changes with the harvest, so every visit tastes like right now." },
];

export const posts = [
  { tag: "In season", title: "A love letter to the late-summer tomato", date: "September 12 · 4 min read", img: I.tomato },
  { tag: "At the table", title: "The art of a slower Sunday lunch", date: "September 6 · 3 min read", img: I.table },
  { tag: "In the kitchen", title: "A little lemon. A whole lot of sunshine.", date: "August 28 · 5 min read", img: I.cake },
];

export const reviews = [
  { quote: "The kind of place where the food is beautiful, the welcome is genuine, and dinner somehow turns into your whole evening.", name: "David Mitchell", role: "A neighborhood regular" },
  { quote: "Every dish tastes like it was picked this morning. We come back every season to see what's new.", name: "Sara Alvarez", role: "Weekend brunch fan" },
  { quote: "Warm, unhurried and completely delicious. Our favorite spot for celebrating anything.", name: "Priya Shah", role: "Private dining guest" },
];

export const fullMenu: Record<string, { name: string; desc: string; price: string; tag?: string }[]> = {
  Starters: [
    { name: "Heirloom & burrata", desc: "Stone fruit, basil, aged balsamic", price: "$19", tag: "Vegetarian" },
    { name: "Charred spring greens", desc: "Whipped feta, almond, lemon", price: "$17", tag: "Vegan" },
    { name: "Roasted carrot soup", desc: "Cumin, yogurt, toasted seeds", price: "$13", tag: "Vegetarian" },
    { name: "Crispy artichokes", desc: "Lemon aioli, parsley, chili", price: "$15" },
  ],
  Mains: [
    { name: "Garden green risotto", desc: "Spring peas, asparagus, pecorino", price: "$28", tag: "Vegetarian" },
    { name: "Wood-fired sea bass", desc: "Fennel, lemon butter, coastal herbs", price: "$36" },
    { name: "Slow-roasted lamb", desc: "Spring onion, mint salsa verde", price: "$42" },
    { name: "Tagliatelle al limone", desc: "Fresh pasta, lemon, parmesan", price: "$22", tag: "Vegetarian" },
    { name: "Citrus grain bowl", desc: "Farro, avocado, orange, herbs", price: "$18", tag: "Vegan" },
  ],
  Desserts: [
    { name: "Lemon olive oil cake", desc: "Whipped cream, candied zest", price: "$11" },
    { name: "Honey panna cotta", desc: "Roasted figs, thyme", price: "$12", tag: "Vegetarian" },
    { name: "Dark chocolate pot", desc: "Sea salt, olive oil", price: "$10" },
  ],
  "Wine & drinks": [
    { name: "Orchard spritz", desc: "Pear, elderflower, sparkling wine", price: "$14" },
    { name: "Local pinot noir", desc: "Glass · bottle from the valley", price: "$16" },
    { name: "Garden lemonade", desc: "Mint, cucumber, sparkling water", price: "$7", tag: "Vegan" },
    { name: "Single-origin coffee", desc: "Espresso, americano, cappuccino", price: "$5" },
  ],
};

export const team = [
  { name: "Elena Marsh", role: "Executive chef" },
  { name: "Tomas Reyes", role: "Head of the garden" },
  { name: "Aisha Khan", role: "General manager" },
];

export const timeline = [
  { year: "2014", text: "We open a tiny twelve-seat kitchen with a single farm supplier." },
  { year: "2017", text: "The terrace and garden open, and the menu starts following the harvest weekly." },
  { year: "2021", text: "We introduce whole-ingredient cooking and cut kitchen waste by more than half." },
  { year: "Today", text: "A neighborhood table for everyday lunches and unforgettable evenings." },
];

export const faqs = [
  { q: "Do you take walk-ins?", a: "Yes. We keep part of the dining room and terrace for walk-ins every day." },
  { q: "Can you cater to dietary needs?", a: "Absolutely. Tell us about allergies or preferences when booking and our team will plan around them." },
  { q: "Is there parking?", a: "Street parking is available, and there is a public garage one block away." },
  { q: "Can I host a private event?", a: "Our private room seats up to 24 guests. Reach out through the contact form or give us a call." },
];

export const legal = {
  privacy: [
    ["Information we collect", "When you book a table or contact us we collect your name, email, phone number and any notes you share, only so we can respond to you."],
    ["How we use it", "We use your details to confirm reservations, answer questions and improve our service. We never sell your personal information."],
    ["Your choices", "You can ask us to access, correct or delete your information at any time by emailing us."],
  ],
  terms: [
    ["Reservations", "Tables are held for 15 minutes after the booking time. Please let us know if you need to cancel or change your plans."],
    ["Groups", "Groups of 8 or more may be asked for a deposit. Private dining is subject to a separate agreement."],
    ["Menu & pricing", "Our menu changes with the harvest. Prices and availability may change without notice."],
  ],
};
