# CvWebsite

My personal CV and portfolio website.

**Live:** [felipefreire-cv.vercel.app](https://felipefreire-cv.vercel.app)

## Features

- Experience, education, skills and selected projects on a single page
- Available in four languages: English, Portuguese, German and Spanish
- Light and dark theme
- Downloadable PDF version of the CV, generated from the same data as the site

## Tech stack

Next.js · React · TypeScript · Tailwind CSS · Framer Motion · React-PDF

## Project structure

```text
src/
  app/          Next.js App Router (layout and page)
  components/   page sections, layout, UI and PDF components
  data/         CV content: personal info, projects and skills
  lib/          language and theme contexts, i18n
messages/       translations (en, pt, de, es)
public/         logos, photos and project images
```

## Running locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Author

Felipe Vilela Freire · [LinkedIn](https://www.linkedin.com/in/felipevilelafreire786721336)
