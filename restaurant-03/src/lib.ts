export const img = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}`;

export const I = {
  salad: "1512621776951-a57141f2eefd",
  sushi: "1546069901-ba9599a7e63c",
  caprese: "1540189549336-e6e99c3679fe",
  shrimp: "1467003909585-2f8a72700288",
  steak: "1504674900247-0877df9cc836",
  rice: "1512058564366-18510be2db19",
  kebab: "1555939594-58d7cb561ad1",
  pasta: "1551183053-bf91a1d81141",
  risotto: "1473093295043-cdd812d0e601",
  greens: "1432139555190-58524dae6a55",
  bowlA: "1565299624946-b28f40a0ae38",
  bowlB: "1498837167922-ddd27525d352",
};

export const categories = [
  "Adana Kabab, Lamb and Beef",
  "White Beans okra with lamb shank",
  "Mandi With Lamb Shank Delimia",
  "Green Beans with lamb shank",
  "Stuffed grape leaves with lamb shank",
];

export const latest = [
  { text: "At Ottawa Kabab, we strive to create a warm and welcoming", tag: "Italian" },
  { text: "We also offer a wide range of kebab plates, including lamb", tag: "Asian" },
  { text: "Our dips and sauces, including smoky baba ganoush", tag: "Chinese" },
  { text: "The perfect complement to any meal and for dessert", tag: "Japans" },
];

export const I2 = {
  toast: "1482049016688-2d3e1b311543",
  frenchToast: "1484723091739-30a097e8f929",
  breakfast: "1493770348161-369560ae357d",
  pancakes: "1567620905732-2d1ec7ab7445",
  feast: "1504754524776-8f4f37790ca0",
  spread: "1490645935967-10de6ba17061",
  grill: "1476224203421-9ac39bcb3327",
  table: "1455619452474-d2be8b1e70cd",
  eggs: "1525351484163-7529414344d8",
  pizza: "1513104890138-7c749659a591",
};

export type Dish = { name: string; desc: string; price: string };
export const menu: { name: string; img: string; accent: "amber" | "leaf" | "tan"; items: Dish[] }[] = [
  { name: "Breakfast", img: I2.breakfast, accent: "amber", items: [
    { name: "Hearty fatteh", desc: "Hummus, toasted pita, almonds, warm butter", price: "$14" },
    { name: "Shakshuka", desc: "Eggs poached in spiced tomato, herbs, bread", price: "$13" },
    { name: "Honey french toast", desc: "Brioche, figs, whipped labneh", price: "$12" },
    { name: "Garden omelette", desc: "Seasonal vegetables, feta, za'atar", price: "$11" },
  ] },
  { name: "Kebab & grill", img: I.kebab, accent: "leaf", items: [
    { name: "Adana kabab", desc: "Lamb and beef, charcoal grilled, sumac onion", price: "$24" },
    { name: "Lamb shank", desc: "Slow braised, white beans, okra", price: "$32" },
    { name: "Mixed grill plate", desc: "Chicken, lamb, kofta, grilled vegetables", price: "$34" },
    { name: "Stuffed grape leaves", desc: "Rice, herbs, lemon, lamb shank broth", price: "$18" },
  ] },
  { name: "Rice & stews", img: I.rice, accent: "tan", items: [
    { name: "Mandi with lamb", desc: "Fragrant rice, tender lamb, crispy onions", price: "$28" },
    { name: "Green beans stew", desc: "Tomato, garlic, lamb shank, rice", price: "$22" },
    { name: "Saffron chicken rice", desc: "Basmati, barberries, toasted almonds", price: "$21" },
  ] },
  { name: "Vegetarian", img: I.salad, accent: "leaf", items: [
    { name: "Roasted cauliflower", desc: "Tahini, pomegranate, pistachio", price: "$15" },
    { name: "White beans & okra", desc: "Slow cooked tomato sauce, fresh herbs", price: "$16" },
    { name: "Market grain bowl", desc: "Farro, avocado, citrus, seeds", price: "$17" },
  ] },
  { name: "Sweets", img: I.caprese, accent: "amber", items: [
    { name: "Kunafe", desc: "Warm cheese pastry, pistachio, rose syrup", price: "$11" },
    { name: "Harissa cake", desc: "Almond semolina, orange blossom", price: "$9" },
    { name: "Baklava", desc: "Layered filo, walnut, honey", price: "$8" },
  ] },
];

export const offers = [
  { title: "Breakfast for two", tag: "Every morning", off: "20% off", img: I2.pancakes, text: "Two hearty breakfast plates and a pot of coffee or tea, served until 11 AM." },
  { title: "Family kebab feast", tag: "Weekends", off: "$10 off", img: I2.grill, text: "A shared platter of grilled meats, rice, salads and dips for four people." },
  { title: "Lunch express", tag: "Mon – Fri", off: "Set price $15", img: I.rice, text: "A main, a side and a drink, ready in fifteen minutes or less." },
  { title: "Sweet ending", tag: "After 8 PM", off: "Free dessert", img: I.caprese, text: "Order any two mains after 8 PM and we will bring a dessert to share." },
  { title: "Birthday table", tag: "On request", off: "Free cake", img: I2.table, text: "Celebrate with us. Book a table of six or more and the cake is ours." },
  { title: "Join the club", tag: "Always", off: "10% back", img: I2.spread, text: "Subscribe to our newsletter for early offers and a welcome treat." },
];

export const services = [
  { title: "Dine in", text: "Warm, unhurried meals in our dining room and on the terrace, from the first coffee to the last course." },
  { title: "Catering", text: "We understand that every event is unique, and we work closely with you to customize our catering menu to suit your specific needs." },
  { title: "Private events", text: "A private room for up to 30 guests, with a menu planned around your occasion." },
  { title: "Delivery & takeaway", text: "Our most-loved plates, packed to travel, at your door or ready for pickup." },
];

export const safety = [
  { title: "Fresh sourcing", text: "We buy from trusted local farms and butchers, and check every delivery on arrival." },
  { title: "Kitchen hygiene", text: "Surfaces, tools and storage are cleaned on a strict schedule and logged daily." },
  { title: "Allergen care", text: "Tell us about any allergy. We keep separate prep areas and label every dish clearly." },
  { title: "Safe temperatures", text: "Hot food is kept hot and cold food cold, with probes checked at every service." },
  { title: "Trained team", text: "Everyone completes food safety training before their first shift and again each year." },
];

export const stats = [
  { n: "25K", l: "Well reviews" },
  { n: "12", l: "Years cooking" },
  { n: "40+", l: "Dishes on the menu" },
  { n: "100%", l: "Fresh every day" },
];

export const story = [
  { year: "2012", text: "A small family kitchen opens with six tables and one charcoal grill." },
  { year: "2017", text: "We add breakfast, and the hearty plates quickly become our specialty." },
  { year: "Today", text: "A neighborhood favorite serving thousands of guests, still cooking over charcoal." },
];
