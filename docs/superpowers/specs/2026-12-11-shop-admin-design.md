# Shop admin ("command centre") — Design

Date: 2026-12-11 · Status: approved in chat (option 1, ~6 items per section)

## Why
Hanif wants to add and change digital kits, freebies and merchandise himself,
from anywhere, without code. Today kits live in `site/js/products.js` plus a
hand-made HTML page each; freebies and merch are hard-coded cards.

## Approach (chosen)
**Pages CMS** (app.pagescms.org): a hosted admin that signs in with GitHub and
edits files in `hahn1410/hanifz-on-web`. Rejected: a custom Mac app (only works
on his Mac, more to maintain); a Google Sheet (photos and long text awkward).

## Design
- Content files, one JSON per item: `content/kits/<slug>.json`,
  `content/freebies/<slug>.json`, `content/merch/<slug>.json`.
  Every item has `published` (Show on site) and `order` (position).
- `.pages.yml` defines three collections with forms; photo uploads go to
  `site/img/uploads` (written into content as `/img/uploads/…`).
- `scripts/build-shop.js` (Node, no deps, tested) reads `content/`, skips
  invalid or unpublished items with a warning, and writes:
  - `site/js/shop-data.js` → `PRODUCTS`, `FREEBIES`, `MERCH` globals;
  - one landing page per kit (`site/<page>`, default `<slug>.html`) from a
    template with title, description, canonical and share-image tags.
    Existing kit addresses are kept via the `page` field.
- `site/js/products.js` keeps all rendering; it no longer holds data. It also
  renders the freebies and merch cards. Payment steps and the "How do I pay"
  FAQ are added automatically (Stripe wording when a kit has a Stripe link,
  DuitNow otherwise), so kit forms only hold the after-purchase steps.
- GitHub workflow runs the build before deploying; `content/**` and
  `.pages.yml` changes trigger a deploy. Generated files are committed by the
  workflow so local copies stay in step.
- Migrate the 3 kits, 4 sample freebies and 4 sample merch items.

## Non-goals
Sales/analytics, editing portfolio pages, automatic download delivery,
creating Stripe links from the admin (needs a secret key).

## Hanif's part
Sign in at app.pagescms.org with GitHub and install its GitHub App on the repo.
Create Stripe Payment Links in the dashboard and paste them into kit forms.
