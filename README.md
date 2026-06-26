# Calibroso

Calibroso is a premium static website for an Italian dining and events concept in Zurich. It presents a cinematic restaurant experience with a compact searchable menu, wine and event promotion, reservation request form, contact section, and polished responsive layout.

Live deployment target: `https://picartweb.com/calibroso/`

## Features

- Cinematic hero with dark Italian restaurant atmosphere
- Sticky glass navigation with mobile hamburger menu
- Compact searchable menu with category filters
- Curated CHF menu pricing
- Chef recommended badges
- Item detail modal with image, description, price, and reservation CTA
- Wine room CTA
- Events cards for private dinners and special nights
- Reservation form with success state
- Contact and embedded map section
- Picart Web footer credit
- SVG favicon and Apple touch icon
- Scroll progress, reveal animations, and reduced-motion support
- Responsive desktop, tablet, and mobile layouts
- Apache `.htaccess` for shared-hosting deployment

## Menu Categories

- Antipasti
- Pasta
- Pizza
- Main Courses
- Desserts
- Wines
- Champagne & Sparkling
- Cocktails
- Soft Drinks / Coffee

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Font Awesome CDN
- Google Fonts
- Static Apache-compatible hosting

## Folder Structure

```text
.
|-- assets/
|   `-- favicon.svg
|-- css/
|   `-- style.css
|-- js/
|   `-- script.js
|-- .gitignore
|-- .htaccess
|-- DEPLOYMENT.md
|-- LICENSE
|-- README.md
|-- index.html
`-- picartwebzi.png
```

## Run Locally

Open `index.html` directly in a browser, or run a local static server from the project folder.

```bash
npx serve .
```

```bash
php -S localhost:8000
```

Then open `http://localhost:8000`.

## Deployment

The site is ready for static deployment in a subfolder such as:

```text
https://picartweb.com/calibroso/
```

Upload the project contents into the `calibroso` folder on the server. Keep paths relative, for example `css/style.css`, `js/script.js`, and `assets/favicon.svg`.

The included `.htaccess` sets the default index file, disables directory listing, enables compression and browser caching, and adds basic security headers without blocking external CDN fonts, icons, maps, or images.

## Customization

- Edit page structure in `index.html`.
- Edit menu items, prices, event cards, and modal behavior in `js/script.js`.
- Edit colors, typography, spacing, and responsive rules in `css/style.css`.
- Replace remote Unsplash image URLs with optimized local assets if a fully self-hosted version is needed.
- Keep `picartwebzi.png` in the root folder for the Picart Web footer credit.

## Author

Website by Picart Web  
Portfolio: https://picartweb.com/projects

## License

This project uses the Picart Web Non-Commercial License. See [LICENSE](LICENSE).
