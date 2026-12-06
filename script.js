/* =========================================================
   LUMORA — script.js
   Neon LED Art store — dynamic products + WhatsApp ordering
   ========================================================= */

/* ---------- Store configuration ---------- */
const STORE = {
  orderWhatsApp: "94766902971",      // product orders
  contactWhatsApp: "94713472910",    // general contact
  fallbackImage: "images/placeholder.svg",
};

/* ---------- Public product photo URLs (from Google Photos uploads) ----------
   NOTE: photos.app.goo.gl / share.google links are Google Photos *viewer*
   links. Many browsers block them as direct <img> sources — if so, the
   elegant built-in placeholder is shown and the original link is still sent
   inside every WhatsApp order message exactly as provided.
   To guarantee photos always display, replace the values below with direct
   image URLs (e.g. https://i.imgur.com/xxxx.jpg) — one change per product. */
const PHOTO_1 = "https://lh3.googleusercontent.com/pw/AP1GczP2rUeSXgzdN7V_ywW95go6GdVAP47A3MCfC2D7gFSmLrTKrQU0HGBSCRwwN9rySPoxM8pyFQQ0tYeNXs89HdNrFd7pTXs5pjr_ob2dPOZ0hWPQD-A=w2048";
const PHOTO_2 = "https://lh3.googleusercontent.com/pw/AP1GczMvkQSkHjtuEyq7yY8DvS00GAXHIfvqPgoO34Xjdyean1z76tz-nWK5B3pWFBVx6l103uMIB03IjmCnq3_W2nEjimOmKymIVJDVxEfI0h8hR7S8vJ8=w1200";
const PHOTO_3 = "https://lh3.googleusercontent.com/pw/AP1GczOaE41s6IvdV8rpWs8sj3_9lcNHxNHlm11iYLuYS7CCuy-0li47TzO-VjdQQdJZK2_AOxGNVUFG7z0qTp-nOTCp9xgN9XDHJCLVf2lE3vd7PlXnmog=w1200";
const PHOTO_4 = "https://lh3.googleusercontent.com/pw/AP1GczPSY1Gi3wwIlndylFCaWisAELF0f_XsqlsqR13d1KkrhGz5TwzfDDSSxtYpZKhlDjWjdOCsZOgs9SbULnj-psm9QswHU3TRNr9XUctHZ1u-1gOzpZ4=w2048";
const PHOTO_5 = "https://lh3.googleusercontent.com/pw/AP1GczN28ygvEWkJbVmyN7XJ8yuBVVXqD2ZlKdJaKvdYa9X92FIs8BeP5FK4fGN2ZdVsBJH2POlK6bUozfMYXewI2isFVAWcqHgksDzdtm2CxHXEj-lPXlU=s0";
const PHOTO_6 = "https://lh3.googleusercontent.com/pw/AP1GczO_V6iQ9D3YMpMntdmWM2Vy08F78X08xrkzQ--b4DULj4yl3VUQ-Wp51-ZQBv9t1dsGIx1Kxx3y155orR1pnju8sGjOG0IMlr41cjGRhWafImGLEkY=s0";

/* ---------- Product catalogue ---------- */

const PRODUCTS = [
  {
    id: "couple",
    name: "Neon Couple LED Art",
    desc: "A romantic glowing silhouette of two hearts as one — the perfect anniversary or wedding gift.",
    price: "Rs. 3000/=",
    image: PHOTO_1,
    badge: "Best Seller",
  },
  {
    id: "cat",
    name: "Neon Cat & Animal Designs",
    desc: "Playful neon cats and animal artwork that adds charm and personality to any room.",
    price: "Rs. 3500/=",
    image: PHOTO_2,
    badge: "New",
  },
  {
    id: "teddy",
    name: "Neon Teddy Bear LED Art",
    desc: "An adorable glowing teddy bear — a heart-warming piece for kids’ rooms and nurseries.",
    price: "Rs. 2000/=",
    image: PHOTO_3,
    badge: "Loved",
  },
  {
    id: "flower",
    name: "Neon Flower Designs",
    desc: "Elegant blooming flowers in vivid neon — botanical beauty that never fades or wilts.",
    price: "Rs. 3000/=",
    image: PHOTO_4,
    badge: "Elegant",
  },
  {
    id: "family",
    name: "Neon Family Art",
    desc: "Celebrate the people you love most with a custom glowing family masterpiece.",
    price: "Rs. 3000/=",
    image: PHOTO_5,
    badge: "Custom",
  },
  {
    id: "bird",
    name: "Neon Bird Designs",
    desc: "Free-spirited neon birds in flight — a symbol of hope, freedom and new beginnings.",
    price: "Rs. 2500/=",
    image: PHOTO_6,
    badge: "Artistic",
  },
];

const waIcon = `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91A9.85 9.85 0 0 0 12.04 2zm0 18.03h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23a8.2 8.2 0 0 1 8.22 8.24c0 4.54-3.7 8.23-8.22 8.23zm4.52-6.16c-.25-.13-1.47-.72-1.7-.8-.22-.09-.39-.13-.55.12-.17.25-.64.8-.78.97-.15.17-.29.19-.54.06-.25-.12-1.05-.38-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.55-1.34-.76-1.83-.2-.48-.4-.42-.55-.42h-.47c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.13.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29z"/></svg>`;

/* ---------- WhatsApp message builder ---------- */
function buildOrderMessage(product) {
  return [
    "Hi LUMORA! \u{1F44B}",
    "",
    "I'm interested in ordering this product.",
    "",
    `Product: ${product.name}`,
    `Product Image: ${product.image}`,
    "",
    "Please provide the price and ordering details.",
    "",
    "Thank you!",
  ].join("\n");
}

function openWhatsApp(number, message) {
  const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener");
}

function orderProduct(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  openWhatsApp(STORE.orderWhatsApp, buildOrderMessage(product));
}

/* ---------- Render product cards ---------- */
function renderProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  grid.innerHTML = PRODUCTS.map((p, i) => `
    <article class="product-card reveal" style="transition-delay:${(i % 3) * 90}ms">
      <div class="product-media">
        <span class="product-badge">${p.badge}</span>
        <img src="${p.image}" alt="${p.name} — LUMORA neon LED art" loading="lazy"
             data-fallback="${STORE.fallbackImage}"
             onerror="this.onerror=null;this.src=this.dataset.fallback" />
      </div>
      <div class="product-body">
        <h3 class="product-name">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <p class="product-price">${p.price}</p>
        <div class="product-actions">
          <button class="btn-view" type="button" data-view="${p.id}">View Details</button>
          <button class="btn-order" type="button" data-order="${p.id}">${waIcon} Order Now</button>
        </div>
      </div>
    </article>
  `).join("");

  grid.addEventListener("click", (e) => {
    const orderBtn = e.target.closest("[data-order]");
    if (orderBtn) { orderProduct(orderBtn.dataset.order); return; }

    const viewBtn = e.target.closest("[data-view]");
    if (viewBtn) {
      const product = PRODUCTS.find((p) => p.id === viewBtn.dataset.view);
      if (product) {
        openWhatsApp(
          STORE.orderWhatsApp,
          `Hi LUMORA! \u{1F44B}\n\nI'd like more details about this product:\n\nProduct: ${product.name}\nProduct Image: ${product.image}\n\nPlease share the price, sizes and delivery details.\n\nThank you!`
        );
      }
    }
  });
}

/* ---------- Custom-order note ---------- */
function initCustomOrder() {
  const btn = document.getElementById("customOrderBtn");
  if (!btn) return;
  btn.addEventListener("click", () => {
    openWhatsApp(
      STORE.orderWhatsApp,
      "Hi LUMORA! \u{1F44B}\n\nI need a product custom-made by you.\n\nHere is my idea / reference: \n\nPlease let me know the price and how to order.\n\nThank you!"
    );
  });
}

/* ---------- Preloader ---------- */
function initPreloader() {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;
  const hide = () => preloader.classList.add("hidden");
  window.addEventListener("load", () => setTimeout(hide, 500));
  setTimeout(hide, 3200); // safety fallback
}

/* ---------- Navigation ---------- */
function initNav() {
  const nav = document.getElementById("nav");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  const links = document.querySelectorAll(".nav-link");

  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 24);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  hamburger.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    hamburger.classList.toggle("open", open);
    hamburger.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
  });

  navLinks.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      navLinks.classList.remove("open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }
  });

  // Active link highlighting
  const sections = ["home", "shop", "about", "contact"].map((id) => document.getElementById(id));
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`));
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  sections.forEach((s) => s && spy.observe(s));
}

/* ---------- Scroll reveal ---------- */
function initReveal() {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}

/* ---------- Animated hero counters ---------- */
function initCounters() {
  const counters = document.querySelectorAll("[data-count]");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.count);
        const duration = 1400;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased) + (p === 1 && target === 100 ? "" : "+");
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.unobserve(el);
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach((c) => io.observe(c));
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  initCustomOrder();
  initPreloader();
  initNav();
  initReveal();
  initCounters();
});
