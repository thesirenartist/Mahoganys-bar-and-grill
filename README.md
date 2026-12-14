# Mahoganys Bar & Grill Website

A responsive, multi-page website for **Mahoganys Bar & Grill**, located at the Wyndham in Visalia, California. The site introduces the restaurant, highlights its food and drinks, presents menu categories, and provides guest information and review interactions.

**Live website:** https://thesirenartist.github.io/Mahoganys-bar-and-grill/

## Pages

- **Home** (`index.html`) — restaurant introduction, featured highlights, and photo gallery.
- **About** (`about.html`) — information about Mahoganys and its atmosphere.
- **Menu** (`menu.html`) — menu category cards with image overlays for viewing menu images.
- **Reviews** (`reviews.html`) — guest review display, star-rating interaction, and a review form with photo preview.
- **Contact** (`contact.html`) — contact information, location, social media, and event information.

## Features

- Responsive layout for desktop, tablet, and mobile screens.
- Shared navigation across the site, including a mobile navigation menu.
- Restaurant photo gallery with a lightbox and keyboard navigation.
- Menu image overlays.
- Interactive star ratings and review preview.
- Browser-based review storage using `localStorage`.
- Guest photo selection and local preview.
- Automatic footer year.
- Image-loading error detection.

## Built With

- HTML5
- CSS3
- JavaScript
- GitHub Pages for hosting

## Repository Structure

```text
Mahoganys-bar-and-grill/
├── index.html
├── about.html
├── menu.html
├── reviews.html
├── contact.html
├── style.css
├── js/
│   └── script.js
└── images/
    └── website image assets
```

## Run Locally

1. Clone or download this repository.
2. Open the project folder.
3. Open `index.html` in a web browser.

No build step or package installation is required.

## Deployment

This project is published with GitHub Pages from the repository's `main` branch.

To publish updates, commit and push the changed files to `main`. GitHub Pages will update the live site after the deployment finishes.

## Notes About Review and Photo Features

The review interactions are currently front-end demonstrations:

- Reviews are saved in the visitor's own browser using `localStorage`; they are not submitted to a shared database or visible to other visitors.
- Selected guest photos can be previewed in the browser, but they are not uploaded to a server.

A backend or third-party service would be needed to collect and display submissions for all visitors.

## Design

The visual identity uses a dark, warm hospitality palette built around mahogany, emerald, caramel, cream, and espresso tones, with restaurant and hotel imagery.
