<div align="center">

# VirtualFit — AI Virtual Clothing Try-On 👗🪄

### _Try before you buy — minus the awkward fitting-room lighting._

Upload a photo of yourself, drop in any garment, and watch AI dress you up in seconds.
It's the closet of the future, and it fits in your browser.

[**🌐 Live demo → aitryon.zuhd.store**](https://aitryon.zuhd.store) &nbsp;·&nbsp; React 18 + TypeScript &nbsp;·&nbsp; Vite &nbsp;·&nbsp; Tailwind + shadcn/ui

![VirtualFit in action](docs/media/demo.gif)

</div>

---

VirtualFit (branded **VitrOn** in the UI) is a snappy React + TypeScript single-page app
that turns two photos — you and a piece of clothing — into a realistic virtual try-on.
There's a general try-on flow, a dedicated **Islamic Try-On** experience for modest
fashion, a curated **Style Gallery**, and a **My Lookbook** that quietly remembers every
look you've generated. No sign-up. No fitting-room queue. Just _sew_ much fun. ✂️

<table>
<tr>
<td width="50%"><img src="docs/media/screenshot-home-light.png" alt="VirtualFit landing page (light theme)" /></td>
<td width="50%"><img src="docs/media/screenshot-home-dark.png" alt="VirtualFit landing page (dark theme)" /></td>
</tr>
<tr>
<td align="center"><em>Editorial landing page — light</em></td>
<td align="center"><em>…and it dresses for the dark, too</em></td>
</tr>
</table>

---

## ✨ What's new in this release

This round was a head-to-toe glow-up. The highlights:

| ✦ | Feature | What it does |
|---|---------|--------------|
| 🖼️ | **Style Gallery** | A curated, searchable, category-filterable wall of looks at `/gallery`. Tap any look and it rides a `?garment=` deep link straight into the try-on, pre-selected and ready. |
| 📔 | **My Lookbook** | Every try-on you generate is saved durably to **IndexedDB** — image bytes and all — so your looks survive refreshes. Revisit, compare, download, or delete them at `/lookbook`, with a live count badge in the navbar. |
| 🎨 | **Editorial UI system** | A refreshed fashion-tech design language: new type scale, gradient brand marks, glassy cards, tasteful motion, and full **light + dark** theming. |
| ♿ | **Accessibility pass** | Skip-link, proper `<main>` landmarks, ARIA on the navbar/uploader/result cards, and a **fully keyboard-operable** before/after comparison slider (arrow keys, Home/End). |
| ⚡ | **Performance pass** | Route-level code-splitting, isolated `react`/`query` vendor chunks, lazy + async-decoded images, and font preconnect — smaller first paint, faster everything. |
| 📱 | **Mobile hardening** | Scroll-locked mobile menu with Escape/resize dismissal, bigger touch targets, and a comparison slider that no longer fights the page scroll. |
| 🧪 | **A/B landing hero** | A benefit-led dark "challenger" hero behind `/?variant=b` via a URL-driven, shareable, deterministic toggle. |
| 🔎 | **SEO & packaging** | Per-route canonical + Open Graph/Twitter tags, `WebApplication` JSON-LD, sitemap, robots, a PWA manifest with a full favicon set, and an MIT license. |
| ✅ | **Tests & CI** | 24 Vitest unit/component tests + 5 Playwright e2e smoke tests, wired into GitHub Actions (lint · build · unit · e2e). |

### Plus the essentials that started it all

- **Upload & try on** — drop in a full-body photo and a garment image, hit *Generate*, get a composited result.
- **Two flows** — a general Virtual Try-On and a purpose-built **Islamic Try-On** for modest outfits.
- **Drag-and-drop uploads** — live previews, file-type/size validation, and friendly error states.
- **Before/after comparison slider** — see the transformation side by side (now keyboard-driven).
- **Download & share** — save your result or share it from the result card.

<table>
<tr>
<td width="66%"><img src="docs/media/screenshot-gallery.png" alt="Style Gallery with category filters" /></td>
<td width="34%"><img src="docs/media/screenshot-mobile.png" alt="VirtualFit on mobile" /></td>
</tr>
<tr>
<td align="center"><em>Style Gallery — filter by occasion, one-tap try-on</em></td>
<td align="center"><em>Looks right at home on a phone</em></td>
</tr>
</table>

---

## 🅰️/🅱️ Try the A/B hero

The landing page ships with two heroes, chosen deterministically by URL so a variant is
shareable and easy to QA:

| URL | Hero |
|-----|------|
| [`/`](https://aitryon.zuhd.store/) | **Control (A)** — brand-led editorial split layout |
| [`/?variant=b`](https://aitryon.zuhd.store/?variant=b) | **Challenger (B)** — benefit-led, full-bleed dark stage with social proof |

Details in [`docs/AB_VARIANTS.md`](docs/AB_VARIANTS.md).

---

## 🧰 Tech Stack

- **Vite** — lightning-fast dev server and build (with vendor/route code-splitting)
- **React 18 + TypeScript**
- **Tailwind CSS** + **shadcn/ui** (Radix primitives)
- **React Router** for client-side routing · **TanStack Query** for data plumbing
- **IndexedDB** for the persistent Lookbook · **Lucide** icons · **Sonner** toasts
- **Vitest** + **Testing Library** + **Playwright** for tests

The try-on itself is powered by an external inference API, so the frontend stays
lightweight — it just orchestrates the uploads and renders the result.

---

## 🚀 Getting Started

You'll need **Node.js 18+** and **npm**. (No npm? Grab it with
[nvm](https://github.com/nvm-sh/nvm#installing-and-updating) — it's the comfiest way.)

```sh
# 1. Clone the repo
git clone https://github.com/waleedsworld/virtual-outfit-sorcery-deplo.git
cd virtual-outfit-sorcery-deplo

# 2. Install dependencies
npm install

# 3. Start the dev server (hot-reloading + instant preview)
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:8080`) and start dressing up.

### Handy scripts

```sh
npm run build          # production build into dist/
npm run preview        # serve the production build locally
npm run lint           # run ESLint
npm run test           # Vitest unit + component tests
npm run test:e2e       # Playwright end-to-end smoke tests
```

---

## 📁 Project Structure

```
src/
├── components/          # UI building blocks (Navbar, HeroSection, HeroSectionB,
│   │                    #   UploadArea, ComparisonSlider, SkipLink, PageLoader, …)
│   └── ui/              # shadcn/ui primitives
├── pages/               # Index, TryOn, IslamicTryOn, Gallery, Lookbook, NotFound
├── services/            # tryOnService.ts (API) · lookbookService.ts (IndexedDB)
├── hooks/               # useLookbookCount, use-variant, use-mobile, use-toast
├── data/                # lookbook.ts — curated gallery looks
├── utils/               # MetaTags helper
└── App.tsx              # routes (lazy) + providers
e2e/                     # Playwright smoke tests
```

---

## 🌐 Live Demo

**Live at [aitryon.zuhd.store](https://aitryon.zuhd.store)** — deployed on Cloudflare Pages.
Prefer local? `npm run dev` gets you the full experience in under a minute.

---

## 🤝 Contributing

Found a wrinkle? Open an issue or send a PR. Keep changes focused, run `npm run lint`,
`npm run test`, and `npm run build` before pushing, and please describe *what* you changed
and *why*.

---

## 📝 Notes

- Uploaded images are sent to a third-party try-on API for processing; don't upload anything you wouldn't want leaving your machine.
- Max upload size is 5 MB per image (JPG / PNG / WEBP).
- Your saved Lookbook lives only in your browser's IndexedDB — it never leaves your device.

Happy fitting — may all your outfits be *sew* on point. ✂️
