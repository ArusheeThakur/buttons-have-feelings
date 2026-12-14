import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

// Served from https://arusheethakur.github.io/buttons-have-feelings/ on GitHub Pages.
// The dev server and `vite preview` use the same base, so paths behave identically everywhere.
export default defineConfig({
  base: "/buttons-have-feelings/",
  plugins: [react()],
})
