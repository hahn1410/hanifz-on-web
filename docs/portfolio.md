> **Location:** the portfolio now lives at the root of `site/` (published at https://hanifzulkifli.com). The Content Calendar moved to `site/calendar/` (https://hanifzulkifli.com/calendar/). Run locally with `python3 -m http.server 8780 --directory site`.

# HanifZ. — personal website

A plain HTML/CSS/JS site (no installs needed). Inspired by the layout of moonjaygoodman.com, with original content and design.

## Run it on your Mac

1. Open Terminal.
2. Go into this folder, for example:
   `cd ~/path/to/hanifz-portfolio`
3. Start the local server:
   `python3 -m http.server 8780`
4. Open **http://localhost:8780** in your browser.
5. To stop it, go back to Terminal and press **Ctrl + C**.

## Where to change things

| What | File |
|---|---|
| Menu, email, social links | `js/main.js` (the `SITE` and `MENU` lists at the top) |
| Colours and fonts | `css/style.css` (the `:root` block at the top) |
| Home page text, numbers, selected films | `index.html` |
| Your story | `about.html` |
| Gear list | `gear.html` |
| Shop items | `digital-kit.html`, `freebies.html`, `merch.html` |
| Prices | `rate-card.html` |
| Contact form, media kit | `contact.html` |
| Photos | `img/` (your own photos are in `img/photos/`) |
| Media kit | `media-kit.html` (then rebuild the PDF, below) |

## Media kit PDF

The PDF in `downloads/` is made from `media-kit.html`. After you change that page, rebuild the PDF with the site running (step 3 above), in a second Terminal window inside this folder:

```
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="$PWD/downloads/HanifZ-media-kit-2026.pdf" http://localhost:8780/media-kit.html
```

Or just ask Claude to rebuild it.

Anything with a dashed amber underline, or a "Placeholder" label, still needs your real content.

To change a Selected Work film on the home page, swap the YouTube video ID (the part after `watch?v=`) in both `data-yt="..."` and the thumbnail link.
