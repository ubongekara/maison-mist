# MM Cleaning Co.

A responsive cleaning company website built with React, React Router, Vite, Tailwind CSS v4, and Lucide React.

## Requirements

- Node.js
- npm

## Getting started

Install dependencies:

```sh
npm ci
```

Start the local development server:

```sh
npm run dev
```

Vite prints the local URL in the terminal (usually `http://localhost:5173`).

## Available scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build in `dist/`
- `npm run preview` — preview the production build locally

## Project structure

- `src/App.jsx` — React Router setup and shared site layout
- `src/pages/` — individual Home, Services, About, Gallery, FAQs, and Quote pages
- `src/site/shared.jsx` — shared navigation, footer, service cards, and assets
- `src/assets/` — site photography and logo assets
- `src/index.css` — shared styles
- `index.html` — document metadata and app entry point
- `vercel.json` — routes direct page visits and refreshes back to the app

The quote form opens a WhatsApp enquiry with the submitted details. Review the contact configuration in `src/MultiPage.jsx` before using the form for a live business.
