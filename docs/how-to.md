# Running your vlog archive

## The Google Sheet ("Vlog list")

Row 1 must be exactly: `date | link | title | hide`

| Column | What to put |
|---|---|
| date | The day the video went up, as **YYYY-MM-DD** (e.g. 2026-11-22). Tip: select the column → Format → Number → Custom date → `yyyy-mm-dd`. |
| link | The YouTube or TikTok link. TikTok "Copy link" links (vm.tiktok.com/…) work. |
| title | Optional. Leave empty to use the video's own title. |
| hide | Type `yes` to keep a video off the calendar. |

## Everyday tasks

- **New YouTube video:** nothing to do. It appears after the nightly update (midnight Malaysia time).
- **New TikTok:** add a row with the date and the link.
- **Hide a video:** add (or find) its row and type `yes` under hide.
- **Fix a date or title:** add (or find) its row and fill in date / title.
- **Want it to show now?** GitHub → your repo → Actions → "Update archive and deploy" → Run workflow.
- **Something didn't appear?** Open the latest run in Actions and look for lines starting with `WARNING:` — they say which sheet row was skipped and why.

## Shop: digital kits, freebies, merch (admin panel)

Open **https://app.pagescms.org**, sign in with GitHub, pick **hanifz-on-web**.
You'll see three sections: Digital kits, Freebies, Merchandise.

- **Add an item:** open a section → **Add …** → fill the form → **Save**.
  The site updates in about a minute.
- **Hide an item:** untick **Show on site** and save. Tick it again to bring it back.
- **Order:** lower **Position** numbers show first.
- **Photos:** upload in the photo fields (JPG/PNG/WebP, up to 5 MB).
- **New paid kit:** first create its Payment Link in Stripe (live mode) with
  *After payment → Redirect* to `https://hanifzulkifli.com/thanks.html?item=SHORT-WEB-NAME`,
  then paste the link into **Stripe payment link**. No link = DuitNow QR.
- **Short web name** becomes the page address (e.g. `night-lut` →
  hanifzulkifli.com/night-lut.html). Don't change it once the kit is live.
- The "Pay" steps and the "How do I pay" FAQ are added for you.
- Never paste a **paid** kit's download link anywhere in the admin: the site is public.
  Freebies' download links are fine (they're meant to be public).
- Item didn't appear? GitHub → Actions → latest run → look for `WARNING:` lines
  (e.g. "missing a main photo").

## Archive start

The calendar starts at `archiveStart` in `config.json` (now 2022-06-01). Older videos stay in the sheet but aren't shown. Ask Claude to change it.

## One-time setup notes (for Claude / whoever helps)

- GitHub → Settings → Pages: Source = **GitHub Actions**, Custom domain = `hanifzulkifli.com`, tick Enforce HTTPS (the CNAME file alone is not enough for Action deploys).
- Domain DNS (Hanif's registrar): apex `A` records → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153; `www` `CNAME` → `<github-username>.github.io`.
- Fill `config.json`: `channelId` (starts with UC…) and `sheetCsvUrl` (Sheet → File → Share → Publish to web → CSV).
- One-off history import: `YT_API_KEY=… node scripts/backfill-youtube.js`, then paste `data/backfill-for-sheet.csv` into the sheet. Delete the API key afterwards.
- (Calendar now lives in `site/calendar/`; the portfolio is the site root — see docs/portfolio.md.) Replace `site/calendar/img/hero.svg` with the real photo (and update `index.html`), the About text, contact links, and remove the demo `site/data/videos.json` before the first real run.
