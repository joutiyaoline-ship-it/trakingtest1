# ProTracking Demo Project

A clean, beginner-friendly mini ecommerce website built to practice and learn professional tracking setup using Google Tag Manager (GTM).

## Architecture & Tracking Rules Followed

1. **GTM ONLY**: No hardcoded Meta Pixel or Google Analytics scripts exist in the HTML files. Only the official Google Tag Manager container snippet is installed.
2. **Centralised Tracking Logic**: All tracking logic is handled via a global `window.dataLayer`.
3. **DataLayer Abstraction**: A single file (`tracking.js`) is responsible for pushing structured objects into the `dataLayer`. The individual HTML pages simply call these functions.

## Where GTM is Placed

In every HTML file (e.g., `index.html`, `product.html`, etc.), the GTM code is split into two parts per Google's guidelines:
1. `<head>` snippet: Located as high as possible inside the `<head>` tag.
2. `<body>` noscript snippet: Located immediately after the opening `<body>` tag.

The Container ID used is: **`GTM-TTKBQCVD`**

## How the DataLayer Works

Instead of sending data directly to Google Analytics or Facebook, the website pushes "Events" into a JavaScript array called `dataLayer`. 

For example, when a user clicks "Add to Cart" on `product.html`, the following happens:
1. The button click listener triggers `trackAddToCart(productData)`.
2. The `trackAddToCart` function in `tracking.js` pushes an object into `window.dataLayer` containing `event: 'add_to_cart'` and relevant product data (price, id, name).
3. Inside your GTM account, you can create a "Trigger" that listens for the Custom Event `add_to_cart`.
4. GTM then fires the appropriate Facebook/Meta Pixel or GA4 tags.

## DataLayer Events Implemented

* **Page View** (`event: "page_view"`) - Fires on page load (e.g. `index.html`, `contact.html`).
* **View Item** (`event: "view_item"`) - Fires when `product.html` loads.
* **Add to Cart** (`event: "add_to_cart"`) - Fires when clicking the Add to Cart button on `product.html`.
* **Begin Checkout** (`event: "begin_checkout"`) - Fires when `checkout.html` loads.
* **Purchase** (`event: "purchase"`) - Fires when `thankyou.html` loads.
* **Generate Lead** (`event: "generate_lead"`) - Fires when clicking Send Message on `contact.html`.

## How to Run & Test

1. Open the project folder.
2. Double-click `index.html` to open it in your browser (no server needed, it's vanilla HTML/JS/CSS).
3. Open your browser's Developer Tools (F12) -> Console.
4. Navigate through the site. You will see `[DataLayer Event]` logged in the console, confirming that events are being successfully pushed into the `window.dataLayer`.
5. You can also type `dataLayer` into the Console and press Enter to inspect the array of pushed events.

**To deploy:** This is purely static HTML/CSS/JS. You can drag and drop this folder into Netlify, Vercel, or GitHub Pages.
