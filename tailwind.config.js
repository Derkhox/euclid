/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "euclid-blue": "#004aad",
        "euclid-neon": "#5de0e6",
        "euclid-carbon": "#0a0f1a",
        "enterprise-gray": "#1a2733",
        "armonia-white": "#ffffff",
        "armonia-blue": "#5682cb",
        "armonia-highlight": "#81bcd2",
        "armonia-bruma": "#b0c9e0",
        "background": "#111415",
        "on-background": "#e1e3e4",
        "surface": "#111415",
        "on-surface": "#e1e3e4",
        "surface-variant": "#323536",
        "on-surface-variant": "#c6c6cc",
        "border-subtle": "#e2e8f0",
        "primary-container": "#0a0f1a",
        "on-primary-container": "#777b8a",
        "on-primary": "#2b303c",
      },
      fontFamily: {
        "headline-xl": ["Hanken Grotesk", "sans-serif"],
        "headline-md": ["Hanken Grotesk", "sans-serif"],
        "display-lg": ["Hanken Grotesk", "sans-serif"],
        "display-lg-mobile": ["Hanken Grotesk", "sans-serif"],
        "body-lg": ["Inter", "sans-serif"],
        "body-md": ["Inter", "sans-serif"],
        "button-text": ["Inter", "sans-serif"],
        "label-caps": ["JetBrains Mono", "monospace"]
      },
      fontSize: {
        "headline-xl": ["48px", { lineHeight: "1.2", fontWeight: "600" }],
        "button-text": ["14px", { lineHeight: "1", letterSpacing: "0.02em", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        "headline-md": ["32px", { lineHeight: "1.3", fontWeight: "600" }],
        "display-lg-mobile": ["40px", { lineHeight: "1.2", fontWeight: "700" }],
        "display-lg": ["64px", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" }],
        "body-md": ["16px", { lineHeight: "1.5", fontWeight: "400" }],
        "label-caps": ["12px", { lineHeight: "1", letterSpacing: "0.1em", fontWeight: "600" }]
      },
      spacing: {
        "section-padding": "120px",
        "container-max": "1280px",
        "gutter": "24px"
      }
    }
  }
}
