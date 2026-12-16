// Only needed if you add new Tailwind classes to index.html.
// From this folder run:
//   npx tailwindcss@3.4.17 -c tailwind.config.js -i input.css -o out.css --minify
// then paste out.css over the contents of the <style> tag in index.html.
module.exports = {
  content: [require("path").join(__dirname, "../index.html")],
  theme: {
    extend: {
      colors: {
        ground: '#f0f0f0', // matches the backdrop of the portrait
        navy: { DEFAULT: '#0b1f3a', deep: '#071629' },
        teal: { deep: '#07343d', DEFAULT: '#0b5563', tint: '#e8f1f2' },
        gold: { DEFAULT: '#d9a441', soft: '#f0d59a', deep: '#80580c' }
      },
      fontFamily: {
        display: ['Gloock', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif']
      }
    }
  }
};
