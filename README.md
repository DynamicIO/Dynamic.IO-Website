# www.dynamicio.net

Static multi-page site. No build step and no dependencies to install: everything in `public/` is served as-is.

## Replacing the old Next.js site (one time)

1. In your local copy of the repo, make a branch: `git checkout -b new-site`
2. Delete everything except the hidden `.git` folder.
3. Copy everything from this folder in, including the hidden `.gitignore`, so `vercel.json` and `public/` sit at the top level.
4. `git add -A`, `git commit -m "New website"`, `git push -u origin new-site`. Vercel builds a preview link for the branch.
5. Check the preview, then merge the branch into your production branch.

`vercel.json` already tells Vercel this is a plain static site (no framework, install or build step; files served from
`public/`), so the project's old Next.js settings are overridden. To undo a deployment: Vercel → Deployments → the last
good one → Instant Rollback.

After launch: send a test from both contact forms, and submit `https://www.dynamicio.net/sitemap.xml` in Search Console.

## Pages
`index` · `services` · `process` · `studio` · `contact` · `blog` (+ 5 posts in `/blog/`) · `privacy` · `404`

Blog posts keep their exact old addresses (`/blog/<slug>`), so their search rankings carry over.

## Redirects from the old site (in `vercel.json`)
| Old | New |
|---|---|
| `/about` | `/studio` |
| `/services/web-development-company`, `technology-consulting-services`, `website-performance-optimization`, `database-architecture-services` | `/services#custom-software` |
| `/services/mobile-application-company` | `/services#mobile-apps` |
| `/services/3d-web-development-company`, `ui-ux-design-services` | `/services#brand` |
| `/services/web-security-implementation` | `/services#cybersecurity` |
| `/locations`, `/locations/*` | `/studio` |
| `/projects`, `/projects/*`, `/portfolio`, `/work` | `/` |
| old keyword aliases (`/web-development`, `/app-development`, …) | matching service |
| `dynamicio.net/*`, `dynamicio.vercel.app/*` | `https://www.dynamicio.net/*` |

All are permanent (301/308), so search engines move the old pages' standing to the new ones.

## Contact forms
`/contact` has two forms: `#call` (a short request for a 20-minute call) and `#brief-section` (a full project brief).
Both send through EmailJS with the same service, template and public key as the old site
(`service_bz8vowa` / `template_vtn5itn`). The template receives `name`, `email`, `subject` and `message`; everything else
is written into the message. A hidden field filters simple spam bots. After sending, visitors land on `/thanks`.
Check in the EmailJS dashboard which inbox the template delivers to (it should be info@dynamicio.net).

## Analytics
`public/assets/js/stats.js` loads Vercel Web Analytics (no cookies) on the live domain only. Turn it on in Vercel → Project →
Analytics. Page views of `/thanks` are the number of enquiries.

## Testimonials
Once you have real, approved quotes, add this section to `public/index.html` after the "100+" section (styles are ready):

```html
<section class="scene" data-pose="x:3.9 y:1.7 s:.45 ex:.8 o:.5" data-pose-m="x:0 y:2.3 s:.42 ex:.6 o:.32">
  <div class="wrap"><h2 data-scramble>What clients say.</h2>
    <div class="quotes" data-stagger>
      <figure><blockquote>Quote</blockquote><figcaption><strong>Name</strong><span>Role, company</span></figcaption></figure>
    </div></div>
</section>
```

## Security headers (in `vercel.json`)
Content-Security-Policy (inline scripts allowed only by hash), HSTS, X-Frame-Options, X-Content-Type-Options,
Referrer-Policy, Permissions-Policy, Cross-Origin-Opener-Policy. If you edit the inline loading-screen script
in the pages, update its `sha256-…` hash in the CSP too, or the browser will block it.

## How the 3D works
Each page has its own object, chosen by `data-scene` on `<div class="stage">`:

| Page | Object |
|---|---|
| Home, 404 | the logo (`scene.js`) |
| Services | six objects in orbit; each steps forward for its own section |
| Process | a tower that is drawn, framed, built and lit as you scroll |
| Studio | 100+ tiles: globe, field, New York and Miami skylines, then the logo |
| Contact | a paper plane |
| Blog and posts | a fan of pages |
| Privacy | a padlock |

Everything except the logo is built in `public/assets/js/models.js`. The Process and Studio objects follow the order of the
page's sections, so if you add or remove a section there, update the matching list in that file.

`public/assets/js/scene.js` draws the logo's three facets (Three.js) on one fixed canvas behind the page.
Each `<section>` carries `data-pose="x:… y:… s:… ex:… o:… g:…"` (and `data-pose-m` for phones):
position, scale, how far the facets come apart, canvas opacity, blueprint-grid strength.
Between sections the pose is interpolated by scroll position, so the logo moves continuously with the page.
It responds to scrolling only: clicks, hovering and mouse movement don't move it.
Rendering: Three.js r170 (bundled with its post-processing add-ons in `public/assets/vendor/three.bundle.min.js`),
physically based materials (brushed silver, iridescent lacquered blue, polished graphite) lit by a studio environment,
4x multisampled HDR render, soft bloom, then a finishing pass with film grain, vignette and a scroll-speed colour fringe.
Phones and tablets use the same model and lighting at retina resolution with 4x antialiasing, but draw straight to the
screen without the full-screen film passes, and turn the logo between two composed angles instead of spinning it.

Scroll motion (headline reveals, the horizontal process strip, count-up) is in `public/assets/js/site.js` (GSAP + ScrollTrigger).
The extra layer — smooth scroll (Lenis, desktop only), page-transition curtain, magnetic buttons, decoding headings
(`data-scramble`), scroll-speed skew (desktop only), card spotlights, footer draw — is in `public/assets/js/fx.js`.
Everything respects "reduce motion".

## Loading screen
The loader markup and its small script sit at the top of every page's `<body>`. It counts real progress (page, fonts,
first 3D frame) and waits at least 0.65 s and at most about 2 s on the first visit; later pages in the same visit skip it and a plain curtain lifts instead.
When it lifts it fires `dio:ready`; the hero animations, the 3D fly-in and smooth scrolling all start from that event.

## SEO
Unique title/description/canonical per page (www.dynamicio.net), Open Graph + Twitter cards, JSON-LD
(ProfessionalService, Services, FAQPage, BlogPosting, Breadcrumbs, ContactPage), `sitemap.xml`, `robots.txt`, `llms.txt`.

## Fonts and libraries
Archivo and Geist are self-hosted (SIL Open Font License). Three.js (bundled with its add-ons), GSAP, Lenis and EmailJS are in `public/assets/vendor/`,
so the site loads nothing from other domains except the EmailJS API when the form is sent.
