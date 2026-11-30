# TechPulse Korea — Rebuilt WordPress Demo

Live demo: https://scynun.github.io/techpulsekorea-rebuild-demo/

Static demo of a rebuilt WordPress theme for **techpulsekorea.com** (The Schneider
Team, Realty One Group Capital — Korean real estate in the Washington Metro area),
built as a Freelancer contest entry for
[Rebuild WordPress Site on DreamHost](https://www.freelancer.com/contest/rebuild-wordpress-site-on-dreamhost-2805935)
($300, guaranteed).

## What the demo shows

- **Homepage** — featured-news slideshow (auto-rotating, arrows + dots), property
  search bar, featured listings, news posting columns, team stats.
- **Property Search** — working client-side filters (area / type / status / max
  price / keyword) over 8 sample listings; Residential, Commercial and Small
  Business share the same layout. No county IDX map, per the brief.
- **News** — posting columns matching the original site (Newsletter 내집장만,
  Seminar 세미나, Local news 생생 정보, Home care 내집관리) with category
  filters; featured posts feed the homepage slideshow.
- **Guides** — the two step-by-step guides from the brief: (1) create a custom
  `@techpulsekorea.com` email on DreamHost, (2) publish and edit content
  yourself in WordPress.
- **Home valuation form** ("What's My Home Worth?"), **mortgage calculator**
  (working JS calculation), **agents**, **contact**, newsletter signup.

## Demo-only notices

- All listings, articles and agent profiles are **sample placeholder data**,
  clearly labelled on every page. No real property, price or personal data is
  invented. No AI-generated article is published as real content.
- Forms are front-end only: submitting shows a confirmation, nothing is sent
  or stored. On the live WordPress site they email the team and save leads.
- The live WordPress build (on the client's DreamHost account, with admin
  handover, real IDX connection and the client's real posts/photos) is the
  delivery step after winning — this repo is the contest entry demo only.

## Files

- `index.html`, `listings.html`, `news.html`, `article.html`, `agents.html`,
  `guides.html`, `valuation.html`, `calculator.html`, `contact.html`
- `assets/css/style.css`, `assets/js/main.js`, `assets/img/*.svg` (placeholder art)
- `screenshots/` — desktop + mobile captures of the demo
- `ENTRY-DRAFT.md` — the contest entry text (draft, not yet submitted)
