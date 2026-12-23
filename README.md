# Pedro Carmona — Portfolio

A creative, modern portfolio site built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **Icons:** Lucide React

## 📦 Getting Started

### Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Production Build

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## 📁 Project Structure

```
/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   └── globals.css        # Global styles
│   ├── components/             # React components
│   │   ├── hero/              # Hero section
│   │   ├── skills/            # Skills section
│   │   ├── experience/        # Experience timeline
│   │   ├── projects/          # Projects showcase
│   │   ├── contact/           # Contact form
│   │   ├── background/        # Animated background
│   │   ├── ui/                # UI components (ThemeToggle)
│   │   └── providers/         # Context providers
│   ├── contexts/              # React contexts (Theme)
│   └── lib/                   # Utility functions
├── public/
│   └── hero/                  # Avatar image
└── types/                     # TypeScript type definitions
```

## 🎨 Features

- ✨ Modern, responsive design
- 🌓 Dark/Light mode toggle
- 📱 Mobile-first, fully responsive
- 🎭 Smooth animations with Framer Motion
- ⚡ Optimized performance
- 🔍 SEO optimized
- ♿ Accessibility features

## 📝 Deployment

The site is a static export (`next build` → `docs/`) hosted on Firebase Hosting (project `pedro-carmona`):

```bash
npm run deploy
```

Pull requests get a Firebase preview deploy via GitHub Actions.

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)

