# VLCTechHub Open Space for tech communities

**[Visit the site](https://llyorshch.github.io/vlctechfest-OST-4-communities/)**

Landing page for the [Open Space for Valencian tech communities](https://www.meetup.com/vlctechhub/events/317495224) (Saturday 12 December 2026), with links to the event, the opening slides and the summary of the sessions.

- Landing page: `/` (English), `/es/` (Spanish) and `/va/` (Valencian). The English pages show the browser's language if it's Spanish or Catalan/Valencian; a language picked with the switcher is remembered.
- Slides: [`/slides/`](https://llyorshch.github.io/vlctechfest-OST-4-communities/slides/), built with [Slidev](https://sli.dev)
- Summary: [`/summary/`](https://llyorshch.github.io/vlctechfest-OST-4-communities/summary/), `/es/summary/` and `/va/summary/`

```sh
npm install
npm run dev          # slides only; press "o" for overview, presenter view at /#/presenter
npm run build:pages  # landing page + slides in dist/, as published
```

- `site/`: the landing page and the summary in English, with the translations in `site/es/` and `site/va/` (plain HTML and CSS); summary photos are in `site/summary/img/`
- `slides.md`: the slides and speaker notes
- `components/`: the slide diagrams. The timetable and number of spaces are at the top of `Marketplace.vue`
- `public/`: images
- `styles/`: slide colours and type

## Publishing

Every push to `main` publishes the site with GitHub Actions (`.github/workflows/deploy.yml`). Old slide links (`/#/3`) redirect to `/slides/#/3`.

## Contributing to the summary

Anyone who took part can improve the summary: edit `site/summary/index.html` (or `site/es/summary/`, `site/va/summary/`; keep the three languages in step when you can) (there's an **Edit this page on GitHub** link at the end of the summary) and open a pull request. Photos of session notes go in `site/summary/img/`.
