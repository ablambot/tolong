/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./screens/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: "#05070a", // Near black Tactical Deep
        surface: "#0f121a",    // Command Slate
        surfaceLight: "#1c222d", // Interface Border
        accent: "#ffaa00",      // Cyber Amber
        secondary: "#00f2ff",   // HUD Cyan
        accentMuted: "rgba(255, 170, 0, 0.08)",
        danger: "#ff2a2a",      // Warning Red
        textPrimary: "#f0f0f5",
        textSecondary: "#6a7282", // Dimmed Interface Text
      },
      borderRadius: {
        'hud': '2px', // Sharp tactical corners
        'command': '12px', // Softened interface corners
      },
    },
  },
  plugins: [],
};