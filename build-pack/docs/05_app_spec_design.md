# App Spec and Minimal Functionality

## Product shape

A calm reading app with five core surfaces:

1. **Home**
2. **Library**
3. **Leader profile**
4. **Document reader**
5. **Saved highlights**

Everything else is secondary.

## Navigation

- Home
- Library
- Collections
- Highlights
- Search

## Home screen

Purpose: make the product feel alive without becoming a feed.

Sections:
- Today’s Canon
- Continue reading
- Best new highlight
- Role-based shelf: CEO, Product, Investor, Culture
- Popular this week
- New source added

## Library

Filters:
- Author / leader
- Company
- Type: shareholder letter, memo, essay, deck, speech, book chapter
- Theme: capital allocation, culture, product, risk, hiring, strategy, crisis, markets, AI
- Time period
- Availability: full text, source link only, permission pending

Sorting:
- Canonical
- Most saved
- Newest
- Oldest
- Reading time

## Leader profile

Each leader page should include:
- portrait or rights-safe placeholder,
- company,
- short editorial intro,
- “why they matter,”
- top documents,
- themes,
- related leaders,
- source and rights notes.

## Document reader

The reader is the product.

### Header
- Title
- Author
- Company
- Year/date
- Type
- Reading time
- Source status
- Original source link

### Tabs
1. **Original** — full text only when rights-cleared; otherwise source-linked preview.
2. **Skim** — editorial outline, key ideas, and top passages.
3. **Highlights** — best passages and user-saved highlights.

### Minimal reader controls
- Text size
- Serif/sans toggle
- Light/sepia/dark
- Save highlight
- Copy citation
- Share quote card
- Add to queue

## Skim mode

Skim mode should help users decide whether to read deeply.

It should include:
- 3-line summary,
- “why this matters,”
- 5–9 key ideas,
- section outline,
- 5–12 best passages,
- related sources.

Keep it editorial and restrained. Do not turn it into a generic AI summary wall.

## Highlighting

MVP highlighting should be simple:
- click/drag to select text,
- save highlight,
- optional one-line private note,
- tag from a short controlled list,
- create quote card.

No comments, no reactions, no public ranking in MVP.

## Search

Search should support:
- exact search,
- leader/company filters,
- theme filters,
- “show me documents about incentives/culture/moats/Day 1,”
- saved highlights search.

## Collections

Launch with curated collections:
- CEO Canon
- Investor Canon
- Product Taste Canon
- Culture & Talent Canon
- Strategy & Moats Canon
- Crisis Communication Canon
- Startup Operating Canon
- Capital Allocation Canon

Each collection has:
- 10–30 documents,
- suggested reading order,
- one-line reason for each document,
- 60–90 minute “skim path.”

## Quote cards

This is the viral feature.

Quote card fields:
- passage,
- leader,
- company,
- document title,
- year,
- source URL,
- Operator Canon logo/domain.

Design:
- portrait thumbnail or initials,
- large readable quote,
- small citation,
- muted editorial background.

## AI use

Use AI behind the scenes, not as the front door.

Appropriate:
- draft summaries,
- create skim outlines,
- suggest tags,
- detect related works,
- generate discussion prompts.

Avoid:
- “chat with Buffett” or “ask Steve Jobs,”
- fake voice/personality,
- fabricated quotes,
- uncited claims.

## Minimal data model

Core objects:
- Leader
- Company
- Work
- Source
- Document
- Highlight
- Collection
- User
- Saved item
- Quote card

## Accessibility

- Body text should be 18–20px on web.
- Line height 1.55–1.7.
- Column width 66–78 characters.
- Never force justified text.
- Strong contrast in dark mode.
- Keyboard-highlight support.
- Citation always visible.

## MVP cut list

Do not build at launch:
- comments,
- public profiles,
- follower graphs,
- complicated badges,
- infinite feed,
- mobile app,
- browser extension,
- Slack bot,
- AI chat,
- paid team admin panels.

The MVP wins by being quiet, credible, and useful.
