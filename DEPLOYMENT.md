# Deployment Guide

Calibroso is a static HTML website. It can be uploaded to shared hosting, Apache, GitHub Pages, Netlify, Vercel, Cloudflare Pages, or any static host.

## Target URL

```text
https://picartweb.com/calibroso/
```

## Upload Checklist

Upload these files and folders into the `calibroso` folder on the server:

```text
assets/
css/
js/
.htaccess
index.html
picartwebzi.png
README.md
LICENSE
```

## Subfolder Compatibility

The website uses relative paths:

```text
css/style.css
js/script.js
assets/favicon.svg
picartwebzi.png
```

Do not change these to root paths such as `/css/style.css`, because root paths can break when the site is deployed inside `/calibroso/`.

## Apache Notes

The included `.htaccess`:

- Sets `index.html` as the default page
- Disables directory browsing
- Adds MIME types for CSS, JavaScript, SVG, WebP, AVIF, and fonts
- Enables gzip/deflate compression when available
- Adds browser caching for static assets
- Adds basic security headers
- Avoids a restrictive Content Security Policy so CDN fonts, icons, maps, and remote images continue to work
- Falls back to `index.html` for clean static hosting behavior

## Before Uploading

1. Open `index.html` locally or through a static server.
2. Check desktop, tablet, and mobile widths.
3. Test menu search, category filters, item modal, reservation form success state, and navigation.
4. Confirm the browser console has no errors.
5. Confirm there is no horizontal overflow on mobile.

## Optional Optimization

For a fully self-hosted production build, download and optimize the remote food/event images, place them in an `images/` folder, and update the image URLs in `js/script.js` and `index.html`.
