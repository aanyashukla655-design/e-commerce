# MyStore — React + Vite + Tailwind E-Commerce (Demo)

**What this is:** a demo e-commerce frontend + admin panel built with React (JavaScript), Vite, Tailwind CSS.  
No backend — products & cart are stored in `localStorage`. Admin uses a demo password (see below). Use for learning or quick demos.

---

## Quick terminal commands (copy/paste)

```bash
# 1) Create project (run inside an empty folder)
npm create vite@latest . -- --template react

# 2) Install deps
npm install

# 3) Tailwind setup
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# 4) Install router
npm install react-router-dom

# 5) (Optional) Axios
# npm install axios

# 6) Start dev server
npm run dev

# 7) Build for production
npm run build

# 8) Preview built site locally
npm run preview
