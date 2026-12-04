export const img = (id: string, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}`;

export const dishes = [
  { name: "Mapo tofu stir with ground beef spicy sauce korean", desc: "Silken tofu enveloped in a fiery ground beef sauce, delivering a bold and", price: "$23.99", img: "1504674900247-0877df9cc836", liked: false, dark: false },
  { name: "The Natural Break French Frieswith Grilled Chicken", desc: "Golden French fries meet savory grilled chicken in a delectable duo of", price: "$25.99", img: "1432139555190-58524dae6a55", liked: true, dark: true },
  { name: "Tagliatelle pasta with tomatoes and chicken", desc: "Savor the perfect blend of tender chicken, sun-ripened tomatoes.", price: "$15.99", img: "1473093295043-cdd812d0e601", liked: false, dark: false },
  { name: "Logical Break Tasty Shrimp Tempurawith Sauce", desc: "Savor the exquisite delight of crispy shrimp tempura paired with a light...", price: "$49.99", img: "1551183053-bf91a1d81141", liked: false, dark: false },
];

export const posts = [
  { title: "Decorate traditional indian thali on the wooden table", date: "December 12, 2023 | by Mini David", img: "1414235077428-338989a2e8c0" },
  { title: "Garnishing fresh in kitchen by 7 star restaurants", date: "December 11, 2023 | by Mini David", img: "1476224203421-9ac39bcb3327" },
  { title: "Head chef adding fresh chopped green herbs to pan while cooking gourmet...", date: "December 9, 2023 | by Mini David", img: "1577219491135-ce391730fb2c" },
];

export const menuItems = [
  ["Southern Fried Pickles", "Tangy, crispy Southern delight", "$9.99"],
  ["Buffalo Crackin Sliders", "Beta bites, blue cheese drizzle", "$11.99"],
  ["Jalapeño Popper Dip", "Creamy, cheesy, spicy sensation", "$8.99"],
  ["Loaded Potato Skins", "Bacon, cheddar, sprout bomb", "$12.99"],
  ["Spinach Artichoke Quesadilla", "Spinach bliss in every bite", "$10.99"],
  ["Shrimp and Grits Bites", "Southern charm in every bite", "$9.49"],
  ["Bruschetta Trio Platter", "Tomato, basil, olive heaven", "$13.49"],
  ["BBQ Pulled Pork Nachos", "Smoky, savory, cheesy delight", "$14.49"],
];

export const menuCategories: Record<string, string[][]> = {
  Starters: menuItems,
  Drinks: [
    ["Fresh Mint Lemonade", "Cool, zesty and refreshing", "$5.99"],
    ["Mango Lassi", "Creamy yoghurt & ripe mango", "$6.49"],
    ["Iced Hazelnut Latte", "Espresso, milk, hazelnut", "$5.49"],
    ["Berry Smoothie", "Mixed berries, honey, ice", "$6.99"],
    ["Sparkling Water", "Chilled, with citrus slice", "$3.49"],
    ["Masala Chai", "Spiced tea simmered with milk", "$4.49"],
  ],
  "Main Course": [
    ["Grilled Chicken Platter", "Herb marinade, roasted veggies", "$22.99"],
    ["Creamy Tagliatelle", "Tomato, chicken, parmesan", "$18.99"],
    ["Korean Mapo Tofu", "Spicy ground beef sauce", "$20.49"],
    ["Shrimp Tempura Set", "Crispy shrimp, dipping sauce", "$24.99"],
    ["Slow-cooked Beef Stew", "Root vegetables, red wine", "$26.99"],
    ["Seafood Ramen Bowl", "Rich broth, noodles, shrimp", "$19.99"],
  ],
  Dessert: [
    ["Maple Pancake Stack", "Butter, maple syrup, berries", "$9.99"],
    ["Chocolate Lava Cake", "Warm centre, vanilla ice cream", "$10.49"],
    ["Classic Tiramisu", "Mascarpone, espresso, cocoa", "$9.49"],
    ["Fruit Panna Cotta", "Vanilla cream, berry coulis", "$8.99"],
  ],
};

export const team = [
  { name: "Chef Name One", role: "Head Chef", img: "1577219491135-ce391730fb2c" },
  { name: "Chef Name Two", role: "Sous Chef", img: "1556910103-1c02745aae4d" },
  { name: "Chef Name Three", role: "Pastry Chef", img: "1600891964092-4316c288032e" },
];
