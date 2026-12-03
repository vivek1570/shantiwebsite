# Shanti Special School, Vettom — Website

Official website of **P. Balakrishnan Master Memorial Special School (Shanti Special School)**, Vettom, Tirur, Kerala: a free, charitable special school run by Vettam Kalasamskarika Vedi.

- Fast static site (Next.js + Tailwind), English / Malayalam, mobile-first, SEO-ready
- **No database or server:** news, events, gallery, shop items and **meal bookings** live in a Google Sheet
- **Admin panel** at `/admin` for school staff (password login, photo uploads to Google Drive)

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # static site in /out
npm run images    # optimize photos placed in /photos
```

👉 **Read [WEBSITE_GUIDE.md](WEBSITE_GUIDE.md)** for Google Sheet setup, deployment, buying a domain, SEO, and how to update content and photos.
