# Shanti Special School Website — Setup, Deployment & Maintenance Guide

**P. Balakrishnan Master Memorial Special School (Shanti Special School), Vettom**

This guide covers everything: how the website works, how to put it online with your own domain, how the school updates it, and how to change the design or add photos later.

**Total running cost: only the domain name (about ₹900 a year).** Hosting, the "database" (Google Sheet), photo storage (Google Drive) and the admin panel are all free.

---

## Contents

1. [How the website works](#1-how-the-website-works)
2. [Run it on your computer](#2-run-it-on-your-computer)
3. [Connect the Google Sheet (one time, ~15 minutes)](#3-connect-the-google-sheet-one-time-15-minutes)
4. [Put the website online (Cloudflare Pages, free)](#4-put-the-website-online-cloudflare-pages-free)
5. [Buy and connect a domain name](#5-buy-and-connect-a-domain-name)
6. [Get found on Google (SEO checklist)](#6-get-found-on-google-seo-checklist)
7. [For school staff: using the Admin panel](#7-for-school-staff-using-the-admin-panel)
8. [Meal bookings — how they work](#8-meal-bookings--how-they-work)
9. [Shop & payments](#9-shop--payments)
10. [For the developer: changing text, photos and design](#10-for-the-developer-changing-text-photos-and-design)
11. [Information still needed from the school](#11-information-still-needed-from-the-school)
12. [Troubleshooting](#12-troubleshooting)

---

## 1. How the website works

```
  Visitors' phones / computers
            │
            ▼
  ┌──────────────────────────┐        ┌────────────────────────────────┐
  │  Website (static pages)  │ ─────▶ │  Google Sheet + Apps Script    │
  │  Cloudflare Pages (free) │ ◀───── │  (free "database")             │
  └──────────────────────────┘        │  • News & events  • Gallery    │
            ▲                         │  • Shop items     • Menu       │
            │                         │  • Holidays       • Settings   │
   School admin logs in at            │  • Meal bookings               │
   yoursite/admin  ─────────────────▶ └───────────────┬────────────────┘
                                                      ▼
                                       Google Drive folder (uploaded photos)
```

There is **no server and no database to maintain.**

| What | Where it lives | Who changes it |
|---|---|---|
| News, events, gallery photos, shop items, meal menu, holidays, announcement banner, phone/WhatsApp/UPI | **Google Sheet** | School admin, from **/admin** or directly in the Sheet |
| Meal bookings (breakfast / lunch) | **Google Sheet → "Bookings" tab** (open it like Excel; download as .xlsx anytime) | Visitors book, the admin confirms |
| Uploaded photos | **Google Drive → "Shanti Website Photos"** | Admin panel uploads them automatically |
| School story, programs, committee, bank details, FAQ, built-in photos, design | **The code** (`src/data/siteData.ts`, `photos/`) | Developer (you), then push to GitHub |

Why it is fast:
- Every page is pre-built as plain HTML, so it opens instantly and Google can read it.
- Photos were 2–4 MB each and are now 40–120 KB on phones (WebP, resized).
- Content from the Sheet is cached in the visitor's browser, so repeat visits are instant.
- Fonts are self-hosted. The Malayalam font only downloads when Malayalam is switched on.

Other features:
- English ↔ Malayalam switch and an **A+** large-text button (top bar). Both are remembered.
- Works on phones, tablets and computers. It is keyboard and screen-reader friendly and respects "reduce motion".

---

## 2. Run it on your computer

You need **Node.js 20 or newer** (https://nodejs.org).

```bash
npm install          # first time only
npm run dev          # open http://localhost:3000
```

Before going live, check the production build:

```bash
npm run build        # creates the finished website in the /out folder
npx serve out        # preview it at http://localhost:3000
```

Without a Google Sheet connected, the site shows the sample content from `src/data/siteData.ts`. Meal requests then go to WhatsApp instead. Everything else works.

To connect the Sheet locally, copy `.env.local.example` to `.env.local` and fill in the values from Part 3.

> Your old `.env.local` still has Firebase keys. They are no longer used — you can delete those lines (and the Firebase project, after exporting anything you need from it).

---

## 3. Connect the Google Sheet (one time, ~15 minutes)

Use **the school's own Google account** (for example `shantispecialschool@gmail.com`), not a personal one. Then the school owns its data.

### 3.1 Create the Sheet and the script

1. Go to https://sheets.google.com and create a **blank spreadsheet**. Name it `Shanti Website`.
2. **File → Settings → Time zone → (GMT+05:30) India Standard Time → Save.**
3. **Extensions → Apps Script.** A code editor opens.
4. Delete everything in `Code.gs`. Paste the **entire** contents of [`google-apps-script/Code.gs`](google-apps-script/Code.gs) from this project. Click **💾 Save**.
5. Click **⚙ Project Settings** (left side) → set **Time zone** to `(GMT+05:30) India Standard Time`.

### 3.2 Run setup

1. Back in the **Editor**, choose `setup` in the function dropdown at the top and click **▶ Run**.
2. Google asks for permission: **Review permissions → choose the school account → Advanced → Go to (project) → Allow.**
   (Google shows "unverified app" because you wrote the script yourself. This is normal.)
3. The **Execution log** shows:
   ```
   ✅ Setup complete.
   🔑 ADMIN PASSWORD: shanti-1a2b3c4d
   ```
   **Write down the admin password.** The Sheet now has these tabs: News, Gallery, Products, Menu, Holidays, Bookings, Settings.

To **change the password** later: Apps Script → ⚙ Project Settings → **Script properties** → edit `ADMIN_PASSWORD`. Everyone gets logged out.

### 3.3 Publish the script as a "web app"

1. Click **Deploy → New deployment**.
2. Click ⚙ next to "Select type" → **Web app**.
3. Set **Execute as: Me** and **Who has access: Anyone**. ("Anyone" lets the website read the Sheet. The script never sends phone numbers or private notes to the public.)
4. Click **Deploy** and copy the **Web app URL** (`https://script.google.com/macros/s/AKfy…/exec`).
5. Test it: open the URL with `?action=ping` added at the end. You should see `{"ok":true,...}`.

This URL is your `NEXT_PUBLIC_SHEETS_API_URL`.

> ⚠️ **If you ever change Code.gs:** Deploy → **Manage deployments** → ✏️ **Edit** → Version: **New version** → **Deploy**. The URL stays the same. If you skip this, the old code keeps running.

### 3.4 Fill in the Settings tab

In the Sheet's **Settings** tab (or later in the admin panel → ⚙ Settings), fill in at least:

| key | example | used for |
|---|---|---|
| `phone` | `9447830972` | Call buttons everywhere |
| `whatsapp` | `919447830972` | Shop orders and meal requests (country code, digits only) |
| `upi_id` | `school@sbi` | Donations and shop payments. Leave empty to hide |
| `closed_weekdays` | `0` or `0,6` | Days with no meal booking (0 = Sunday, 6 = Saturday). Currently `0,6`. If the school opens on Saturdays, change it to `0` |
| `notify_email` | `school@gmail.com` | Get an email for every new meal booking (optional) |

---

## 4. Put the website online (Cloudflare Pages, free)

Cloudflare Pages is recommended. It is free, has unlimited visitors, servers in India (fast in Kerala), free HTTPS, and is easy to connect to a domain.

### 4.1 Put the code on GitHub

```bash
git add .
git commit -m "New school website"
git push
```
(If there is no GitHub repository yet, create one at https://github.com/new, then follow the "push an existing repository" commands GitHub shows.)

### 4.2 Create the Cloudflare Pages project

1. Sign up at https://dash.cloudflare.com (free plan).
2. **Workers & Pages → Create → Pages → Connect to Git** → choose your GitHub repository.
3. Build settings:
   - **Framework preset:** `Next.js (Static HTML Export)` (or "None")
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
4. **Environment variables** (Production):
   | Name | Value |
   |---|---|
   | `NODE_VERSION` | `22` |
   | `NEXT_PUBLIC_SHEETS_API_URL` | your Apps Script web app URL |
   | `NEXT_PUBLIC_SITE_URL` | `https://your-domain` (use the `*.pages.dev` address until you buy a domain) |
   | `NEXT_PUBLIC_GOOGLE_SHEET_URL` | link to your Google Sheet (optional, shown to the admin) |
5. Click **Save and Deploy**. In ~2 minutes the site is live at `https://<project>.pages.dev`.

From now on, **every `git push` updates the website automatically.**

> **Created a "Worker" instead of "Pages"?** (Cloudflare now often suggests Workers; the deploy command is `npx wrangler deploy`.) That works too. The included `wrangler.jsonc` tells it to upload the `out` folder.
> - **Build command:** `npm run build` · **Deploy command:** `npx wrangler deploy`
> - Put the `NEXT_PUBLIC_…` values under **Settings → Build → Variables and secrets** (they are needed *while building*, not at runtime).
> - The Worker name in `wrangler.jsonc` (`"name"`) must match the Worker's name in Cloudflare.
> - Without `wrangler.jsonc`, Wrangler tries to set up a Next.js server ("OpenNext") and fails with `pages-manifest.json … ENOENT`.

### 4.3 Auto-rebuild when the admin adds news (recommended for SEO)

Admin changes appear on the site immediately, because the site reads the Sheet live. For Google to also see new news and events in the pre-built pages, let the Sheet trigger a rebuild:

1. Cloudflare → your Pages project → **Settings → Builds → Deploy hooks → Add deploy hook** (name: `sheet`). Copy the URL.
2. Apps Script → ⚙ Project Settings → **Script properties → Add**: `DEPLOY_HOOK_URL` = that URL.

Now every admin change rebuilds the site (at most once every 5 minutes).

> **GitHub Pages instead?** `.github/workflows/deploy.yml` is included and rebuilds daily. Only use it **with a custom domain**: without one, GitHub serves the site from `/repo-name/` and the links break. Put the three `NEXT_PUBLIC_…` values under repo **Settings → Secrets and variables → Actions → Variables**.

---

## 5. Buy and connect a domain name

### 5.1 Which domain?

These names appear to be **free right now** (no DNS records found). Confirm at checkout:

| Domain | Why |
|---|---|
| **`shantispecialschool.org`** ⭐ | `.org` signals a charity or non-profit, which builds donor trust. Recommended |
| `shantispecialschool.in` | Indian. Often the cheapest first year |
| `santhispecialschool.com` | The address used in the older code. Matches the historical spelling |

Tip: you can buy two (e.g. `.org` + `.in`) and redirect one to the other, but one is enough.

### 5.2 What it costs (checked December 2026, approximate, prices change)

| Where | Domain | 1st year | Every year after | Notes |
|---|---|---|---|---|
| **Cloudflare Registrar** ⭐ | `.org` / `.com` | ≈ $10–11 (≈ ₹900) | **same price** | Sells at cost with no markup. Free privacy. Connects to Cloudflare Pages in one click |
| GoDaddy / Hostinger / BigRock | `.in` | ₹99–₹549 promo | **₹600–₹1,000+** | Cheap first year, but renewal costs more. Compare the **renewal** price |
| Porkbun / Namecheap | `.in` / `.org` | ≈ $8–11 | ≈ $8–13 | Good alternatives |

**Recommendation:** buy **`shantispecialschool.org` on Cloudflare** (~₹900/year, no price jump at renewal, everything in one place). Turn on **auto-renew** and keep a card on file. If the domain expires, the website goes offline.

Avoid paid "website builder", "SSL certificate" or "email hosting" add-ons at checkout. You don't need them; HTTPS is free with Cloudflare.

### 5.3 Connect the domain

**If bought on Cloudflare:** Pages project → **Custom domains → Set up a custom domain** → enter `shantispecialschool.org` → **Activate**. Also add `www.shantispecialschool.org`. Done (HTTPS is automatic within minutes).

**If bought elsewhere (GoDaddy etc.):**
1. Cloudflare dashboard → **Add a site** → enter the domain → Free plan. Cloudflare shows two **nameservers**.
2. At your registrar (GoDaddy → My Products → DNS → Nameservers → Change → "I'll use my own"), replace their nameservers with Cloudflare's two.
3. Wait up to 24 hours, then do the "If bought on Cloudflare" steps above.

**Finally:** set `NEXT_PUBLIC_SITE_URL` in Cloudflare Pages to `https://shantispecialschool.org` and click **Retry deployment**. Sitemap, social previews and Google listings then use the right address.

### 5.4 Free school email (optional)

Cloudflare → your domain → **Email → Email Routing** forwards `info@shantispecialschool.org` to the school's Gmail for free. Then put that address in `schoolInfo.email` in `src/data/siteData.ts`.

---

## 6. Get found on Google (SEO checklist)

Already built in:
- A proper title and description on every page, aimed at searches like "special school Vettom", "Shanti / Santhi / Shanthi Special School", "special school Tirur / Malappuram" and "sponsor a meal".
- Google "structured data" saying this is a **School + NGO** in Vettom with its address, founding date and parent organisation.
- `sitemap.xml`, `robots.txt` (admin hidden from Google), social-media preview image, fast pages and mobile-friendly design.

**Do these after launch. Steps 1 and 2 matter most:**

1. **Google Business Profile** (https://business.google.com): create a free listing for the school as a "Special education school" with the exact address, phone, opening hours, photos and the website link. This puts the school on **Google Maps** and in "near me" searches. It is the biggest single SEO win for a local school. Ask parents and visitors to leave reviews.
2. **Google Search Console** (https://search.google.com/search-console): Add property → Domain → verify (Cloudflare adds the DNS record automatically) → **Sitemaps** → submit `sitemap.xml`. Google then indexes the site within days.
3. **Bing Webmaster Tools** (https://www.bing.com/webmasters): "Import from Google Search Console" (one click).
4. Add the website link to the school's **Facebook / Instagram / YouTube** pages, then put those links in `schoolInfo.social` in `siteData.ts`.
5. Ask local friends of the school (MES Central School, Vettom Panchayat, Tirur news sites, donors' company pages) to **link to the website**. Links from local sites strongly help ranking.
6. **Post news and events regularly** from the admin panel. Fresh content with photos keeps the site ranking.
7. Write good captions for gallery photos (e.g. "Onam celebration 2026 at Shanti Special School, Vettom"). Google reads them.

---

## 7. For school staff: using the Admin panel

Open **`https://your-domain/admin`** (also linked as "Staff login" at the very bottom of every page) and enter the admin password.

| Tab | What you can do |
|---|---|
| 📰 **News & Events** | Add an event (date, title, description, photo). Events with a future date show as **"Upcoming"** at the top of the News page and on the home page. After the event, edit it and add the photos |
| 🖼️ **Gallery** | Upload photos with a caption and category. Uploaded photos appear first, before the built-in ones |
| 🛍️ **Shop items** | Add products the students make: name, price (e.g. `₹150`), photo, in stock yes/no |
| 🍽️ **Meal bookings** | See upcoming bookings with phone numbers. Call the sponsor, then set status to **Confirmed**. **Cancelled** frees the slot. "+ Add new" records a booking taken over the phone |
| 🍛 **Meal menu** | The dishes donors can choose from |
| 📅 **Holidays** | Days the school is closed (meals cannot be booked) |
| ⚙️ **Settings** | Announcement banner (e.g. "Annual Day on 15 Jan — all are welcome!"), phone, WhatsApp, UPI, student/staff numbers, booking rules |

Tips:
- **Photos:** take them on a phone and upload directly. They are shrunk automatically. Only upload photos of students when the family has agreed.
- **Malayalam fields are optional.** If empty, the English text is shown.
- **Hide instead of delete:** untick "Show on website" to hide something without losing it.
- Changes appear on the website **within about a minute**. Refresh the page.
- You can also edit the **Google Sheet directly** (it's quicker for many rows). Keep the first row (column names) unchanged. Leave `id` empty for new rows; it is filled in automatically.
- The login lasts 12 hours on that browser tab. After 8 wrong passwords, login pauses for 15 minutes.

---

## 8. Meal bookings — how they work

1. The donor opens **Sponsor a Meal**, chooses **Breakfast or Lunch**, picks a **green (free) date** on the calendar, ticks menu options, adds an occasion (optional), name and mobile number.
2. The booking is saved in the **Bookings** tab with status **`new`**. If `notify_email` is set, the school gets an email.
3. That slot immediately shows as **"Already sponsored"** for everyone. Two people can never book the same slot (the script locks while saving).
4. The admin **calls the donor** and arranges the count, cost and timing, then marks it **`confirmed`**, and later **`done`**.
5. If the donor cancels, mark **`cancelled`**. The slot becomes free again.

Rules (all set in **Settings**):
- `booking_days_ahead`: how far ahead people can book (default 60 days). Today cannot be booked; the earliest is tomorrow.
- `closed_weekdays`: e.g. `0,6` = no Sunday/Saturday bookings.
- **Holidays** tab: specific closed dates.
- `booking_note`: shown next to the form (e.g. "Lunch for ~80 students costs about ₹X").

**Privacy:** donors' phone numbers and office notes are **never sent to the website**. The public calendar only shows the first name, and only if the donor ticked "show my name".

**Excel:** in the Google Sheet, **File → Download → Microsoft Excel (.xlsx)** at any time. Or filter and sort the Bookings tab right there. It is a normal spreadsheet.

---

## 9. Shop & payments

**How it works now (no payment gateway needed):**
- Each product has an **"Order on WhatsApp"** button. It opens WhatsApp with a ready message ("I would like to order *Cloth bags (₹150)*… Quantity:") to the school's number, plus a **Call** button.
- The **"How to pay"** box shows the school's **UPI ID** (with a "Pay with UPI app" button on phones) and **bank details** with copy buttons. Buyers pay after the school confirms, and send a screenshot, or pay cash on pickup.
- **Cost: ₹0.** UPI has no fees. This is the simplest option for a small charity shop.

**Getting a UPI ID / QR for the school:** ask the school's bank (SBI or Kerala Gramin Bank) for a **UPI QR / merchant UPI ID for the current/savings account** (often free), or use **BHIM / PhonePe Business / Google Pay for Business**. Put the ID in Settings → `upi_id`.

**If you later want "Pay now" online with card/UPI/netbanking:**

| Option | Effort | Cost | Notes |
|---|---|---|---|
| **Razorpay Payment Pages / Payment Button** | No coding: create a page or button in the Razorpay dashboard, paste the link into a product's "link" or the Support page | ~2% per payment + GST | Needs KYC (NGO registration, PAN, bank). Supports 80G receipts and donation pages |
| Instamojo / Cashfree payment links | Same idea | ~2–3% | Simple payment links |
| Full cart + checkout | Needs a real backend | — | Not worth it for this size of shop |

With Razorpay, the easiest path: make one **Payment Page** per product (or one "Donate" page), copy its link, and add a "Pay online" button. Ask the developer, or put the link in a news item.

---

## 10. For the developer: changing text, photos and design

### Project map

```
photos/                      ← ORIGINAL photos (not published; full size)
public/images/               ← optimized photos (generated — don't edit by hand)
google-apps-script/Code.gs   ← the Google Sheet "backend"
scripts/optimize-images.mjs  ← photo optimizer (npm run images)
src/
  data/siteData.ts           ← ★ school info, story, programs, committee, bank, FAQ, nav
  data/siteConfig.ts         ← site URL + Google Sheet URL
  data/imageManifest.json    ← generated photo sizes
  app/                       ← one folder per page (page.tsx = SEO title/description, *View.tsx = content)
  app/globals.css            ← colours, fonts, buttons (design system)
  components/                ← Navbar, Footer, Photo, Cards (news/product/donate), Timeline, FAQ…
  lib/cms.ts                 ← reads the Google Sheet
```

### Change text (school info, phone, programs, story, FAQ, bank details)

Edit **`src/data/siteData.ts`**. Every English text has a Malayalam twin ending in `Ml`. Then run `npm run dev` to check, and `git push` to publish.

Page-specific text (e.g. the home page headline) is in that page's `*View.tsx` file, written as `t("English", "മലയാളം")`.

### Add or replace built-in photos

1. Put the original photo (any size, from a phone is fine) into **`photos/`** with a simple name, e.g. `photos/onam-2026.jpg`.
2. Run:
   ```bash
   npm run images
   ```
   This creates `public/images/onam-2026.webp` (large) and `onam-2026-sm.webp` (phones).
3. Use it by **name only**:
   - In the gallery: add `{ id: "g12", image: "onam-2026", category: "events", caption: "Onam 2026", captionMl: "ഓണം 2026" }` to `fallbackGallery` in `siteData.ts`.
   - In a page: `<Photo src="onam-2026" alt="Onam celebration" sizes="100vw" />`.
   - A committee member's picture: `photo: "secretary"` in `management`.
4. Replacing the logo: overwrite `photos/logo.jpg` and run `npm run images`. The favicon and app icon update too.
5. Replacing the main home-page photo: overwrite `photos/school-family.jpg`. The social-media preview image also updates.

For everyday photos (events, gallery), using the **admin panel** is easier. No code needed.

### Change colours and fonts

`src/app/globals.css` → the `@theme` block at the top. The colours come from the logo (magenta, orange, green, blue). Change a value there and the whole site follows. Fonts are set in `src/app/layout.tsx`.

### Add a page

1. Create `src/app/new-page/page.tsx` (copy any existing page folder as a template).
2. Add it to `navLinks` in `siteData.ts` and to the list in `src/app/sitemap.ts`.

### Change what the admin can edit

Add a column in `SCHEMA` (Code.gs, redeploy as a **New version**), add the column header in the Sheet, add a field in `SECTIONS` in `src/app/admin/AdminView.tsx`, and read it in `src/lib/cms.ts`.

### Useful commands

| Command | Does |
|---|---|
| `npm run dev` | Local preview with live reload |
| `npm run build` | Build the final site into `out/` |
| `npm run images` | Optimize photos from `photos/` |
| `npm run lint` | Check code for mistakes |

---

## 11. Information still needed from the school

Search `siteData.ts` for **`[TO BE VERIFIED]`**, and collect:

- [ ] Main school **phone**, **WhatsApp**, **email**, exact **opening hours** (Mon–Sat? Then set `closed_weekdays` to `0`)
- [ ] Exact **Google Maps location**: open the school on Google Maps → Share → Embed a map → copy the `src="…"` link into `googleMapsEmbed`, and the coordinates into `geo`
- [ ] **Account holder name** for both bank accounts, and a **UPI ID**
- [ ] Current **number of students and staff** (admin panel → Settings)
- [ ] **Staff names and roles** (with consent), committee photos
- [ ] **P. Balakrishnan Master's** short biography and photo, and the year the name changed
- [ ] Real **testimonials** from parents or volunteers (with permission). Add them to `testimonials` with `verified: true`
- [ ] **Facebook / Instagram / YouTube** links
- [ ] More photos: classes, therapy, vocational unit products (for the shop), celebrations

---

## 12. Troubleshooting

| Problem | Fix |
|---|---|
| Admin panel says "Google Sheet is not connected" | `NEXT_PUBLIC_SHEETS_API_URL` is missing in Cloudflare → Settings → Environment variables. Add it and **retry the deployment** |
| Changes to Code.gs don't take effect | Deploy → Manage deployments → Edit → **New version** → Deploy |
| "Tab … is missing" error | Run `setup` again in Apps Script (it never deletes data) |
| Uploaded photos don't show | The Google account may block public sharing (some Workspace/school accounts do). Use a normal Gmail account, or allow "Anyone with the link" sharing in the Google Admin console |
| Booking says "this date cannot be booked" | Check Settings → `booking_days_ahead`, `closed_weekdays`, and the Holidays tab |
| Dates off by one day | Set the Sheet's (File → Settings) **and** the Apps Script project's time zone to India (GMT+05:30) |
| New news doesn't show on Google | Set up the deploy hook (4.3) and submit the sitemap in Search Console. Google can take a few days |
| Forgot admin password | Apps Script → ⚙ Project Settings → Script properties → `ADMIN_PASSWORD` |
| Site shows old content | Refresh. The browser keeps a copy for speed and updates it in the background within seconds |

**Google's free limits** are far above what a school site needs. A free Gmail account allows thousands of website requests per day, about 100 booking-notification emails per day, and 15 GB of Drive storage (roughly 50,000 uploaded photos).
