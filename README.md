# The Vicar website

Next.js (App Router, TypeScript, Tailwind v4) rebuild of thevicar.com.au.

- **Design:** The Dry Dock's language (full-bleed photography, cream and espresso palette, wide uppercase headings in thin outlined frames, alternating photo and textured colour panels), in The Vicar's own branding.
- **Code:** patterns from the Volpino site (hero slideshow, nav drawer, enquiry forms, JSON-LD, sitemap).
- **Content:** What's On, menus, hours and the announcement bar come from Supabase and are edited in the WHP dashboard under **Website** (with The Vicar selected).

## First-time setup

```bash
npm install
npm run pull-assets      # downloads photos, logos and menu PDFs from the old WordPress site
cp .env.local.example .env.local   # then fill in the Supabase URL + anon key
npm run dev
```

Check the photos in `public/images` look right (swap any you don't like, keeping the file name), then commit them.

The site works without Supabase configured. It falls back to `src/data/fallback.ts`.

## Supabase

Run `supabase/website_content.sql` once in the SQL Editor of the WHP Supabase project (`hylartcppunjhpijqnkw`). It creates:

| Table | What it holds |
| --- | --- |
| `site_events` | What's On: weekly specials (`kind = weekly`, `days`) and one-off events (`kind = event`, `starts_at`) |
| `site_menus` | Menu PDF buttons per outlet (`bistro`, `rosas`, `brunch`, `group`, `functions`) |
| `site_settings` | Announcement bar, booking link, opening hours |
| `site_enquiries` | Function, contact and careers form submissions |

plus a public `site-media` storage bucket for images and PDFs uploaded from the dashboard. RLS is on: the public site can only read published rows and insert enquiries.

## Environment variables (Vercel)

See `.env.local.example`. Required: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `REVALIDATE_SECRET`. Optional: Resend (enquiry emails), reCAPTCHA, GA4.

## Pages

`/` · `/whats-on` · `/whats-on/[slug]` · `/eat-drink` · `/functions` · `/bottle-shop` · `/about` · `/contact` · `/faqs` · `/careers` · `/bookings` · `/privacy`

Old WordPress URLs (`/rosas`, `/the-bistro`, `/FAQS`, `/wp-content/...`) redirect to the new pages (see `next.config.ts`).

## Before launch

- Review `/privacy` (starter text only).
- Re-upload menu PDFs through the dashboard when menus change (the seeded ones are copies in `public/menus`).
- Point the thevicar.com.au domain at Vercel.
