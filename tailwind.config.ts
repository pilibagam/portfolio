import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Semantic color tokens (mapped to CSS vars)
        background: "rgb(var(--color-background) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        "surface-2": "rgb(var(--color-surface-2) / <alpha-value>)",
        foreground: "rgb(var(--color-foreground) / <alpha-value>)",
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        border: "rgb(var(--color-border) / <alpha-value>)",
        // Accent palette — pink & orange (uses CSS vars for dark mode)
        accent: {
          DEFAULT: "rgb(var(--color-pink) / <alpha-value>)",
          secondary: "rgb(var(--color-orange) / <alpha-value>)",
          tertiary: "rgb(var(--color-peach) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", ...fontFamily.sans],
        mono: ["var(--font-geist-mono)", ...fontFamily.mono],
        // Fraunces (interim) → Georgia. Prepend "var(--font-tiempos)" once you add the local font.
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        // Instrument Serif — lighter; kept for prose / MDX body serif contexts
        serif: ["var(--font-instrument-serif)", "Georgia", "serif"],
      },
      letterSpacing: {
        "display-tight": "-0.015em",
      },
      typography: ({ theme }: { theme: (path: string) => string }) => ({
        DEFAULT: {
          css: {
            "--tw-prose-body": theme("colors.foreground / 0.85"),
            "--tw-prose-headings": theme("colors.foreground"),
            "--tw-prose-links": "rgb(var(--color-pink))",
            "--tw-prose-code": theme("colors.foreground"),
            "--tw-prose-pre-bg": theme("colors.surface"),
            "--tw-prose-borders": theme("colors.border"),
            maxWidth: "none",
            a: {
              textDecoration: "none",
              borderBottom: "1px solid rgb(var(--color-pink))",
              transition: "opacity 150ms",
              "&:hover": { opacity: 0.7 },
            },
            "h1,h2,h3,h4": {
              letterSpacing: "-0.02em",
            },
            pre: {
              borderRadius: "0.75rem",
              border: `1px solid ${theme("colors.border")}`,
            },
            code: {
              fontFamily: "var(--font-geist-mono)",
              fontSize: "0.875em",
              borderRadius: "0.25rem",
              padding: "0.125rem 0.375rem",
              background: theme("colors.surface"),
              fontWeight: "400",
            },
            "code::before": { content: '""' },
            "code::after": { content: '""' },
          },
        },
        invert: {
          css: {
            "--tw-prose-body": "rgb(var(--color-foreground) / 0.85)",
            "--tw-prose-headings": "rgb(var(--color-foreground))",
            "--tw-prose-links": "rgb(var(--color-pink))",
            "--tw-prose-code": "rgb(var(--color-foreground))",
            "--tw-prose-pre-bg": "rgb(var(--color-surface))",
          },
        },
      }),
      animation: {
        "fade-in": "fadeIn 0.4s ease forwards",
        "slide-up": "slideUp 0.5s ease forwards",
        "float-1": "float-6px 10s ease-in-out infinite",
        "float-2": "float-8px 12s ease-in-out infinite",
        "float-3": "float-4px 8s ease-in-out infinite",
        "float-4": "float-7px 14s ease-in-out infinite",
        "float-5": "float-5px 11s ease-in-out infinite",
        "float-gentle": "float-gentle 10s ease-in-out infinite alternate",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "float-4px": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(4px)" },
        },
        "float-5px": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(5px)" },
        },
        "float-6px": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(6px)" },
        },
        "float-7px": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(7px)" },
        },
        "float-8px": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(8px)" },
        },
        /* Gentle floating — 8–12s, calm premium feel */
        "float-gentle": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
