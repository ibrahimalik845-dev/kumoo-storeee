# KUMO Storefront (demo)
Next.js 14 (App Router) + React 18 + Tailwind CSS 3. Three hoodies, working size selection, cart with quantities and subtotal (saved in the browser), demo checkout (no payments).

## Run locally
```
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```
## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. On vercel.com choose Add New > Project, import the repo. Framework is detected as Next.js; no environment variables needed.
3. Click Deploy. (Or run `npx vercel` from this folder.)

## Edit content
- Products, prices, sizes, contact links: `lib/products.js`
- Product photos: `public/products/`; logo and hero: `public/brand/`
- **Size chart:** the official chart was not supplied, so no measurements are shown. Add rows to `SIZE_CHART` in `lib/products.js`, e.g. `{size:'M',chest:'..',length:'..'}`; the Size Guide page builds the table automatically.
