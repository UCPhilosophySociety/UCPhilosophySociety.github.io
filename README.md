# UC Philosophy Society website

This is the live GitHub Pages Jekyll site. It is published from `main`; `site-draft` is used for reviewing changes.

## The lowest-effort publishing workflow

**An event is one Markdown file.** Copy `_templates/event.md` to `_events/YYYY-MM-DD-title.md`. Fill in `title`, `date`, `time`, `location` and `description`. Jekyll puts it on the Events page automatically. The homepage selects the next upcoming REAL event. No extra index or calendar entry needs editing. Future-dated event documents are enabled in Jekyll so upcoming events also have working detail pages.

After an event, write its recap **in the Markdown body below the front matter** (after the second `---`). If that body contains content, it automatically generates a **Recap** archive entry that links to the recap section of the event page. If the body is empty, there is no recap listing. Add text or images using ordinary Markdown.

If there was a Society meeting, add an optional `minutes: |` block in the event's front matter (with each line indented by two spaces). It automatically generates a separate **Minutes** archive entry linking to the minutes at the end of that SAME event page. No `post: yes/no` switch is needed. `minutes_summary` and `recap_summary` are optional short descriptions for the archive. For a guest speaker with no business minutes, omit the `minutes` block entirely.

**Newsletter or independent member writing:** Copy `_templates/publication.md` to `_publications/YYYY-MM-DD-title.md`. Use `type: newsletter` for newsletters and `type: contribution` for member work. A regular independent publication doesn't need an event.

**Approved administrative records:** Copy `_templates/administration.md` into `_administration/`. These have a separate, secondary archive at `/publications/administration/`. Use `featured: true` only for genuinely current important documents (for example, an adopted constitution). This archive is public: do not store internal-only documents here.

The Social Publications page shows Minutes, Newsletters and Recaps, filtered by **month and year together** (e.g. November 2026). On desktop it has an administrative sidebar and on mobile a simple administrative link below the main archive. The month/type filters accept shareable URLs such as `/publications/?type=minutes&month=2026-11`.

## Demonstration content

Files containing `demo: true` and `[DEMO]` are FICTIONAL test data, not real events or official records. The Events page lists them separately as demo events, and the home page ignores them. The Publications archive deliberately shows demo entries so the filters can be tested. Before promotion, **delete the sample Markdown files** under `_events/`, `_publications/` and `_administration/` once the real records are ready.

## Transcript storage and handover

**Never commit private transcripts, identifiable participant details, draft meeting notes, or audio to this PUBLIC repository, including to an unlinked folder or another branch.** Git history does not provide privacy.

Create a separate **private organisation-owned GitHub repository** for working transcripts. Recommended name: `UCPhilosophySociety/private-transcripts`. This repository is NOT automatically created by the website. Keep access restricted to the current secretary and a designated executive handover/recovery contact; review access when officeholders change. Keep the transcript filenames tied to event dates and IDs, e.g. `2027/2027-03-04-discussion-evening.md`. Do not link private GitHub files from public pages.

Record participants' agreement to recording, retention, potential quotation and access arrangements BEFORE recording. If any audio is created, delete it according to the agreed retention schedule once the approved record is prepared. A private repository provides controlled access, but Git history preserves prior versions; deleting or overwriting a committed transcript does not guarantee its erasure. Accordingly, determine a retention policy before placing personal transcripts into Git at all. For material that must be reliably erased later, use a suitable restricted-access drive instead of Git, or ensure permanent retention is explicitly approved.

## Other content

Edit `_data/site.yml` for official purpose and contact details and `_data/announcement.yml` for home announcements. Add executive profiles to `_data/executive.yml`. Images that can be published may be uploaded to `assets/images/`; reference them with paths such as `/assets/images/event-photo.jpg`.

The site uses a mobile-first header, light/dark themes and the original yellow accent. No additional runtime backend, package or external database is needed.
