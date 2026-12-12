# SRIUMA MOTORS website

A responsive React and Vite website for SRIUMA MOTORS. Service and gallery artwork is drawn as inline SVG illustrations, so the site does not depend on workshop photos or paid image services.

## Update the shop details

Edit `src/data/shopDetails.js`:

```js
export const shopDetails = {
  shopName: 'SRIUMA MOTORS',
  ownerName: 'ENTER OWNER NAME',
  mobile: 'ENTER MOBILE NUMBER',
  address: 'ENTER COMPLETE SHOP ADDRESS',
  workingHours: 'ENTER WORKING HOURS',
}
```

Replace the example text with the real details before publishing. Use an international-format number for `mobile` (for example, `+911234567890`) so the call and WhatsApp links work correctly. Keep the value blank until a real number or address is available; contact links are disabled or withheld when their required detail is blank.

## Run locally

Install dependencies and start the development server:

```sh
npm install
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173`). Create a production build with `npm run build`, or preview that build with `npm run preview`.

## Deploy for free

The site is a static Vite app and can be deployed to either provider:

- **Netlify:** Import the project folder, use `npm run build` as the build command, and `dist` as the publish directory.
- **Cloudflare Pages:** Connect the project folder, choose the React (Vite) preset, use `npm run build` as the build command, and `dist` as the build output directory.

No server-side functions, paid APIs, or route rewrites are required.
