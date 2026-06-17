# RemoteRecruit — Features Landing Page

A responsive recreation of the **RemoteRecruit - Features** page from Figma, built for the Web Developer Technical Examination.

**Design reference:** [Figma — Design (Copy)](https://www.figma.com/design/RoDzwLsPuYbVPTYzSQhZoS/Design--Copy-?node-id=0-1)

## Tech Stack

- **React 19** with TypeScript
- **Vite** for development and production builds
- **Tailwind CSS v4** for styling
- **Framer Motion** for scroll reveal animations
- **pnpm** package manager

## Features

- Component-based architecture (Header, Hero, Features, CTA, FAQ, Pricing, Footer)
- Fully responsive layout (mobile, tablet, desktop)
- Scroll-triggered fade/slide animations
- Hover and transition states on buttons and links
- Lazy-loaded images
- Scroll-to-top button
- Accessible markup (semantic HTML, ARIA labels, focus states)

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (`npm install -g pnpm`)

### Install & Run

```bash
cd remoterecruit
pnpm install
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
pnpm build
pnpm preview
```

## Project Structure

```
src/
├── components/
│   ├── layout/       # Header, Footer
│   ├── sections/     # Page sections
│   └── ui/           # Reusable UI (Button, Badge, LazyImage, etc.)
├── data/
│   └── content.ts    # Copy and mock data from Figma
└── App.tsx
public/
└── assets/           # SVG assets from design files
```

## Known Issues / Limitations

- Figma MCP asset URLs were used during design extraction; production build uses local SVG assets from the provided `assets/` folder.
- FAQ answers use placeholder copy from the Figma design.
- Social links are placeholders (`#`) — wire to real URLs when available.
- Lighthouse scores depend on deployment environment; run audits after deploying to Vercel/Netlify.

## Deployment

Deploy the `remoterecruit` folder to [Vercel](https://vercel.com) or [Netlify](https://netlify.com):

```bash
pnpm build
# Output in dist/
```
