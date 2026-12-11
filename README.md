# VLCTechHub Open Space slides

**[View the slides](https://llyorshch.github.io/vlctechfest-OST-4-communities/)**

Opening slides for the [Open Space for tech communities](https://www.meetup.com/es-es/vlctechhub/events/317495224), built with [Slidev](https://sli.dev).

```sh
npm install
npm run dev    # press "o" for overview; presenter view is at /#/presenter
npm run build  # static site in dist/
```

- `slides.md`: the slides and speaker notes
- `components/`: the diagrams. The timetable and number of spaces are at the top of `Marketplace.vue`
- `public/`: images
- `styles/`: colours and type

## Publishing

In the GitHub repo, set **Settings → Pages → Source** to **GitHub Actions** once. After that, every push to `main` publishes the slides.
