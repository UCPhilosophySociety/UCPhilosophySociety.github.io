# UC Philosophy Society website — draft

This website's approved source is published from `main`; `site-draft` remains available for trying subsequent edits before publishing. Its homepage follows the mobile-first order: logo, name and three plain-text navigation links on **one horizontal header row**, "What are we about?", "Meet the Society", Latest announcement, and Next event. It uses one dark background, sharp lines and the Society's warm logo colours. There are no blur effects, gradients, photos behind text or complicated interactions.

## Content editing

Edit `_data/site.yml` to replace the provisional introduction, purpose and contact text with agreed club wording. Add `contact_email` and `contact_phone` there when approved; the footer will show clickable email and telephone links on all pages, including the homepage. Until then, the footer displays a placeholder. Edit `_data/announcement.yml` for the latest announcement; leave its title empty to show the holding message. Add the Society's events to `_data/events.yml` under `items` with `date: YYYY-MM-DD`; the homepage automatically shows the earliest upcoming event and the Events page splits past and future events. For a small event image beside the homepage button, upload a photo or poster into `assets/images/` and set the event's `image: "/assets/images/your-event.jpg"` and `image_alt: "Description of the image"`. Without an image, a simple decorative placeholder appears.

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

The logo at `assets/images/philsoc-logo.png` is an optimised 160px copy of the artwork supplied for this site. Keep the original artwork as the master if a larger asset is needed in future.
