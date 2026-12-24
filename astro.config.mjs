// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import tailwindcss from "@tailwindcss/vite";

import react from "@astrojs/react";
import { matchinaDark, matchinaLight } from "./src/styles/code-themes.mjs";

// https://astro.build/config
export default defineConfig({
  integrations: [
    starlight({
      title: "Matchina Router (POC)",
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/withastro/starlight",
        },
      ],
      sidebar: [
        {
          label: "Guides",
          items: [
            // Each item here is one entry in the navigation menu.
            { label: "Usage", slug: "guides/usage" },
          ],
        },
        {
          label: "Examples",
          autogenerate: { directory: "examples" },
        },
      ],
      components: { Hero: "./src/components/Hero.astro" },
      expressiveCode: {
        themes: [matchinaDark, matchinaLight],
        styleOverrides: {
          borderColor: "var(--sl-color-gray-5)",
          frames: {
            // Flat frame in the tinted neutrals, accent on the active tab.
            frameBoxShadowCssValue: "none",
            editorTabBarBackground: "var(--sl-color-gray-6)",
            editorTabBarBorderBottomColor: "var(--sl-color-gray-5)",
            editorActiveTabBackground: "var(--sl-color-gray-7)",
            editorActiveTabForeground: "var(--sl-color-white)",
            editorActiveTabIndicatorTopColor: "var(--sl-color-accent)",
            editorActiveTabIndicatorBottomColor: "transparent",
          },
        },
      },
      customCss: ["./src/styles/global.css"],
    }),
    react(),
  ],
  vite: {
    // @ts-expect-error: this works great
    plugins: [tailwindcss()],
  },
});
