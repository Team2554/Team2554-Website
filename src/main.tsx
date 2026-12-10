import { StrictMode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"

import "./index.css"
import { App } from "./App.tsx"

window.addEventListener("vite:preloadError", () => window.location.reload())

const root = document.getElementById("root")
if (!root) throw new Error("index.html: no #root element to render into")
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Prerendered pages (see scripts/prerender.mjs) arrive with markup
// already in #root — attach to it rather than throwing it away. The
// bare index.html the dev server serves still client-renders.
if (root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
