# UC Philosophy Society website — draft

This website is published from `main`; `site-draft` remains available for trying subsequent edits. The mobile-first homepage has the logo, Society name and **Publications** link on one top row, then "What are we about?", "Meet the Society", Latest announcement, and a traditional boxed Next event card. The About and Events pages are reached through the relevant homepage links. The site has the earlier soft system sans-serif font. Dark mode retains the charcoal background. Light mode uses a white background, dark text and the alternative Society logo. Appearance follows the visitor's device preference until they choose a mode with the footer button; that choice is saved. The announcement's yellow eight-point asterisk is drawn as SVG to avoid emoji differences between devices. There are no blur effects or background images.

## Content editing

Edit `_data/site.yml` to replace the provisional introduction, purpose and contact text with agreed club wording. Add `contact_email` and `contact_phone` there when approved; the footer will show clickable email and telephone links on all pages, including the homepage. Until then, the footer displays a placeholder. Edit `_data/announcement.yml` for the latest announcement; leave its title empty to show the holding message. Add the Society's events to `_data/events.yml` under `items` with `date: YYYY-MM-DD`; the homepage automatically shows the earliest upcoming event and the Events page splits past and future events. The homepage's Next event card currently uses a full-width Explore events button with no thumbnail; event photographs can be reconsidered later.

Add people to `_data/executive.yml` under `members`. People with `featured: true` get large cards with role and optional biography. General executive members use `featured: false` and appear in smaller cards. Images can be uploaded to `assets/images/` and linked via `image: "/assets/images/your-photo.jpg"`.

## Publications

Put Markdown files into `_publications/`. The category can be `minutes`, `newsletter`, `editorial` or `other` and will receive a consistent colour in the archive. Keep only **approved public** meeting notes here; internal records should not be published in this repository.

Example filename: `2027-03-14-meeting.md`.

```markdown
---
title: "March meeting notes"
date: 2027-03-14
type: minutes
author: "UC Philosophy Society"
summary: "Notes approved for public release."
---

## Main body

Meeting notes go here.
```

The archive filters by type and year automatically, and empty filters return a clear message.

## Development and publishing

The published website is served from the `main` branch using standard GitHub Pages Jekyll (no external packages or build tooling). The `site-draft` branch is retained to workshop future revisions. After approval, fast-forward `main` to the reviewed draft commit.

The dark logo is at `assets/images/philsoc-logo.png`, and the light-background alternative at `assets/images/philsoc-logo-light.webp`. Keep the original supplied artwork as the master if larger assets are required.
