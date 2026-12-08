# Borneo Care Hospital Landing Page

A landing page template for a small hospital or clinic, built with Next.js and Tailwind CSS. The hospital is made up. The design and the code are real.

**Live demo:** https://borneo-care-landing.vercel.app

**Lighthouse (Chrome):** 97 performance, 96 accessibility, 100 best practices, 100 SEO.

![Desktop view](./docs/desktop.png)

![Mobile view](./docs/mobile.png)

## What's on the page

- Navbar with a mobile menu
- Hero with a booking bar (service, doctor, date)
- Services in a bento-style grid
- About section
- Doctor cards
- Contact section with a short message form
- Footer with opening hours and a WhatsApp button

## How booking works

There is no backend. When a visitor fills in the booking bar or the message form, the page opens WhatsApp with the details already typed in, and they just press send. This keeps hosting free and the setup simple.

If you need bookings saved to a database or sent by email, you will have to add that yourself.

## Built with

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- lucide-react for icons
- Plus Jakarta Sans and DM Serif Display through `next/font`

## Run it locally

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/Ramadhana-15/borneo-care-landing.git
cd borneo-care-landing
npm install
npm run dev
```

Then open http://localhost:3000.

To test a production build, run `npm run build`.

## Change the content

Most of the text lives at the top of `app/page.tsx`: the hospital name, phone numbers, WhatsApp number, doctors, services, and opening hours.

- **WhatsApp number:** set `WHATSAPP` to digits only, with the country code, for example `6281234567890`.
- **Images:** put the files in `public/` and write the file name in the `images` object. Leave a value as `""` and a placeholder box shows up. Doctor photos are set in the `doctors` list.
- **Colors:** `app/globals.css`, inside `@theme`. Change a value and the whole page follows.
- **Fonts and page title:** `app/layout.tsx`.
- **Logo and favicon:** `public/logo-icon.png` for the page, `app/icon.png` for the browser tab.

## Project structure

```
app/
  booking-bar.tsx   booking bar and message form
  globals.css       colors
  icon.png          favicon
  layout.tsx        fonts and page title
  page.tsx          the page and its content
public/             images
docs/               screenshots for this README
```

## Deploy

I deployed it on Vercel. Push the repo to GitHub, import it on vercel.com, and click Deploy. Any host that supports Next.js will work too.

## Notes

- The hospital, doctors, phone numbers, and address are made up.
- The logo and the hero, about, and doctor images are AI-generated. Swap them for your own photos before using this for a real client, and check the terms of the image tool if you plan to sell the template.
- The forms do not store anything.

## Author

Built by [Ramadhana](https://github.com/Ramadhana-15).