/** Mirrors window.tailwindConfig in js/config.js. Keep the two in sync. */
module.exports = {
  content: [
    "./*.html",
    "./js/**/*.js",
    "./src/pages/*.jsx",
    "./typewriter/**/*.html",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Instrument Serif"', "serif"],
        body: ["Barlow", "sans-serif"],
      },
      borderRadius: { DEFAULT: "9999px" },
    },
  },
};
