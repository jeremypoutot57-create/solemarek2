import type { Config } from "tailwindcss";
import tokens from "./tokens.json";

// tokens.json is the single source of truth (Pass 2). Override nothing here.
const t = tokens as Record<string, any>;

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.ts"],
  theme: {
    extend: {
      colors: {
        ink: t.color.ink,
        paper: t.color.paper,
        accent: { 300: t.color.accent["300"], 400: t.color.accent["400"] },
        success: t.color.semantic.success,
        danger: t.color.semantic.danger,
        link: t.color.semantic.link,
        focus: t.color.semantic.focus,
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      fontSize: {
        display: [t.typescale.display.size, { lineHeight: "1.08", letterSpacing: "-0.015em", fontWeight: "800" }],
        h1: [t.typescale.h1.size, { lineHeight: "1.12", letterSpacing: "-0.012em", fontWeight: "800" }],
        h2: [t.typescale.h2.size, { lineHeight: "1.2", letterSpacing: "-0.008em", fontWeight: "700" }],
        h3: [t.typescale.h3.size, { lineHeight: "1.3", fontWeight: "700" }],
        lead: [t.typescale.lead.size, { lineHeight: "1.5", fontWeight: "500" }],
        body: [t.typescale.body.size, { lineHeight: "1.65" }],
        small: [t.typescale.small.size, { lineHeight: "1.6" }],
        caption: [t.typescale.caption.size, { lineHeight: "1.5", fontWeight: "500" }],
        overline: [t.typescale.overline.size, { lineHeight: "1.4", letterSpacing: "0.08em", fontWeight: "600" }],
      },
      spacing: t.space.ramp,
      borderRadius: { chip: t.radius.chip, card: t.radius.card, control: t.radius.control },
      maxWidth: { container: t.layout.container, measure: t.layout.measure },
    },
  },
  plugins: [],
} satisfies Config;
