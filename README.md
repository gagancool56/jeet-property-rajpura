# Jeet Property Rajpura — Static Website

A responsive, elegant real-estate business website built with plain HTML, CSS and JavaScript.

## Run locally
Open `index.html` in a browser, or run a local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Structure
- `index.html` — page content and SEO metadata
- `styles.css` — responsive visual design
- `script.js` — mobile navigation and enquiry interaction

## Before publishing
1. Confirm that the WhatsApp number in `script.js` (India country code +91, number 9888131035) is active for business enquiries.
2. Add a public-facing phone / email address if the owner wants those displayed.
3. Add confirmed property listings, service details and business photos if the owner supplies them.
4. Replace the sample editorial photography with approved business imagery if available.

The map is pinned to the coordinates supplied in the Google Maps link: `30.4614315, 76.5785349`.

## Deployment
This is a static site and can be hosted on GitHub Pages, Cloudflare Pages, Netlify or any standard static web host.