// Theme colors read CSS variables (see app/globals.css) so light/dark can switch at runtime
const v = name => `rgb(var(--${name}) / <alpha-value>)`

module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        page: v("page"),
        surface: v("surface"),
        "surface-2": v("surface-2"),
        card: v("card"),
        stone: Object.fromEntries([50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map(n => [n, v(`stone-${n}`)]))
      },
      fontFamily: {
        serif: ["Fraunces", "serif"],
        sans: ["Raleway", "sans-serif"]
      }
    }
  },
  plugins: []
}
