import typography from "@tailwindcss/typography";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}"],
  theme: {
    extend: {
      typography: {
        DEFAULT: {
          css: {
            "--tw-prose-body": "var(--ink)",
            "--tw-prose-headings": "var(--ink)",
            "--tw-prose-links": "var(--link)",
            "--tw-prose-bold": "var(--ink)",
            "--tw-prose-code": "var(--ink)",
            "--tw-prose-captions": "var(--mute)",
            "--tw-prose-quotes": "var(--mute)",
            "--tw-prose-quote-borders": "var(--mid)",
            "--tw-prose-pre-code": "var(--ink)",
            "--tw-prose-pre-bg": "var(--panel)",
          },
        },
      },
    },
  },
  plugins: [typography],
};
