# Restaurant

A collection of restaurant website designs. Each design lives in its own folder and is an independent project.

| Folder | Stack | Pages |
|---|---|---|
| [restaurant-01](./restaurant-01) | Next.js, Tailwind CSS, lucide-react | Home, Menu, About, Shop, Blog, Contact, Book a Table |
| [restaurant-02](./restaurant-02) | Next.js, Tailwind CSS, lucide-react | Home (single-page landing), Menu, Our story, Experiences, Journal, Contact, Book a table, Privacy Policy, Terms & Conditions |
| [restaurant-03](./restaurant-03) | Next.js, Tailwind CSS, lucide-react | Home, Menu (category tabs), About, Offers, Services, Hearty breakfast, Health & Safety, Book a table, Contact, full-screen menu overlay |

## Run a project

```bash
cd restaurant-01
npm install
npm run dev
```

Open http://localhost:3000. Brand name, phone, address etc. are set in each project's `src/site.ts`.

## Changing the restaurant name per link

Add `?title=` to any URL to rebrand the site for that visitor, e.g. `https://your-site.com/?title=Olive%20Garden`. The name updates in the logo, footer, page titles and about text, and is remembered for 30 days (cookie) while they browse other pages. Use `?title=` (empty) to reset to the default from `src/site.ts`. This is handled by `src/proxy.ts` and `src/siteName.ts` in each project.

## Adding another design

Create a new folder (e.g. `restaurant-02`) at the repo root and add it to the table above.
