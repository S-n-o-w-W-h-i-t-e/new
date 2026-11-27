# Shop template — how to reuse

## New client in ~10 minutes
1. Copy the whole folder.
2. Edit **only `config.js`**: name, phone/WhatsApp (with country code, e.g. `919074807045`), colours, slides, about text, map embed URL, social links, categories, products.
3. Replace images under `images/` and `catalog/`.
4. Change `storageKey` so carts from different client sites never mix.
5. Run the checklist below.

Files: `index.html` / `product.html` (empty shells), `app.js` (logic, never client-specific), `template.css` (styling via CSS variables), `config.js` (all client data).

## Test checklist (do before copying the master)
**Mobile menu** (narrow window < 1000px)
- [ ] Hamburger opens menu; clicking outside closes it
- [ ] Clicking a link closes it and scrolls to the section
- [ ] Desktop width shows normal nav, no hamburger

**Home**
- [ ] Slideshow autoplays, prev/next wrap around at both ends
- [ ] About blocks, featured strip, map and footer icons render
- [ ] "Order Now" goes to product.html
- [ ] Popup (set `popup.enabled: true`): shows once per session, closes via ✖ and outside click

**Products**
- [ ] Each category opens/closes; default size is pre-selected
- [ ] Search filters and auto-opens matching categories; "No results found" appears for junk; ✖ clears and restores everything
- [ ] +/− and typing a quantity (0, blank, negative -> becomes 1)
- [ ] Same product + same size merges in cart; different size is a separate line

**Cart & checkout**
- [ ] +, −, 🗑 work; removing the last item shows the empty message
- [ ] Reload the page: cart persists; badge count correct
- [ ] Delivery message flips at `freeDeliveryMin`
- [ ] Empty cart, missing name, bad phone, address without 6-digit PIN each show an error
- [ ] Valid order opens WhatsApp with the right number, items and total
- [ ] Popup blocked: browser navigates to WhatsApp instead

**Per new client:** every product image loads (no 404s in dev tools), prices/weights match the client's list.
