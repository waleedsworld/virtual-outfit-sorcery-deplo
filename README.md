# VirtualFit — AI Virtual Clothing Try-On 👗🪄

> Try before you buy, minus the awkward fitting-room lighting. VirtualFit lets you
> upload a photo of yourself, drop in any garment, and watch AI dress you up in
> seconds. It's the closet of the future, and it fits in your browser.

VirtualFit (branded **VitrOn** in the UI) is a snappy React + TypeScript single-page
app that turns two photos — you and a piece of clothing — into a realistic virtual
try-on. There's a general try-on flow plus a dedicated **Islamic Try-On** experience
for modest fashion.

![VirtualFit home page](docs/media/home-desktop.png)

---

## ✨ Features

- **Upload & try on** — drop in a full-body photo and a garment image, hit *Generate*, and get a composited result back.
- **Two flows** — a general Virtual Try-On and a purpose-built **Islamic Try-On** page for modest outfits.
- **Drag-and-drop uploads** — with live previews, file-type/size validation, and friendly error states.
- **Download & share** — save your result or share it straight from the result card.
- **Before/after comparison slider** — see the transformation side by side.
- **Fully responsive** — looks at home on a phone, a tablet, or a wide monitor.
- **Smooth in-app navigation** — hash links scroll to the right section, and every route change lands you at the top.
- **SEO-ready** — per-page meta tags via `react-helmet-async`.

![Virtual Try-On page](docs/media/tryon-desktop.png)

---

## 🧰 Tech Stack

- **Vite** — lightning-fast dev server and build
- **React 18 + TypeScript**
- **Tailwind CSS** + **shadcn/ui** (Radix primitives) for the component library
- **React Router** for client-side routing
- **TanStack Query** for data fetching plumbing
- **Lucide** icons + **Sonner** toasts

The try-on itself is powered by an external inference API (`tryon.techrealm.pk`),
so the frontend stays lightweight — it just orchestrates the uploads and renders
the result.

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

### Other handy scripts

```sh
npm run build      # production build into dist/
npm run preview    # serve the production build locally
npm run lint       # run ESLint
```

---

## 📁 Project Structure

```
src/
├── components/        # UI building blocks (Navbar, HeroSection, UploadArea, …)
│   └── ui/            # shadcn/ui primitives
├── pages/             # Index, TryOn, IslamicTryOn, NotFound
├── services/          # tryOnService.ts — talks to the try-on API
├── hooks/             # use-mobile, use-toast
├── utils/             # MetaTags helper
└── App.tsx            # routes + providers
```

---

## 🌐 Live Demo

**Live demo — deploying soon.** In the meantime, `npm run dev` gets you the full
experience locally in under a minute.

---

## 🤝 Contributing

Found a wrinkle? Open an issue or send a PR. Keep changes focused, run `npm run lint`
and `npm run build` before pushing, and please describe *what* you changed and *why*.

---

## 📝 Notes

- Uploaded images are sent to the third-party try-on API for processing; don't upload anything you wouldn't want leaving your machine.
- Max upload size is 5 MB per image (JPG / PNG / WEBP).

Happy fitting — may all your outfits be *sew* on point. ✂️
