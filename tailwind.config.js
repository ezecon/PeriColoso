/** @type {import('tailwindcss').Config} */
const withMT = require("@material-tailwind/react/utils/withMT");

module.exports = withMT({
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",  // Ensure your project files are in the 'src' folder
  ],
  theme: {
    extend: {},
  },
  plugins: [],
});
