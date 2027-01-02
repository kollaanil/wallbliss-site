# WallBliss Studio website

Live site: https://www.wallbliss.in (served by GitHub Pages from the `main` branch; the old address https://kollaanil.github.io/wallbliss-site/ redirects to it).

| Page | What it does |
|---|---|
| `index.html` | Home: hero video, wall stories, real before/after, how it works, FAQs, contact |
| `catalogue.html` | Search and filter designs, preview on a wall, shortlist to WhatsApp |
| `projects.html` | Finished walls (appears as projects are published from the admin) |
| `admin.html` | Team admin (Anil, Manasa). Not linked in menus; marked noindex |

## Updating the site from the admin

1. Open `/admin.html`, pick your name.
2. Add or edit designs, projects, reviews or settings. These are **drafts on that device**.
3. Press **Publish** (bottom of the screen). The admin commits everything to this repo in one go:
   uploaded photos go to `assets/uploads/`, the data goes to `assets/published.js`.
4. GitHub Pages rebuilds in 1–2 minutes. Pages always fetch the latest content file (refreshed every minute), so changes show within ~2–3 minutes.
5. Two editors are safe: before publishing, the admin reads what is live now. If the other person published in the
   meantime, both sets of changes are combined. If you both changed the same item, the message names it and your
   version is used.

**Publishing key (once per device):** a GitHub fine-grained token with access to only this
repository and the permission *Contents: Read and write*. Create it at
GitHub → Settings → Developer settings → Fine-grained tokens. The admin keeps it in that
browser only. Remove it from Settings in the admin if a device is lost, and revoke it on GitHub.

### Several devices and tabs (assets/live.js `WB.db.catchUp`, assets/publish.js)

- Opening the admin, coming back to its tab, and every 2 minutes: if someone published from another
  device, this browser catches up. No edits here → it switches to the live data. Edits here → they are
  merged with the live data at once, so "Unpublished changes" only ever means real edits on this device.
- Two admin tabs in one browser: when one saves, the other refreshes (after any open form is closed).
- An admin tab opened before the latest code update asks for a refresh before it publishes.
- WhatsApp preview cards that already exist on the site are reused, never rebuilt in bulk.

## Design originals (Google Drive) — assets/originals.js + originals-ui.js

Every original file picked in Add design (or attached later in Edit design) is uploaded untouched to the
studio Drive folder **Design originals** (wallblissstudio@gmail.com), named `WB-0124 Kamadhenu colorful.jpeg`.
The website copy is made as before; publishing never waits for Drive.

- **Setup (done once):** Cloud project 720239373390 → Drive API + Picker API on, scope `drive.file`, browser key
  restricted to wallbliss.in + Picker (in `assets/admin-config.js → drive`). Test users: the studio account, Anil, Manasa.
- **Each device, once:** Designs → **Connect originals folder** → sign in as wallblissstudio@gmail.com (any other
  account is refused). The first connection picks the folder; the choice is saved for both editors. Google asks
  to reconnect about once an hour of use; uploads wait meanwhile.
- **Status:** bar on Designs (count, storage used), a "Missing originals" filter, and a label on every picture.
  Edit design → "Original file": Open in Drive, Replace (side-by-side check, duplicate warning), Attach original.
- **Safety:** files are found by a hidden tag (`appProperties.wbCode`), so renaming/moving them in Drive is fine;
  uploads queue in the browser (IndexedDB) and resume in 8 MB pieces; replaced or deleted designs move their
  original to **Retired** (made by the site inside the folder). Nothing is deleted. No Drive links go into
  the public data.
- Any file type is accepted as an original (TIFF, PSD, PDF…). If the browser can't open it, the uploader asks
  for a smaller JPG/PNG for the website picture and still archives the original.

- **Never uploads twice / self-heals:** before every upload attempt the app asks Drive whether the same file (same content hash) is already saved for that design; if so the job is done. Every Drive check also clears any waiting or failed upload whose file is already there (same content, or a newer original saved after the job was queued). Retry checks Drive first. Tidying up after an upload (moving old versions to Retired) never marks a finished upload as failed.
- **Link a file already in Drive:** "Already in Drive? Link it" (on designs without an original, and on failed uploads) opens Google's picker in the originals folder; the picked file gets the design's hidden tag and counts as its original. Files put in the folder by hand are invisible to the site until linked this way (Drive's drive.file permission).
- The folder bar names the designs that failed and the last reason in plain words; More ▾ › "Stop retrying" cancels failed uploads.

## Uploading designs (admin → Designs → + Add design)

- Up to 10 photos at a time. Each is trimmed (plain borders), resized to 1600 px, watermarked
  (template v1 in `assets/watermark.js`: diagonal "WallBliss Studio" + corner badge with logo and code).
- Code is suggested (next free WB-0000) and can be changed; duplicates are blocked.
- Tags are mandatory (2+), hidden from customers, used by search. With the AI key, Claude fills in
  name, tags, rooms, style and multilingual search words (usually 5–10 s per photo, with a live timer;
  gives up after 45 s). "Fill in myself" skips it for one photo, "Fill all in myself" for all.
- Style: pick from the list (Traditional, Devotional, 3D, Artistic, …) or type your own; typed styles
  become catalogue filters and search words. There is no colour field.
- **Saving publishes automatically** for designs, projects, reviews and FAQs (new, edit, delete, show/hide, order). Only Settings changes wait for the Publish button. Several quick
  changes go in one commit. If the device has no publishing key yet, it asks for it once.
  The first real upload retires the sample designs.

**AI tagging key (once per device):** console.anthropic.com → API keys → create key; set a monthly
spend limit under Billing. Paste it in admin → Settings → AI tagging key. Stored on that device only.

**Change rooms for many designs at once:** Designs → **Select** → tap designs (or search, then **Select all shown**) → **Rooms** →
tap a room once to add it, twice to remove it → **Apply**. Rooms you don't touch stay as they are; a design always keeps at least one room.
An **Undo** button shows for 8 seconds.

## Adding a project (admin → Projects → + New project)

1. Add the before and after photos. They are kept whole (never cropped), only scaled to 2000 px on the longest side.
   The after photo sets the shape; a before photo of a different shape is fitted inside it with plain edges.
2. Fill in locality, space, design and size. You get **three titles and three "What we did" stories** to pick from:
   written by Claude Haiku 5.5 from both photos when the AI key is added on that device, otherwise ready-made wording
   for the room. Tap one, edit it if you like, or press ✨ New suggestions. Your own edits are never overwritten.
   The AI also sees your last 8 published titles and stories as house-style examples, so it learns your taste
   from what you actually publish (the API itself has no memory).
3. Save draft, then press **Publish** at the bottom of the admin to put it on the website.

Both photos of a project are always the same shape: the after photo is kept whole, and if the before
photo is a different shape a trim frame appears under the photos (drag to choose what to keep, zoom to
keep less). On the homepage every project has the same height; the width follows the photo (portrait
narrow, landscape wide). The handle sweeps by itself (centre → 25% → 75% → centre) each time a
project comes to the centre, until someone drags it; the first project shows "Drag to compare".

## Work videos (admin → Projects → a project → Photos step) — assets/videos.js
- Videos live on YouTube (WallBliss channel, Public or Unlisted); the site only stores the video ID and a short title on the project: `videos: [{ id, t, v }]` (`v: 1` = tall Short).
- Paste a link (youtu.be, watch?v=, /shorts/, /embed/, /live/): the admin checks it with YouTube oEmbed. Private or embed-blocked videos and wrong links are refused with a message; the title is filled from YouTube (hashtags removed) and can be edited. Tap the shape label to switch Tall / Wide; ↑ reorders.
- Per project: `noVidStrip` hides its videos from "Watch us print" on Projects; `vidHome` also shows them in the homepage "Watch us print" section (hidden when empty).
- Public site: tiles use YouTube's thumbnail; nothing else loads until a tap. The player is full-screen, uses youtube-nocookie.com, swipes / arrows to the next video, and has "See this project" + WhatsApp (message names the video). Project cards show a "▶ n videos" button. VideoObject JSON-LD is added for Google. Analytics event: `video_play`.
- Customer consent: the project's consent tick covers photos and videos.

## FAQs (admin → FAQs)

The questions on the home page come from the admin, not the code. Edit the wording, add or delete
questions, change the order with the arrows, or switch one off. Press **Publish** and the home page
updates in 1–2 minutes, including the FAQ data Google reads for search results.

- Answers are plain text. A blank line starts a new paragraph; `[link words](catalogue.html)` or `[link words](https://…)` makes a link.
- The list written in `index.html` is only a fallback for the rare visitor whose browser blocks scripts. Keep it roughly in step if you change an answer a lot.
- Two editors can change different questions at the same time; Publish keeps both changes.

## Homepage pictures (admin → Homepage)

Every picture tile on the homepage ("Every wall has a story" and "Ideas by room") can be chosen here.
Tap **Change**, pick from designs that suit the room, all designs, or project after-photos.
1 picture = fixed. 2 or more = the website shows a different one each day (same for every visitor,
changes at midnight IST). **Automatic** = the tile's built-in choice (the newest design for that room).
Saved in `settings.tiles` and published straight away. Homepage tiles never show design codes: the
watermark badge strip is trimmed off on the homepage only.

**WhatsApp link previews** (same tab): pick 1–3 pictures plus a title and a short line for the catalogue,
homepage and projects links. Publish makes a new card (design codes trimmed off) at
`assets/img/share/<page>-<sig>.jpg` and updates that page's og:image / og:title / og:description tags.
Until a page is set, it keeps its built-in card.

## Sorting and "Most loved" scores
- Sort chips next to the design count (not in Filters): **Popular** (default), **Newest**, **Most loved**. The filter badge and "Clear all" count only room, shape and style.
- Scores: `.github/workflows/scores.yml` runs `scripts/scores.py` nightly (02:07 IST, or Actions → "Most loved scores" → Run workflow). It reads the last 30 days from Google Analytics (property 558921156) with the service-account key in the `GA_SA_KEY` repository secret and writes `assets/scores.json`. Points per event: design_open 1, view_in_room 1, shortlist_add 3, mywall_try 3, whatsapp_tap 5 (now carries the design code from the design pop-up), mywall_send_text 5, mywall_send_picture 8. Needs the GA custom dimension `code` (event scope).
- Popular = score + a fading boost for designs added in the last 14 days + a boost for "Feature near the top". Most loved = score only. "♥ Most loved" label = top 10% by score (score ≥ 5); before any scores exist it falls back to featured designs.
- Score commits are named "Scores: …" so open admin tabs don't treat them as a code update.

## Design Dial (Designs page, phones first)
- Three views in the switch next to the sort chips: **Dial** · small grid · large grid. Phones open on the Dial on every page load (switching to a grid lasts until the page is reloaded); computers open on the small grid and remember their choice (`wb_view2`).
- The Dial: thumbnails on a curved wheel at the bottom. Drag sideways (or tap a thumbnail, or use ← → keys) and the picked design fills the picture above, with its label, code, name, rooms and heart. Tapping the picture opens the normal design pop-up.
- It follows the same search, rooms, shape, filters and sort as the grid. "1 / 84" on the dial is the count. With no results it falls back to the grid's "describe your idea" card.
- **Your wall** window (top-right of the picture): the customer's saved wall photo (or a sample wall) with the design on it; tap opens My Wall. While the Dial is on, the bottom bar's "📷 Try on wall" button and the "Your wall ✓" strip are hidden, as the window does that job.
- On phones the Dial view slims the controls (heading hidden visually but kept for Google, smaller chips, rooms on the label line, smaller wheel) so the picture gets about 40% of the screen; it is sized to leave the dial fully above the WhatsApp bar. Only the ±6 nearest thumbnails are loaded.

## Nudges toward booking (catalogue, projects, admin)
- Designs page: "New this week" label (uploaded in the last 7 days, `addedAt`), "♥ Most loved" label (designs marked "Feature near the top" in admin, `pop >= 9`); with exactly one room picked and no search, a "Top picks · <room>" row (featured first, then newest).
- Small / large pictures toggle (catalogue + admin Designs, remembered per device): phones 2 per row / full width; desktop 4-ish / 2–3 across. Large uses the full picture.
- Design pop-up: one real Google review (admin → Reviews, shown, 4★+) above the buttons with "See all reviews"; WhatsApp button "Get price on WhatsApp".
- Shortlist: "Send my N designs to WallBliss", "See them on my wall"; a returning visitor with unsent hearts gets one "Your N saved designs are still here" reminder (shares the one-pop-up-per-visit budget with My Wall).
- Projects: "🖼 Printed: <design> · see this design ›" when the project's design is a live catalogue design; a "Know someone with a bare wall?" share card after every 4th project.
- Admin → Projects: "Copy follow-up" copies a thank-you with the project link, the Google review link and a share link.
- Analytics: view_size, toprow_open, shortlist_reminder, refer_share.

## Admin: 📐 Print sizes (designs)
- "📐 Sizes" on each design card opens indicative print sizes for quoting (admin only; customers don't see it).
- Shape comes from the uploaded picture. Width is the base, in 6″ steps; height is rounded UP to the next half foot; area is width × that height rounded UP to a whole sq ft. Rows run from 15 to 50 sq ft.
- "Copy for WhatsApp" copies the code, name, the sizes and the design link (wallbliss.in/d/CODE/, which shows the picture card in WhatsApp).
- Admin search also finds codes typed as 187, 0187, wb187 or WB-0187.

## My Wall: designs on the customer's own wall (catalogue) — assets/mywall.js
- Full-screen studio (`WB.myWall.open(code, via)`): the whole wall photo as large as the screen allows (phone sideways → side column for designs). Drag to move, pinch / corner-drag / mouse wheel to resize, swipe across the photo or tap the strip to swap designs at the same spot and size. Strip order: this design, hearted ones, designs that suit the wall's shape, the rest. "Wall size" (optional) shows "≈ 9 × 6 ft on your 14 ft wall" (assumes the photo shows the full wall width).
- The photo is resized to 1600 px and kept only on the device (IndexedDB `wb_mywall`, 30 days), with the design's position and size.
- Send: on phones that can share pictures, "Love it? Get price" first shows "Get your price in 2 easy steps" (1 send our WhatsApp message, 2 come back and tap Send picture) with a "Step 1: Open WhatsApp" button. That opens our WhatsApp chat with the text (code, name, wall size; no step instructions in the message) — step 1, so WallBliss is in recent chats. Coming back to the page without sending re-opens step 2 as "Almost done! Your wall picture isn't sent yet" (pulsing Send picture); "Later" leaves a green reminder at the top of My Wall until it's sent. Step 2 shares the picture (wall + design + a small "WallBliss Studio · code · wallbliss.in" mark) through the phone's share sheet; where files can't be shared (most desktops) it downloads the picture to attach.
- Design pop-up has two views: Design and "📷 On your wall" (teal outline, one pulse the first time; opens My Wall). "In a room" was removed, and nothing sits on the picture except a small close button.
- Nudges: a one-time card after 2 designs opened; "See on your wall" on every heart message; "📷 Try on wall" / "📷 My wall" in the phone bottom bar; "Which one felt like home?" sheet after 3 designs tried or a heart (once per visit); "Welcome back. Your wall is ready." for returning visitors; "On my wall" switch above the grid draws every preview on their wall. At most one pop-up nudge per visit (`wb_mw_pop`).
- Links: `catalogue.html#mywall` or `#mywall/WB-0143` open straight into "take a photo of your wall".
- Analytics: mywall_open, mywall_photo, mywall_try, mywall_nudge, mywall_send_text, mywall_send_picture, mywall_grid, mywall_size.

## Speed: previews, fonts, real-user speed
- **Design previews:** every design has a small WebP preview (`thumb`, 600 px long side, ~50 KB) in `assets/uploads/designs/thumbs/`, named after its picture. Publish makes it for any design whose preview is missing or belongs to an older picture (browsers that can't write WebP save a JPEG). The catalogue grid and small homepage tiles use `WB.thumb(d)`; the design pop-up and the big lead homepage story use the full picture. A missing preview falls back to the full picture.
- **Fonts:** DM Sans and Playfair Display are self-hosted in `assets/fonts/` (latin + latin-ext, woff2), the two main files preloaded.
- **Core Web Vitals:** `assets/site.js` loads Google's web-vitals library after the page has loaded and sends LCP, INP, CLS, FCP and TTFB to Google Analytics as events (`metric_rating` good / needs-improvement / poor, plus `page` and `connection`).

## Phone button (Call or WhatsApp)

The phone number in the footer and the contact card is a button (`data-call`, assets/site.js
`wireCall`). Desktop: a small menu; phone: a sheet from the bottom. Visitors pick Call now or WhatsApp.

## Sharing designs and themes on WhatsApp

- Every live design has a share link, `wallbliss.in/d/WB-0157/`, and every saved theme has one, `wallbliss.in/t/srinivasa-kalyanam/`.
  WhatsApp shows the mural picture, the name and a short write-up for them. Opening one goes straight to that design or theme in the catalogue.
- Themes: admin → Designs → **Theme links** → type the name (and search words if the name alone doesn't find them) → **Add theme**.
  **Copy for WhatsApp** copies the ready message and link.
- In the catalogue, **Share these designs** (after a search) and **Share** (on a design) open the phone's share sheet.
- Publish makes the pages and picture cards by itself, only for new or changed designs and themes (`og` in published.js remembers them).
  The cards for the homepage, catalogue and projects pages are in `assets/img/share/`.

- Share-card signatures sample the text for speed, so the design name is also compared in full (`og[...].nm`): any name change, even capitals only, refreshes that design's WhatsApp card and share page. While publishing, the status line names each step (design list, small preview, WhatsApp preview picture, share page, photo).

## Notifications and loading (assets/ui.js)

One shared file for both, so every page behaves the same:
- `WB.notify(text)`: bottom-right, stacked, fades after 3 s. `WB.notify(text, { type: "error" })` stays until tapped.
- Loading: nothing under 0.4 s; `WB.busy(button)` for short waits; `WB.waiting(el, kind)` for longer ones (spinner, rotating message
  after 3 s, seconds counter, optional Skip, real steps like "Uploading 3 of 7", "Taking a little longer than usual…" after 20 s).
- The rotating messages are in `WB.LOAD_LINES` at the top of `assets/ui.js`: edit the wording there.

## Project types: homes vs corporate / institutions

- Each project is **Residential** or **Corporate / institution** (set from the space, change it in the project form).
- Projects page filters: `projects.html?type=residential` and `?type=corporate`.
- Admin → Projects → **Share projects with customers**: **Copy** puts a ready WhatsApp message on the clipboard with
  `wallbliss.in/p/residential/` or `wallbliss.in/p/corporate/` (those links show a picture and write-up in WhatsApp).

## Search

`assets/search.js` + `assets/search-lexicon.js`: runs in the visitor's browser. Understands English,
Hindi, Kannada and Telugu words (Roman and native script), typos, phrases ("seven horses", "pooja room")
and broad words ("god" → Krishna, Ganesha, Surya…). To teach it a new word, add it to the right line of
`search-lexicon.js`. Each design's AI search words are searched too.

## Analytics (searches, clicks, WhatsApp taps)

Every search (including ones with no results), filter, design opened, heart, "on your wall" try and
WhatsApp tap is recorded by `WB.track` in `assets/site.js`. To see these for **all visitors**:

1. analytics.google.com → Admin → Create property "WallBliss" → Web stream for the site URL.
2. Copy the Measurement ID (`G-…`) into `assets/site.js` → `ga4Id`.
3. In GA4 → Reports → Engagement → Events you will see `search`, `search_no_results` (with `search_term`),
   `design_open` (with `code`), `whatsapp_tap` (with `where`) and the rest, plus `lead_source` from `?src=` links.

There is no visitor-numbers page in the admin; use GA4 for views, searches and WhatsApp taps.

## Google sign-in

1. console.cloud.google.com → create project "WallBliss" → APIs & Services → OAuth consent screen
   (External, app name WallBliss Admin, your email) → add test users anilkolla@gmail.com and manasa.doradla@gmail.com.
2. Credentials → Create credentials → OAuth client ID → Web application →
   Authorised JavaScript origins: `https://kollaanil.github.io` (later also `https://www.wallbliss.in`).
3. Copy the Client ID into `assets/admin-config.js` → `googleClientId`.
Allowed emails are listed in the same file.

After one sign-in the admin stays signed in on that device for 30 days (tap the avatar → Sign out to end it).
Google One Tap offers "Continue as …" with the account already in the browser; the normal button stays as a fallback.

## Domain: www.wallbliss.in

- Bought at Spaceship. DNS: `CNAME www → kollaanil.github.io`, and `A @` → 185.199.108.153 / .109.153 / .110.153 / .111.153
  (so `wallbliss.in` without www also works and redirects to www).
- The `CNAME` file in this repo holds the custom domain. Don't delete it.
- Repo Settings → Pages: custom domain `www.wallbliss.in`, Enforce HTTPS ticked.
- Google sign-in for the admin needs `https://www.wallbliss.in` in the OAuth client's Authorised JavaScript origins.
## Notes

- `assets/catalogue-data.js` holds the built-in sample designs (drawn by `assets/art.js`). Replace them with real photos from the admin.
- Hero and "Look closer" videos live in `assets/video/` (WebM for Android/Chrome, MP4 for iPhone). Posters show first; videos load after the page and are skipped on data saver.
- Analytics: paste GA4 and Microsoft Clarity snippets where each page says `<!-- Analytics -->`.


## Admin Designs top (28 Dec 2026)
- Compact title ("Designs · 92 all live"), search + Select + view on one row, filters in one scrolling row; Theme links open from the "🔗 Themes" chip.
- Originals strip: one line showing saved count, the upload in progress (code, 1 of N, %), or a problem with a one-tap fix (Reconnect / Retry / Upload now / Connect). Tapping it opens the details sheet: each queued upload (✕ to stop it, even mid-upload), saved count and Drive storage, Show N missing, Add files uploaded from the Drive app, Check Drive again, Change folder, Disconnect.
- Deleting a design stops its upload at once; a file that still lands goes to Retired. Queued uploads of designs that no longer exist are dropped when admin opens.
- Drive app uploads: name files starting with the code (WB-0219 …), upload into the originals folder in the Google Drive app, then "Add files uploaded from the Drive app" and select them (the site can only see files picked in Google's picker). Each is matched by the code, renamed to the usual name, and any older original moves to Retired.

## Your wall strip (customer Designs page)
- "⋯" on the strip: Change photo (camera/gallery) or Remove my wall (confirm; deletes the photo from that phone, the only place it is kept).

## Edit design: Save + upload original
- Picking an original in Edit design shows the side-by-side check and "✓ Uploads to Drive when you tap Save" (Remove to drop it). The dialog's main button becomes "Save + upload original (size)" / "Save + replace original"; big files on a phone get a "Wait for Wi-Fi" switch.
- Closing with a picked but unsaved original asks once: OK saves and uploads, Cancel discards.
- Note: the Original box only stores the print file in Drive. To redo the website picture (e.g. a black background), use "Change image" at the top of Edit design; it keeps that file as the original too.

## Picture sizes (2 Jan 2027)
- Three sizes per design: thumbnail (designs/thumbs/, 600 px, ~55 KB), medium (designs/mid/<same name>.jpg, 1000 px, ~150 KB), full (designs/, 1600 px, ~550 KB).
- Loaders show the thumbnail at once and swap in a sharper one (WB.upgrade): medium on phones/tablets, full on big screens (WB.sharp). A missing medium falls back to full.
- My Wall: thumbnail on swap, medium after 0.9 s on the same design, next designs preloaded, superseded loads dropped; the picture sent on WhatsApp uses the full one.
- Dial: sharper picture only after 0.8 s on a design, cancelled by a newer pick or when My Wall opens. Design pop-up: full picture only for "On your wall".
- Publish makes the thumbnail and the medium picture for every new picture, on a white background.
