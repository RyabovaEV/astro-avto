// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://kpap.ru",
  integrations: [sitemap()],
  redirects: {
    "/schedule": "/schedule/suburban",
    "/driving-school": "/driving-school/info",
    "/about": "/about/contacts",
  },

  vite: {
    plugins: [tailwindcss()],
  },

});