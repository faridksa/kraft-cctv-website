# KRAFT Enterprises website

Next.js website, hosted on Vercel. No database and no login: the site is edited on GitHub.

## Change something (no computer set-up needed)

| I want to | Do this on GitHub |
|---|---|
| Add project photos | Open `public/images/projects/` → **Add file → Upload files** → Commit. File name = caption, e.g. `residential-society--mira-road.jpg` |
| Change phone, WhatsApp, email, address, hours | Open `lib/content.js` → pencil icon → edit `business` → Commit |
| Change services, FAQs, areas, brands, banner text | Same file, `lib/content.js` |
| Change the long text on a service page | `lib/serviceDetails.js` |
| Add a customer review (real, with permission) | `lib/content.js` → `testimonials: [{ name: 'Name', role: 'Area', text: 'Review' }]` |
| Replace a service photo | Upload a file with the same name into `public/images/` |

Vercel rebuilds the website by itself within about 2 minutes after each commit.

## Enquiries

The quote form emails the details to `enquiryEmail` in `lib/content.js` and opens WhatsApp. The first email sent to a
new address is an **activation mail from FormSubmit**: click "Activate" once, after that enquiries arrive normally.

## Put it live

1. Vercel → **Add New → Project** → import this GitHub repository → **Deploy** (no settings needed).
2. Vercel → Project → **Domains** → add your domain and set the DNS records it shows. SSL is automatic.
3. Set `siteUrl` in `lib/content.js` to the real `https://` address (used by Google and sharing).
4. Google Search Console: submit `/sitemap.xml`. Create a Google Business Profile.

Note: Vercel's free (Hobby) plan is for non-commercial use; a business website needs the Pro plan.

## Run on a computer

```
npm install
npm run dev
```

## Before launch, check

Phone and WhatsApp numbers, email, address, working hours, brand list, and replace sample photos with your own work.
Photo sources and licences: `public/images/CREDITS.md`.
