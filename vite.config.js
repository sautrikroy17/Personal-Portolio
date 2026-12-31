import { existsSync, readFileSync, statSync } from "node:fs";
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
const stats = JSON.parse(readFileSync(new URL("./public/stats.json", import.meta.url), "utf8"));
const { "RayTrace-Inc/RayTrace": core, "RayTrace-Inc/raytrace-evals": evals, ...openSource } = stats.repos;
const cncf = Object.values(openSource).reduce((sum, count) => sum + count, 0);

const previews = new URL("./public/previews/", import.meta.url);
const clips = ["loop.webm", "quizzify.webm", "sentinel.webm", "legacy-lens.webm"].filter(file => {
  const path = new URL(file, previews);
  return existsSync(path) && statSync(path).isFile() && statSync(path).size > 0;
});

export default defineConfig({
  define: {
    "import.meta.env.VITE_PREVIEW_FILES": JSON.stringify(clips.join(",")),
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'react-runtime', test: /node_modules\/(react|react-dom|scheduler)\//, priority: 20 },
            { name: 'motion-runtime', test: /node_modules\/(framer-motion|motion-dom|motion-utils)\//, priority: 10 },
            { name: 'icons', test: /node_modules\/lucide-react\// },
          ],
        },
      },
    },
  },
  plugins: [
    tailwindcss(),
    react(),
    {
      name: "portfolio-stats-meta",
      transformIndexHtml(html) {
        return html.replaceAll("__RAYTRACE_MERGED__", String(core + evals))
          .replaceAll("__OPEN_SOURCE_MERGED__", String(cncf));
      },
    },
  ],
})
