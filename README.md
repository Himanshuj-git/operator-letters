# Operator Canon

**Skip the thread. Read the source.**

The primary-source reading library for business leaders — the shareholder letters, founder memos, culture decks, strategy essays, and investor notes that built modern business, collected in one calm place.

- **25 canonical authors** — Buffett, Bezos, Graham, Marks, Munger, Jobs, Grove, Hastings, and more
- **Every card links to the original document** — we index, excerpt, and cite; we never hide the source
- **7 curated collections** — CEO Canon, Investor Canon, Product Taste Canon, and more
- **0 hot takes**

## Run it

This is a zero-build static site. Open `index.html` directly, or serve it:

```bash
python3 -m http.server 8080
# → http://localhost:8080
```

## Structure

```
index.html      Landing page + library + reader preview
styles.css      Design system (paper & ink, light + dark themes)
data.js         25 leaders + 7 collections + 15 themes
app.js          Library filter/search, reader tabs, theme toggle
assets/         Favicon
build-pack/     Original Operator Canon build pack (strategy, copy,
                design system, content manifests, schema, roadmap)
```

## Design

- **Fraunces** for display, **Source Serif 4** for long-form prose, **Inter** for UI metadata
- Paper-and-ink palette with a sepia paper grain; dark reading theme included (toggle in the nav, persisted)
- House rules: no feed, no engagement bait, no AI impersonations, citations on everything

## Content rights

This project deliberately does **not** republish copyrighted corpora. It stores metadata, short excerpts, and editorial context, and links every document to its official source. Full texts should be hosted only when public domain, licensed, or explicitly permitted. See `build-pack/legal/07_content_rights_plan.md`.

## Roadmap

The full MVP roadmap lives in `build-pack/docs/10_mvp_roadmap.md`. Next steps: wire the weekly-brief form to a real email provider, add per-document reader pages, and build the quote-card image generator.
