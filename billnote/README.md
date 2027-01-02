# BillNote

A responsive landing page and live Naira invoice generator for Nigerian freelancers and businesses — built with Tailwind CSS and vanilla JavaScript.

![BillNote preview](./images/BillNote%20project.png)

## What's in it

- **Scroll-morphing glass header** — floating navbar that shifts to a glass-blur style on scroll, with active link highlighting and smooth-scroll offset
- **Mobile navigation** — slide-down menu on small screens, closes automatically on link tap
- **How it works** — three-step strip explaining the flow: add items & bank details, send via WhatsApp, get paid directly
- **Live invoice builder** — dynamic line items (add/remove rows), Nigerian bank selector, account number, and a 7.5% VAT toggle; recalculates subtotal, VAT, and total in Naira (`₦`) in real time
- **Export & sharing actions** — pre-filled **Send via WhatsApp** link, one-click **Copy details** to clipboard, and **Download PDF** powered by `window.print()` with single-page print styling
- **Pricing section** — interactive Monthly / Yearly billing toggle (save 20% yearly) updating Pro (`₦4,500` / `₦3,600`) and Business (`₦12,000` / `₦9,600`) tiers live
- **FAQ filters & accordion** — category filtering with a single-open accordion and subtle tinted question bars for clear clickability
- **Auth modal** — reusable Sign in / Create account modal with tab switching, backdrop blur, scroll lock, and `Esc` key support
- **Footer** — newsletter signup form, quick links, X (Twitter), and email contact icons

## Tech

- HTML5
- Tailwind CSS
- Vanilla JavaScript (ES modules)
- CSS3 (`@media print` rules & custom transitions)

## Run it

If using Vite:

```bash
npm install
npm run dev
```
