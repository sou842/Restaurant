// Single place to rebrand the site. Change these values and everything updates.
export const site = {
  name: "Brand Name",
  tagline: "Tagline Kitchen", // small label used above headings & in the hero badge
  description: "A place where passion, flavor and craft come together.",
  phone: "000(123)45689",
  email: "hello@example.com",
  address: "123 Street Name, City, Country",
  hours: "Mon – Sun: 10:00 AM – 11:00 PM",
};

export const nav: { label: string; href: string; children?: { label: string; href: string }[] }[] = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "About", href: "/about" },
  { label: "Shop", href: "/shop" },
  { label: "Blog", href: "/blog" },
  { label: "Pages", href: "#", children: [
    { label: "Book a Table", href: "/book" },
    { label: "Contact", href: "/contact" },
  ] },
];
