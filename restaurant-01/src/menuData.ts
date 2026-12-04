export type MenuItem = { name: string; desc: string; price: string; img: string; tag?: "Popular" | "Spicy" | "Vegan" | "New" };

export const menuData: Record<string, MenuItem[]> = {
  Starters: [
    { name: "Southern Fried Pickles", desc: "Tangy, crispy Southern delight with ranch dip", price: "$9.99", img: "1504674900247-0877df9cc836", tag: "Popular" },
    { name: "Buffalo Crackin Sliders", desc: "Mini sliders, blue cheese drizzle", price: "$11.99", img: "1432139555190-58524dae6a55" },
    { name: "Jalapeño Popper Dip", desc: "Creamy, cheesy, spicy sensation", price: "$8.99", img: "1540189549336-e6e99c3679fe", tag: "Spicy" },
    { name: "Loaded Potato Skins", desc: "Bacon, cheddar and sour cream", price: "$12.99", img: "1498837167922-ddd27525d352" },
    { name: "Spinach Artichoke Quesadilla", desc: "Spinach bliss in every bite", price: "$10.99", img: "1512621776951-a57141f2eefd", tag: "Vegan" },
    { name: "Bruschetta Trio Platter", desc: "Tomato, basil and olive heaven", price: "$13.49", img: "1546069901-ba9599a7e63c", tag: "New" },
  ],
  Drinks: [
    { name: "Fresh Mint Lemonade", desc: "Cool, zesty and refreshing", price: "$5.99", img: "1544025162-d76694265947", tag: "Popular" },
    { name: "Mango Lassi", desc: "Creamy yoghurt and ripe mango", price: "$6.49", img: "1482049016688-2d3e1b311543" },
    { name: "Iced Hazelnut Latte", desc: "Espresso, milk and hazelnut", price: "$5.49", img: "1493770348161-369560ae357d" },
    { name: "Berry Smoothie", desc: "Mixed berries, honey and ice", price: "$6.99", img: "1519708227418-c8fd9a32b7a2", tag: "Vegan" },
    { name: "Masala Chai", desc: "Spiced tea simmered with milk", price: "$4.49", img: "1467003909585-2f8a72700288" },
    { name: "Sparkling Citrus Water", desc: "Chilled, with a citrus slice", price: "$3.49", img: "1606787366850-de6330128bfc" },
  ],
  "Main Course": [
    { name: "Grilled Chicken Platter", desc: "Herb marinade with roasted vegetables", price: "$22.99", img: "1555939594-58d7cb561ad1", tag: "Popular" },
    { name: "Creamy Tagliatelle", desc: "Tomato, chicken and parmesan", price: "$18.99", img: "1473093295043-cdd812d0e601" },
    { name: "Korean Mapo Tofu", desc: "Silken tofu in spicy ground beef sauce", price: "$20.49", img: "1504674900247-0877df9cc836", tag: "Spicy" },
    { name: "Shrimp Tempura Set", desc: "Crispy shrimp with dipping sauce", price: "$24.99", img: "1551183053-bf91a1d81141" },
    { name: "Slow-cooked Beef Stew", desc: "Root vegetables in red wine", price: "$26.99", img: "1476224203421-9ac39bcb3327" },
    { name: "Seafood Ramen Bowl", desc: "Rich broth, noodles and shrimp", price: "$19.99", img: "1569718212165-3a8278d5f624", tag: "New" },
  ],
  Dessert: [
    { name: "Maple Pancake Stack", desc: "Butter, maple syrup and berries", price: "$9.99", img: "1567620905732-2d1ec7ab7445", tag: "Popular" },
    { name: "Chocolate Lava Cake", desc: "Warm centre with vanilla ice cream", price: "$10.49", img: "1565958011703-44f9829ba187" },
    { name: "Classic Tiramisu", desc: "Mascarpone, espresso and cocoa", price: "$9.49", img: "1600891964092-4316c288032e" },
    { name: "Fruit Panna Cotta", desc: "Vanilla cream, berry coulis", price: "$8.99", img: "1484980972926-edee96e0960d", tag: "New" },
  ],
};
