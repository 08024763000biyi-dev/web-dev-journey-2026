# CleanSpace Lagos

A responsive landing page for a Lagos-based residential and commercial cleaning service — built with Tailwind CSS v4 and vanilla JavaScript.

![CleanSpace Lagos preview](./images/CleanSpaceLagos-preview.png)

## What's in it

- **Sticky header** — dark navy bar that picks up a shadow and contrast shift as you scroll past the hero
- **Mobile navigation** — slide-down menu on small screens, closes on link tap
- **Hero section** — headline, dual CTAs, and a three-item trust bar (500+ homes cleaned · vetted staff · same-day booking)
- **Why CleanSpace** — four feature cards: vetted staff, eco-friendly supplies, on-time guarantee, satisfaction promise
- **Services & pricing** — three tiers (Standard Home, Office & Commercial, Deep/Post-Construction) with a "Most Popular" highlight
- **Instant estimate calculator** — pick a property size, a cleaning type (Standard 1× or Deep 1.3×), and any add-ons; the panel recalculates the total live and builds a pre-filled WhatsApp booking message from the selection
- **Our Work gallery** — filterable by All / Apartment / Office / Post-Construction
- **Reviews** — three client testimonials with star ratings and location/service captions
- **FAQ accordion** — five questions, single-open behaviour
- **Footer** — service areas, quick links, contact details and social icons

## Tech

- HTML5
- Tailwind CSS v4 (browser CDN — no build step)
- Vanilla JavaScript
- Google Fonts — Plus Jakarta Sans
- Unsplash images (placeholders)


## Run it

Open `index.html` in a browser. No install, no build.

> An internet connection is needed for the Tailwind browser CDN, Google Fonts and placeholder images. For production, compile Tailwind with the CLI or Vite and swap the CDN for the generated stylesheet.

## Editing it

- **Brand colours** — `--navy`, `--orange`, `--orange-dark` in the `<style>` block of `index.html`
- **Prices & estimate logic** — `data-price` and `data-multiplier` attributes in the estimate section
- **WhatsApp number** — `2348012345678` in `script.js` and the footer
- **Images** — replace the Unsplash URLs, or drop local images into the folder and update the `src` paths
- **Preview image** — save yours as `preview.png` in this folder

## Notes

- The estimate calculator updates the summary panel, the total, and the WhatsApp link on every selection change
- Gallery filters match each card's `data-category` against the selected filter
- The FAQ is single-open — opening one question closes the others