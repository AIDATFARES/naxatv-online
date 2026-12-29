# naxatv.online: new project

- Status: **new project**, built by the domain pipeline (see ../../CLAUDE.md).
- Brand (domain without extension): **naxatv**. Write it as a readable brand name (for example "portoiptv" becomes "Porto IPTV") and use exactly that spelling everywhere, and as the <Brand> argument of qa-check.
- Domain: **naxatv.online**. Canonical URL: **https://www.naxatv.online** (always www, playbook §13).
- WhatsApp number: **+447882781998** (wa.me link: https://wa.me/447882781998). Never show the number as visible text (QA rule); use it only in WhatsApp links.
- Number given on 2026-12-28 from numbers.md.
- Movie & series posters section: **YES, as a small horizontal auto-scrolling strip** (about 75% of sites have it, so they don't all look alike).
- Images: mix freely from the whole pool (D:\iptv img and all its subfolders, D:\IPTV branded\design-library, the public/ image folders of older projects in D:\IPTV branded\*), a mix no other site has; be creative in the design.
- Channel/player screenshots: **allowed and normal, but NEVER as the hero image** (owner, Dec 15 2026): keep the usual horizontal auto-scrolling strip of player/channel captures lower on the page (home + /channels/), with lightbox on click. Only the HERO may never be a player/app screenshot.
- Training file: D:\IPTV branded\IPTV-SITE-PLAYBOOK.md

## Design assigned by the main session (do not change, do not pick your own)

- **Port for your dev/preview server: 3106** (yours alone).
- **Theme / page background:** LIGHT soft grey-blue (#f3f6f8 page, #e6ecf1 alt sections, white cards, deep slate bands #15232c for CTA/footer). Sections must be easy to tell apart CALMLY: at most two close background tones plus spacing or a thin divider. Never many colours, never a different background on every section.
- **Colours:** deep teal #0f6e68 main (white on buttons) + warm orange #ef7d2e accent. Check contrast: body text and small text must be clearly readable (>=4.5:1).
- **Fonts:** Urbanist (headings) / Open Sans (body). next/font/google: for VARIABLE fonts do NOT pass a weight array (it builds locally but fails on Vercel). Give weights only to non-variable fonts.
- **Hero:** BACKGROUND PHOTO hero, text + 2 buttons on the LEFT, photo on the RIGHT. A player/app screenshot is NEVER the hero. The usual horizontal player/channel screenshot strip lower on the page stays normal.
- Read ../../design-used.md BEFORE you start and append your line as soon as you settle the look; if what is assigned here clashes badly with an existing site, keep the assigned family and vary the shades/layout, do not switch to a used palette.
- Read ../../hero-used.md BEFORE choosing your hero photo and RESERVE it at once by appending your line (exact source path or Pexels/Unsplash URL + ID). Open the other photo heroes and compare by eye: a different photo SHOOT is required, not just a different ID.
