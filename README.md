
# Multi-Page Website for FONSIS

Modern marketing site for the Fonds Souverain d'Investissements Strategiques (FONSIS), built as a multi-section React application with animated page transitions, a mega-navigation header, and rich content modules tailored to sovereign investment storytelling.

## Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Customization Guide](#customization-guide)
- [Attribution](#attribution)
- [License](#license)

## Features
- Mega navigation with hover-driven drop-down sections and mobile-friendly slide-down menu
- Animated page transitions powered by `motion/react` for a polished browsing experience
- Dark/light mode toggle with global theme variables and responsive layouts
- Dedicated landing sections for portfolio, governance, impacts, partners, media resources, and contact touchpoints
- Component-driven architecture (`Navigation`, `Footer`, `pages/*`) that keeps content modular and easy to extend
- Global styling system using layered utility classes and color tokens defined in `src/styles/globals.css`

## Tech Stack
- [React 18](https://react.dev/) with functional components and hooks
- [Vite 6](https://vitejs.dev/) development tooling
- [TypeScript](https://www.typescriptlang.org/) authoring via `.tsx` modules
- [Radix UI primitives](https://www.radix-ui.com/) and [Lucide](https://lucide.dev/) icons for accessible interactions
- [Motion](https://motion.dev/) for animation orchestration

## Project Structure
```
fonsis/
|-- index.html
|-- package.json
|-- src/
|   |-- App.tsx                 # Routing state and page orchestration
|   |-- main.tsx                # React root
|   |-- index.css               # Bundled utility layer
|   |-- styles/
|   |   `-- globals.css         # Theme tokens and design system helpers
|   |-- img/                    # Brand assets (logo, etc.)
|   `-- components/
|       |-- Navigation.tsx      # Header, mega menu, dark-mode toggle
|       |-- Footer.tsx          # Contact info, social links, legal footer
|       `-- pages/              # Individual content sections
`-- vite.config.ts
```

## Getting Started
### Prerequisites
- Node.js **18.x** or later (LTS recommended)
- npm **9.x** or later (bundled with recent Node releases)

### Installation
1. Clone the repository  
   ```bash
   git clone <repository-url>
   cd fonsis
   ```
2. Install dependencies  
   ```bash
   npm install
   ```

### Local Development
```bash
npm run dev
```
The Vite dev server prints a local URL (default `http://localhost:5173`). Hot module replacement is enabled out of the box.

### Production Build
```bash
npm run build
```
Vite outputs the optimized bundle to `dist/`. Serve the folder with any static file host (Netlify, Vercel, GitHub Pages, etc.).

## Available Scripts
| Script         | Description                                   |
| -------------- | --------------------------------------------- |
| `npm run dev`  | Starts the Vite development server with HMR   |
| `npm run build`| Generates an optimized production bundle      |

## Customization Guide
- **Branding**: Replace assets in `src/img/` (logo, illustrations) and update component references as needed.
- **Navigation & Pages**: Edit `src/components/Navigation.tsx` for menu structure and `src/components/pages/` for section content. Each page is a self-contained React component.
- **Styling**: Global design tokens live in `src/styles/globals.css`; utility classes are applied directly in JSX. Adjust gradients, spacing, or typography tokens there.
- **Animations**: Page transitions leverage `motion/react` within `App.tsx`. Tweak durations/easings inside the `<AnimatePresence>` block.
- **Localization**: Text content is currently hard-coded in French. To introduce i18n, wrap strings in a translation layer such as `react-i18next`.

## Attribution
- See `src/Attributions.md` for third-party media or design credits.
- Icons provided by [Lucide](https://lucide.dev/).

## License
No explicit license has been provided. Please add one before distributing or reusing this code.
  
