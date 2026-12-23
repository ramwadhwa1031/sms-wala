# SMS Wala website

A premium, multipage static website for SMS Wala. Plain HTML, CSS and JavaScript: nothing to install or build, ready for GitHub Pages. On phones it behaves like an app (bottom tab bar, app-style tiles, slide-up menu).

## Pages

| File | Page |
|---|---|
| `index.html` | Home: hero, free test SMS, live simulator studio, services, announcements, reviews |
| `about.html` | About us |
| `services.html` | All 15 services |
| `transactional-sms.html` | Transactional SMS + live SMS simulator (OTP) |
| `promotional-sms.html` | Promotional SMS + live SMS simulator (offer) |
| `smpp-provider.html` | SMPP Provider (Bulk SMS) |
| `rcs-messaging.html` | RCS + live RCS simulator |
| `whatsapp.html` | WhatsApp + live WhatsApp simulator with chatbot replies |
| `whatsapp-business-api.html` | Official WhatsApp Business API |
| `voice-call.html` | Voice call, IVR, toll-free, missed call + live voice call simulator (speaks the message) |
| `dlt-priority-support.html` | DLT support |
| `website-development.html` | Website Development (E-Commerce Website, Custom Portals, App Development) |
| `google-my-business.html` | Google My Business (Local SEO, Phone No. Live, Profile Setup, Postings) |
| `pricing.html` | Pricing calculator and plans |
| `client-area.html` | Login launcher for all panels |
| `contact.html` | Contact, map, quote form, payment options |
| `privacy-policy.html` | Privacy Policy (data collection, cookies/Google Ads disclosures, DPDP/TRAI opt-out rights, grievance officer) |
| `terms-conditions.html` | Terms &amp; Conditions (TRAI/DLT rules, pricing/GST billing, refund policy, platform disclaimers) |

The top menu, footer and mobile tab bar are shared and live in `js/app.js`, so you change them in one place.

## Everyday edits: `js/content.js`

- **Contact details / WhatsApp number**: `SITE`
- **Announcements** (Home page slider): `ANNOUNCEMENTS`
  - Image + text: `image`, `title`, `text`, optional `tag` and `button`
  - Image only: just `image` (and `link` if it should be clickable)
  - Put images in `assets/announcements/` (1600 x 900 works best)
- **Client Area panel links**: `PANELS`
- **Prices**: `PRICING` (rates in paise; GST added automatically)
- **Reviews**: `TESTIMONIALS`

**Colour theme**: set `theme` at the top of `SITE` in `js/content.js`:
`"whatsapp"` (green & white, default), `"gradient"` (colourful purple → pink → orange) or `"red"` (original logo red).
The exact colours of each theme are in the THEMES block near the top of `css/style.css`. Logo: `assets/logo.png`.

## "Send Test SMS"

It uses the same endpoint as your current WordPress site:
`https://smswala.in/wp-admin/admin-ajax.php` (action `send_sms`). Your SMS API key stays on the WordPress server, not in this public code.

**Important:** if you point `smswala.in` at GitHub Pages, WordPress at that address goes away and the test button stops working. Keep WordPress running on a subdomain (for example `wp.smswala.in`) and change `TEST_SMS.url` in `js/content.js` to `https://wp.smswala.in/wp-admin/admin-ajax.php`. Set `url: ""` to make the button ask for a test on WhatsApp instead.

## Save leads to Google Sheets

All Consultation Popup enquiries, Contact Page quote requests, and (optionally) Free Test SMS submissions are wired via `window.GOOGLE_SHEET` in `js/content.js` to save to your Google Sheet (`1rsjaoVD-QK06ZgM5FuikGeFN4oNF2zl3xyTFl8maDEw`).

Because a static GitHub Pages website cannot write directly to a Google Sheet without a Google Apps Script web endpoint, complete this 1-minute one-time setup on the sheet:

1. Open your Google Sheet → **Extensions → Apps Script**.
2. Paste the contents of [`google-apps-script/Code.gs`](google-apps-script/Code.gs) and save.
3. Click **Deploy → New deployment → Select type: Web app**:
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
4. Copy the generated **Web app URL** (ending with `/exec`) and paste it into `window.GOOGLE_SHEET.webAppUrl` in `js/content.js`.

Each submission appends a row with `Timestamp`, `Source`, `Name`, `Phone`, `Email`, `Service`, `Message`, and `Page` before opening WhatsApp.

## Deploy on GitHub Pages

Upload only the website files. **Do not upload** `view-source_https___smswala.in.html`, `backup.zip`, or `google-apps-script/`.

1. Create a new repository on GitHub, e.g. `smswala-website`.
2. Click **Add file → Upload files**, drag in everything listed above plus the `assets`, `css`, `js` folders, `manifest.webmanifest`, `404.html` and the empty `.nojekyll` file, then **Commit changes**.
   Or with git:
   ```bash
   git init
   git add index.html *.html css js assets manifest.webmanifest .nojekyll README.md
   git commit -m "SMS Wala website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/smswala-website.git
   git push -u origin main
   ```
3. Go to **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, **Save**.
4. In about a minute the site is live at `https://<your-username>.github.io/smswala-website/`.

### Use smswala.in

1. **Settings → Pages → Custom domain**: enter `smswala.in` and save.
2. At your domain provider add:
   - `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` for `www` → `<your-username>.github.io`
3. When DNS updates, tick **Enforce HTTPS**.

Before switching, move WordPress to a subdomain (see "Send Test SMS" above). Both `privacy-policy.html` and `terms-conditions.html` are included and linked in the footer.

## Preview locally

Double-click `index.html`, or run `python -m http.server` in this folder and open http://localhost:8000.

## Home hero video slider

The top of the Home page is a full-width slider with one slide per service. Each slide plays a
10-second clip from `assets/videos/` (`name.mp4`, `name.webm` and a `name.jpg` poster, 540x960
vertical) and then moves to the next. Visitors can tap the tabs, swipe on mobile, use the arrow
buttons, or pause it.

Edit `window.HERO_SLIDES` in `js/content.js` to change the text, colours, links or order. Wrap the
words you want highlighted in the headline in `<em></em>`. To add your own clip, put `name.mp4`
(and a `name.jpg` poster) in `assets/videos/` and add a slide with `video: "assets/videos/name"`.
If you don't have a `.webm`, the browser falls back to the `.mp4` automatically.
