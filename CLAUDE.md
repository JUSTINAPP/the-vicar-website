@AGENTS.md

## What this project is

The Vicar (Dural, NSW) public website. Next.js App Router + Tailwind v4.
Design language borrows from The Dry Dock (thedrydock.com.au): full-bleed
photography, cream / espresso palette, wide-tracked expanded uppercase
headings, alternating image + colour feature panels. Component patterns
(hero slideshow, nav drawer, enquiry forms, JSON-LD) come from the Volpino
site.

## Content

Editable content (What's On, menus, hours, announcement bar) lives in the
Whitehouse Property Group Supabase project and is managed from the WHP
dashboard (Website section, with The Vicar selected). This site only READS
it with the public anon key (RLS limits anon to published rows) and INSERTS
form enquiries. If Supabase env vars are missing or a request fails, pages
fall back to `src/data/fallback.ts`, so the site always renders.

Schema: `supabase/website_content.sql` (same file as migration 006 in the
dashboard repo).

The dashboard calls `POST /api/revalidate` (header `x-revalidate-secret`)
after each save so changes go live immediately.

## Images

Site photography lives in `public/images`. `npm run pull-assets` downloads
the current photography from the old WordPress site into that folder (run
once on a machine with normal internet, then commit the images).
