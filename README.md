<div align="center">
  <h1>✨ Sautrik Roy — Personal Portfolio</h1>
  <p><strong>An ultra-premium, highly interactive full-stack developer portfolio.</strong></p>
  
  [![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)
  [![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
</div>

<br/>

![Portfolio Screenshot](public/portfolio_screenshot.png)

<br/>

Built with modern web technologies, it features immersive parallax animations, deep custom aesthetics, and incredibly crisp performance.

## 🚀 Live Demo
Visit the live site here: [https://sautrikroy.me](https://sautrikroy.me/)

## ✨ Key Features
- **Fluid UI/UX:** Heavily integrates `framer-motion` for complex staggered scale-ins, native-scroll parallax effects (using `useScroll` & `useTransform`), and immersive page entry animations.
- **Modern Apple-Like Aesthetics:** A deep Navy Blue and Cyan neon style profile crafted entirely with custom CSS gradients and Tailwind CSS v4. Features extensive deep glass-card backdrops and glowing accents.
- **Projects Showcase:** Highlights algorithmic architectures like C++ robust systems (Quizzify AI), high-speed terminal tools (Credit Card Validator), and Hackathon MVP systems (Legacy Lens).
- **Fully Responsive Structure:** Mobile-first fluid CSS Grid layouts ensuring beautiful scaling down to mobile devices. 

## 🛠️ Tech Stack
- **Framework:** React + Vite
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React & Custom inline SVGs

## 💻 Local Setup
To run this project locally, follow these steps:

1. Clone the repository:
   ```bash
   git clone https://github.com/sautrikroy17/Portolio.git
   ```
2. Navigate into the directory:
   ```bash
   cd Portolio
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open your browser to `http://localhost:5173/` to see the site!

---
> Engineered with ❤️ by Sautrik Roy.

### Optional project hover clips

Drop muted, 5–8 second WebM recordings in `public/previews/` as `loop.webm`,
`sentinel.webm`, `legacy-lens.webm`, and optionally `quizzify.webm`. Rebuild the site
to pick up the available files. Missing clips use the existing still previews and
make no video requests.

`public/stats.json` is the published snapshot. The site fetches it at startup and uses baked-in totals if it is unavailable. `GH_TOKEN` can be used with
`node scripts/update-stats.mjs` to refresh it. The daily Pages workflow
retains the committed snapshot if GitHub returns a rate limit or incomplete results.
The six public repositories refresh with the workflow token. RayTrace evals is private.
To refresh its aggregate count in CI, configure the optional `PORTFOLIO_STATS_TOKEN`
repository secret with read-only access to that repository. Without it, CI carries
forward the last verified private count. A local authenticated run can verify all
seven repositories.
