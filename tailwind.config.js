/** @type {import('tailwindcss').Config} */
export default {
  // YE LINE SABSE IMPORTANT HAI
  darkMode: 'class', 
  
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Aap apne custom colors yahan define kar sakte hain
        brand: "#4f46e5", 
      }
    },
  },
  plugins: [],
}