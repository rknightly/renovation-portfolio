import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
  site: "https://lambourgrenovations.com",
  compressHTML: true,
  fonts: [
    {
      name: "Hanken Grotesk",
      cssVariable: "--font-sans",
      provider: fontProviders.fontsource(),
      weights: [400, 600],
      styles: ["normal"],
    },
  ],
});
