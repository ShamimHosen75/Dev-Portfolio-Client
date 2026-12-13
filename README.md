# Dev-Portfolio-Client

Production portfolio for **ashikur.info**: React 19 + Vite + TypeScript (strict) + Tailwind CSS v4, built as a 100% static site for Web Host BD cPanel shared hosting, with a native PHP contact handler.

## Scripts

```bash
npm install
npm run dev        # local dev server (PHP doesn't run here; the form shows a "Dev preview" toast)
npm run typecheck  # tsc --noEmit
npm run lint       # eslint, zero warnings allowed
npm run build      # type-check + production build into dist/
npm run preview    # serve dist/ locally
```

## Where to edit client info

| What | File |
| --- | --- |
| Name, monogram, tagline, domain, email, WhatsApp, location, socials, CV path, SEO/OG text | `src/data/site.ts` (also injected into `index.html` at build time) |
| Skills, pillars, ecosystem tools | `src/data/skills.ts` |
| Projects (title, description, tags, `liveUrl`, screenshot path) | `src/data/projects.ts` |
| Delivery process steps | `src/data/process.ts` |
| Testimonials | `src/data/testimonials.ts` |
| Strengths, stats, principles, services, footer capabilities | `src/data/content.ts` |
| Contact recipient / sender / rate limits / allowed origins | top of `public/contact.php` (`$TO_EMAIL`, `$FROM_EMAIL`, …) |
| Domain in HTTPS redirect, robots, sitemap | `public/.htaccess`, `public/robots.txt`, `public/sitemap.xml` |
| CV download | put the PDF at `public/cv/Ashikur_CV.pdf` (or change `cvPath`) |

Optional: set `VITE_CONTACT_ENDPOINT` in `.env` to post the form somewhere other than `/contact.php`.

## Project preview screenshots

Each project card scrolls through a full-page screenshot of the live site on hover (tap on mobile). The screenshots live in `public/projects/` and are generated from the `liveUrl` values in `src/data/projects.ts`:

```bash
npm i --no-save playwright && npx playwright install chromium
npm run capture:previews              # all projects
npm run capture:previews -- lumeo     # just one
```

Until a screenshot exists, the card shows the site's domain as a placeholder.

## Deploy to Web Host BD cPanel

1. `npm run build` and confirm `dist/` has `index.html`, `assets/`, `contact.php`, `.htaccess`, `favicon.svg`, `robots.txt`, `sitemap.xml`.
2. In cPanel, create the mailbox `noreply@ashikur.info` (**Email Accounts**) and make sure `hello@ashikur.info` exists or forwards somewhere you read.
3. Open **File Manager** → `/home/ashikuri/public_html/`. Enable **Settings → Show Hidden Files (dotfiles)**. Back up and remove the old site files (keep `.well-known/` and `cgi-bin/`).
4. Zip the *contents* of `dist/` (not the folder itself, include `.htaccess`), upload the zip to `public_html/`, and **Extract**. Delete the zip.
5. Run **SSL/TLS Status → Run AutoSSL** for `ashikur.info` and `www.ashikur.info`, then open `https://ashikur.info`.
6. Send a test message from the contact form. If mail lands in spam, enable SPF/DKIM under **Email Deliverability**, or switch to SMTP using the PHPMailer notes in `contact.php`.

No Node.js is needed on the server.
