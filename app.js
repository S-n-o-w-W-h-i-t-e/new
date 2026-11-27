/* =====================================================================
   TEMPLATE LOGIC — do not put client-specific data here (see config.js)
   ===================================================================== */
(function () {
  "use strict";

  var S = window.SITE, PRODUCTS = window.PRODUCTS, CATEGORIES = window.CATEGORIES;
  var PAGE = document.body.getAttribute("data-page");
  var HOME = PAGE === "home" ? "" : "index.html";

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function slug(t) { return String(t).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function rupee(n) { return "₹" + n; }

  PRODUCTS.forEach(function (p) { p.id = slug(p.name); });

  /* ---------- theme & head ---------- */
  function applyTheme() {
    var c = S.colors, r = document.documentElement.style;
    r.setProperty("--primary", c.primary);
    r.setProperty("--header-bg", c.headerBg);
    r.setProperty("--accent", c.accent);
    r.setProperty("--accent-hover", c.accentHover);
    r.setProperty("--slideshow-bg", c.slideshowBg);
    document.title = S.name + (PAGE === "products" ? " – Products" : "");

    function meta(name, content) {
      var m = document.createElement("meta");
      m.name = name; m.content = content;
      document.head.appendChild(m);
    }
    meta("description", S.description);
    meta("theme-color", c.themeColor);
    var icon = document.createElement("link");
    icon.rel = "icon"; icon.href = S.favicon;
    document.head.appendChild(icon);
  }

  /* ---------- header ---------- */
  function renderHeader() {
    var links = [
      ["Home", HOME || "#top"],
      ["About Us", HOME + "#about"],
      ["Products", "product.html"],
      ["Find Us", HOME + "#map"]
    ];
    var items = links.map(function (l) {
      return '<a class="menu-item" href="' + l[1] + '">' + l[0] + "</a>";
    }).join("");
    $("#site-header").innerHTML =
      '<div class="top-panel" id="top">' +
        '<a class="brand" href="index.html"><img src="' + esc(S.logo) + '" id="main-logo" alt="' + esc(S.name) + ' logo"><h1>' + esc(S.name) + "</h1></a>" +
        '<nav class="nav" id="nav">' + items +
          '<a class="menu-item" href="tel:' + esc(S.phoneTel) + '">' + esc(S.phoneDisplay) + "</a></nav>" +
        '<button class="menu-btn" id="menu-btn" aria-label="Open menu" aria-expanded="false" type="button"><span></span><span></span><span></span></button>' +
      "</div>";

    var btn = $("#menu-btn"), nav = $("#nav");
    function setOpen(open) {
      nav.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
    }
    btn.addEventListener("click", function (e) { e.stopPropagation(); setOpen(!nav.classList.contains("open")); });
    document.addEventListener("click", function (e) {
      if (!nav.contains(e.target) && !btn.contains(e.target)) setOpen(false);
    });
    nav.addEventListener("click", function (e) { if (e.target.classList.contains("menu-item")) setOpen(false); });
  }

  /* ---------- home: hero slideshow ---------- */
  function renderHero() {
    var el = $("#hero");
    if (!el || !S.slides.length) return;
    el.className = "slideshow";
    el.innerHTML =
      '<div class="slides">' + S.slides.map(function (s, i) {
        return '<div class="slide"><img src="' + esc(s.img) + '" alt="' + esc(s.alt || "") + '"' + (i ? ' loading="lazy"' : "") + "></div>";
      }).join("") + "</div>" +
      '<button class="prev" type="button" aria-label="Previous slide">&#10094;</button>' +
      '<button class="next" type="button" aria-label="Next slide">&#10095;</button>';

    var track = $(".slides", el), n = S.slides.length, idx = 0, timer;
    function show(i) {
      idx = (i + n) % n;
      track.style.transform = "translateX(" + (-idx * 100) + "%)";
    }
    function restart() { clearInterval(timer); timer = setInterval(function () { show(idx + 1); }, 4000); }
    $(".prev", el).addEventListener("click", function () { show(idx - 1); restart(); });
    $(".next", el).addEventListener("click", function () { show(idx + 1); restart(); });
    restart();
  }

  function renderAbout() {
    var el = $("#about");
    if (!el) return;
    el.innerHTML = S.about.map(function (b) {
      return '<article class="about-block"><div class="about-text"><h3>' + esc(b.title) + "</h3><p>" + esc(b.text) +
        '</p></div><img src="' + esc(b.image) + '" alt="' + esc(b.alt || "") + '" loading="lazy"></article>';
    }).join("");
  }

  function renderFeatured() {
    var el = $("#featured");
    if (!el) return;
    var list = PRODUCTS.filter(function (p) { return p.featured; });
    if (!list.length) { el.remove(); return; }
    el.innerHTML = '<div class="featured-grid">' + list.map(function (p) {
      return '<a href="product.html"><img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy"></a>';
    }).join("") + '</div><div class="center"><a class="btn" href="product.html">Order Now &nbsp;&gt;</a></div>';
  }

  function renderMap() {
    var el = $("#map");
    if (!el) return;
    el.innerHTML = "<p>" + esc(S.outletsText) + '</p><iframe src="' + esc(S.mapEmbed) +
      '" title="Map of ' + esc(S.name) + ' outlets" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>';
  }

  /* ---------- footer & misc ---------- */
  function renderFooter() {
    var soc = S.social, ic = soc.icons, links = [];
    if (soc.instagram) links.push([soc.instagram, ic.instagram, "Instagram"]);
    if (soc.facebook) links.push([soc.facebook, ic.facebook, "Facebook"]);
    if (soc.whatsapp) links.push(["https://wa.me/" + S.whatsappNumber, ic.whatsapp, "WhatsApp"]);
    $("#site-footer").innerHTML =
      '<div class="socials">' + links.map(function (l) {
        return '<a href="' + esc(l[0]) + '" target="_blank" rel="noopener"><img src="' + esc(l[1]) + '" class="footer-icon" alt="' + l[2] + '" loading="lazy"></a>';
      }).join("") + "</div>" +
      "<p>" + S.footerLines.map(esc).join("<br>") + "</p>";
  }

  function initBackToTop() {
    var b = $("#backToTop");
    function upd() { b.style.display = window.scrollY > 300 ? "block" : "none"; }
    window.addEventListener("scroll", upd, { passive: true });
    upd();
  }

  function initPopup() {
    var root = $("#popup-root");
    if (!root || !S.popup || !S.popup.enabled) return;
    try { if (sessionStorage.getItem("popupShown")) return; sessionStorage.setItem("popupShown", "1"); } catch (e) {}
    root.innerHTML = '<div id="popup-overlay" class="show"><div id="popup-box"><img src="' + esc(S.popup.image) +
      '" alt="Offer"><button id="close-popup" type="button" aria-label="Close">✖</button></div></div>';
    var overlay = $("#popup-overlay");
    function close() { root.innerHTML = ""; }
    $("#close-popup").addEventListener("click", close);
    overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
  }

  /* ---------- products page ---------- */
  function variantOptions(p) {
    var def = typeof p.def === "number" ? p.def : (p.variants.length > 1 ? 1 : 0);
    return p.variants.map(function (v, i) {
      return '<option value="' + i + '"' + (i === def ? " selected" : "") + ">" + esc(v.label) + " – " + rupee(v.price) + "</option>";
    }).join("");
  }

  function renderCatalog() {
    var root = $("#catalog");
    if (!root) return;
    root.innerHTML = CATEGORIES.map(function (c) {
      var items = PRODUCTS.filter(function (p) { return p.category === c.id; });
      if (!items.length) return "";
      return '<details class="category" data-cat="' + esc(c.id) + '"><summary>' + esc(c.label) + '</summary><div class="category-items">' +
        items.map(function (p) {
          return '<div class="product" data-id="' + p.id + '" data-name="' + esc(p.name.toLowerCase()) + '">' +
            '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy">' +
            "<strong>" + esc(p.name) + "</strong>" +
            '<select class="variant-select" aria-label="Size for ' + esc(p.name) + '">' + variantOptions(p) + "</select>" +
            '<div class="qty"><button type="button" class="qty-minus" aria-label="Decrease">−</button>' +
            '<input type="number" class="qty-input" value="1" min="1" aria-label="Quantity">' +
            '<button type="button" class="qty-plus" aria-label="Increase">+</button></div>' +
            '<button type="button" class="add-btn">Add to Cart</button></div>';
        }).join("") + "</div></details>";
    }).join("") + '<p id="no-results" hidden>No results found</p>';

    root.addEventListener("click", function (e) {
      var card = e.target.closest(".product");
      if (!card) return;
      var input = $(".qty-input", card);
      var q = parseInt(input.value, 10) || 1;
      if (e.target.classList.contains("qty-plus")) input.value = q + 1;
      else if (e.target.classList.contains("qty-minus")) input.value = Math.max(1, q - 1);
      else if (e.target.classList.contains("add-btn")) {
        var p = PRODUCTS.filter(function (x) { return x.id === card.getAttribute("data-id"); })[0];
        var v = p.variants[parseInt($(".variant-select", card).value, 10)];
        addToCart(p, v, Math.max(1, q));
        var btn = e.target, old = btn.textContent;
        btn.textContent = "✔ Added!"; btn.disabled = true;
        setTimeout(function () { btn.textContent = old; btn.disabled = false; }, 1500);
      }
    });
  }

  function initSearch() {
    var bar = $("#search-bar"), clear = $("#clear-search");
    if (!bar) return;
    function run() {
      var q = bar.value.trim().toLowerCase(), any = false;
      $$(".category").forEach(function (cat) {
        var shown = 0;
        $$(".product", cat).forEach(function (card) {
          var match = !q || card.getAttribute("data-name").indexOf(q) !== -1;
          card.hidden = !match;
          if (match) shown++;
        });
        cat.hidden = shown === 0;
        if (shown) any = true;
        if (q) cat.open = shown > 0; else cat.open = false;
      });
      $("#no-results").hidden = any;
      clear.style.display = q ? "block" : "none";
    }
    bar.addEventListener("input", run);
    clear.addEventListener("click", function () { bar.value = ""; run(); bar.focus(); });
    run();
  }

  /* ---------- cart ---------- */
  var cart = [];
  function loadCart() {
    try { cart = JSON.parse(localStorage.getItem(S.storageKey)) || []; } catch (e) { cart = []; }
    // drop items with invalid shape
    cart = cart.filter(function (i) { return i && i.key && i.price >= 0 && i.quantity > 0; });
  }
  function saveCart() { try { localStorage.setItem(S.storageKey, JSON.stringify(cart)); } catch (e) {} }

  function addToCart(p, v, qty) {
    var key = p.id + "|" + v.label;
    var found = cart.filter(function (i) { return i.key === key; })[0];
    if (found) found.quantity += qty;
    else cart.push({ key: key, name: p.name + " (" + v.label + ")", price: v.price, quantity: qty });
    saveCart(); renderCart();
  }

  function cartTotal() { return cart.reduce(function (s, i) { return s + i.price * i.quantity; }, 0); }

  function renderCart() {
    var list = $("#cart-list");
    if (!list) return;
    list.innerHTML = cart.length ? cart.map(function (i) {
      return '<li class="cart-item" data-key="' + esc(i.key) + '"><span>' + esc(i.name) + " x " + i.quantity + " – " + rupee(i.price * i.quantity) + "</span>" +
        '<div class="cart-buttons"><button type="button" data-act="dec" aria-label="Decrease">-</button>' +
        '<button type="button" data-act="inc" aria-label="Increase">+</button>' +
        '<button type="button" data-act="del" aria-label="Remove">🗑</button></div></li>';
    }).join("") : '<li class="empty">🛒 Cart is empty! Add some products.</li>';

    var total = cartTotal();
    $("#cart-total").textContent = "Total: " + rupee(total);
    var msg = $("#delivery-msg");
    if (S.freeDeliveryMin > 0) {
      msg.textContent = total >= S.freeDeliveryMin
        ? "✅ You're eligible for free delivery!"
        : "🛍️ Free delivery on orders above " + rupee(S.freeDeliveryMin) + "!";
    }
    var badge = $("#cart-badge");
    badge.textContent = cart.length;
    badge.hidden = cart.length === 0;
  }

  function initCart() {
    var list = $("#cart-list");
    if (!list) return;
    loadCart(); renderCart();
    list.addEventListener("click", function (e) {
      var act = e.target.getAttribute("data-act"), li = e.target.closest(".cart-item");
      if (!act || !li) return;
      var key = li.getAttribute("data-key");
      var item = cart.filter(function (i) { return i.key === key; })[0];
      if (!item) return;
      if (act === "inc") item.quantity++;
      else if (act === "dec") item.quantity--;
      else item.quantity = 0;
      cart = cart.filter(function (i) { return i.quantity > 0; });
      saveCart(); renderCart();
    });

    var errors = { name: $("#name-error"), phone: $("#phone-error"), address: $("#address-error"), cart: $("#cart-error") };
    function setErr(el, text) { el.textContent = text || ""; el.style.display = text ? "block" : "none"; }

    $("#order-btn").addEventListener("click", function () {
      var btn = this;
      var name = $("#customer-name").value.trim();
      var phone = $("#customer-phone").value.replace(/[\s\-]/g, "").replace(/^\+?91(?=\d{10}$)/, "");
      var address = $("#customer-address").value.trim();
      var ok = true;

      setErr(errors.cart, cart.length ? "" : "⚠ Your cart is empty. Add items before ordering!");
      if (!cart.length) ok = false;
      setErr(errors.name, name ? "" : "⚠ Please enter your name.");
      if (!name) ok = false;
      var phoneOk = /^\d{10}$/.test(phone);
      setErr(errors.phone, phoneOk ? "" : "⚠ Please enter a valid 10-digit phone number.");
      if (!phoneOk) ok = false;
      var addrOk = address && /\b\d{6}\b/.test(address);
      setErr(errors.address, addrOk ? "" : "⚠ Please enter a valid address with a 6-digit PIN code.");
      if (!addrOk) ok = false;
      if (!ok) return;

      // split the 6-digit PIN out of the address so it sits on its own line
      var pin = address.match(/\b\d{6}\b/)[0];
      var street = address.replace(pin, "").replace(/\bpin(\s*code)?\b[\s:\-]*/i, "")
        .replace(/\s{2,}/g, " ").replace(/[\s,\-:]+$/, "").replace(/^[\s,\-:]+/, "");

      var msg = "🛒 New Order Received!\n" + name + "\n" + street + "\nPin-" + pin + "\nMob-" + phone +
        "\n\n📦 Order Details:\n";
      cart.forEach(function (i) { msg += "- " + i.name + " x" + i.quantity + ": " + rupee(i.price * i.quantity) + "\n"; });
      msg += "\n💰 Total: " + rupee(cartTotal());

      var url = "https://wa.me/" + S.whatsappNumber + "?text=" + encodeURIComponent(msg);
      var w = window.open(url, "_blank", "noopener");
      if (!w) { window.location.href = url; }   // popup blocked: navigate instead

      var old = btn.textContent;
      btn.textContent = "✔ Ordered!"; btn.disabled = true;
      setTimeout(function () { btn.textContent = old; btn.disabled = false; }, 8000);
    });
  }

  /* ---------- boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    applyTheme();
    renderHeader();
    renderFooter();
    initBackToTop();
    if (PAGE === "home") { renderHero(); renderAbout(); renderFeatured(); renderMap(); initPopup(); }
    if (PAGE === "products") { renderCatalog(); initSearch(); initCart(); }
    if ("serviceWorker" in navigator && location.protocol === "https:") {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    }
  });
})();
