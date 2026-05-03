/** @type {import('tailwindcss').Config} */
const extension = {
  "colors": {
    "sqyid-bg": "#07090f",
    "sqyid-cta": "#4f8ef7",
    "sqyid-accent": "#4f8ef7",
    "sqyid-border": "#1e2a42",
    "sqyid-primary": "#e8edf5",
    "sqyid-surface": "#0f1420",
    "sqyid-cta-text": "#0a0a0a",
    "sqyid-secondary": "#6b7a99",
    "sqyid-surface-alt": "#171c28",
    "sqyid-accent-light": "#4f8ef71f"
  },
  "fontFamily": {
    "body": "var(--font-body)",
    "display": "var(--font-display)"
  }
};

module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      ...extension,
      backgroundImage: {
        "gradient-mesh": "var(--gradient-mesh)"
      }
    }
  },
  plugins: []
};
