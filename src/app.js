// Hash router and storefront interactions.
import { products, lookbook } from "./data/storefront.js";
import { addToCart, removeCartItem, updateCartItem } from "./services/cart.js";
import { escapeHTML } from "./utils/format.js";
import { photo } from "./components/media.js";
import { footer, header } from "./components/site-shell.js";
import { aboutPage, lookbookPage } from "./pages/editorial.js";
import { cartPage } from "./pages/cart.js";
import { contactPage } from "./pages/contact.js";
import { productPage } from "./pages/product.js";
import { collectionsPage, home, shop } from "./pages/storefront.js";

function readRoute() {
  const raw = location.hash.slice(1) || "/";
  const i = raw.indexOf("?");
  return {
    path: (i < 0 ? raw : raw.slice(0, i)) || "/",
    params: new URLSearchParams(i < 0 ? "" : raw.slice(i + 1)),
  };
}
const app = document.getElementById("app");
let lightboxIndex = null,
  renderedPath = null;
const routeHistory = [location.hash || "#/"];
let routeHistoryIndex = 0;
function trackRouteHistory() {
  const currentRoute = location.hash || "#/";
  if (routeHistory[routeHistoryIndex - 1] === currentRoute) {
    routeHistoryIndex -= 1;
  } else if (routeHistory[routeHistoryIndex + 1] === currentRoute) {
    routeHistoryIndex += 1;
  } else {
    routeHistory.splice(routeHistoryIndex + 1);
    routeHistory.push(currentRoute);
    routeHistoryIndex = routeHistory.length - 1;
  }
}
function backButton(path) {
  const fallback =
    path.startsWith("/product/") || path === "/cart" ? "/shop" : "/";
  const button = document.createElement("button");
  const icon = document.createElement("span");
  const label = document.createElement("span");
  button.className = "text-link back-button";
  button.type = "button";
  button.dataset.action = "back";
  button.dataset.fallback = fallback;
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = "←";
  label.textContent = "Kembali";
  button.append(icon, label);
  return button;
}
function render() {
  const { path, params } = readRoute();
  let content;
  if (path === "/") content = home();
  else if (path === "/shop") content = shop(params);
  else if (path === "/collections") content = collectionsPage();
  else if (path === "/lookbook") content = lookbookPage();
  else if (path === "/about") content = aboutPage();
  else if (path === "/contact") content = contactPage();
  else if (path === "/cart") content = cartPage();
  else if (path.startsWith("/product/"))
    content = productPage(decodeURIComponent(path.slice(9)));
  else
    content = `<section class="page wrap"><h1 class="display">Page not found</h1><p class="page-intro">That page does not exist.</p><a class="text-link" href="#/shop">Lihat katalog produk</a></section>`;
  app.innerHTML = header(path) + `<main>${content}</main>` + footer();
  if (path !== "/") {
    const pageContent = app.querySelector(
      "main .page .wrap, main .page.wrap, main .about-title, main .detail-grid",
    );
    if (pageContent) pageContent.prepend(backButton(path));
  }
  if (renderedPath !== path) window.scrollTo(0, 0);
  renderedPath = path;
  if (lightboxIndex !== null && path === "/lookbook")
    openLightbox(lightboxIndex);
}
function updateParams(key, value) {
  const { path, params } = readRoute();
  if (value && value !== "All" && value !== "all") params.set(key, value);
  else params.delete(key);
  location.hash = "#" + path + (params.toString() ? `?${params}` : "");
}
function openSearch() {
  const d = document.createElement("dialog");
  d.className = "search-dialog";
  d.setAttribute("aria-label", "Cari produk");
  d.innerHTML = `<form class="search-form"><span aria-hidden="true">⌕</span><input name="q" autofocus aria-label="Cari produk" placeholder="Cari knitwear, kemeja, loafer"><button class="icon-button" type="button" aria-label="Close search">×</button></form>`;
  document.body.append(d);
  d.showModal();
  d.querySelector("button").onclick = () => d.close();
  d.onclick = (e) => {
    if (e.target === d) d.close();
  };
  d.onclose = () => d.remove();
  d.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    const q = new FormData(e.target).get("q").trim();
    d.close();
    location.hash = "#/shop" + (q ? `?q=${encodeURIComponent(q)}` : "");
  };
}
function openLightbox(index) {
  lightboxIndex = index;
  const item = lookbook[index],
    d = document.createElement("dialog");
  d.className = "dialog";
  d.setAttribute("aria-label", item.title);
  d.innerHTML = `<div class="dialog-top"><span>${index + 1} / ${lookbook.length}</span><button data-close aria-label="Close">×</button></div>${photo(item.image, item.title, index, "dialog-photo")}<div class="dialog-bottom"><div><h2 class="display">${item.title}</h2><p>${item.category}</p><p>${item.description}</p></div><div><button data-prev aria-label="Previous">‹</button><button data-next aria-label="Next">›</button></div></div>`;
  document.body.append(d);
  document.body.classList.add("no-scroll");
  d.showModal();
  const close = () => {
    d.close();
    d.remove();
    document.body.classList.remove("no-scroll");
    lightboxIndex = null;
  };
  d.querySelector("[data-close]").onclick = close;
  d.onclick = (e) => {
    if (e.target === d) close();
  };
  const go = (n) => {
    close();
    render();
    openLightbox((n + lookbook.length) % lookbook.length);
  };
  d.querySelector("[data-prev]").onclick = () => go(index - 1);
  d.querySelector("[data-next]").onclick = () => go(index + 1);
  d.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  d.onkeydown = (e) => {
    if (e.key === "ArrowRight") go(index + 1);
    if (e.key === "ArrowLeft") go(index - 1);
  };
}
app.addEventListener("click", (e) => {
  const a = e.target.closest("[data-action],[data-filter]");
  if (!a) return;
  if (a.dataset.action === "search") openSearch();
  if (a.dataset.action === "back") {
    if (routeHistoryIndex > 0) history.back();
    else location.hash = "#" + a.dataset.fallback;
  }
  if (a.dataset.action === "add-cart") {
    e.preventDefault();
    const p = products.find((x) => x.slug === a.dataset.slug);
    addToCart(
      p,
      app.querySelector("[data-cart-color]").value,
      app.querySelector("[data-cart-size]").value,
    );
    location.hash = "#/cart";
  }
  if (a.dataset.action === "cart-increase") {
    updateCartItem(a.dataset.cartId, 1);
    render();
  }
  if (a.dataset.action === "cart-decrease") {
    updateCartItem(a.dataset.cartId, -1);
    render();
  }
  if (a.dataset.action === "cart-remove") {
    removeCartItem(a.dataset.cartId);
    render();
  }
  if (a.dataset.action === "menu") {
    const menu = app.querySelector(".mobile-menu"),
      open = menu.classList.toggle("open");
    a.setAttribute("aria-expanded", String(open));
    a.textContent = open ? "×" : "☰";
  }
  if (a.dataset.action === "clear-filters") {
    const { path } = readRoute();
    location.hash = "#" + path;
  }
  if (a.dataset.filter && a.tagName === "BUTTON") {
    e.preventDefault();
    updateParams(a.dataset.filter, a.dataset.value ?? a.value);
  }
  if (a.dataset.action === "thumb") {
    const p = products.find((x) => x.slug === a.dataset.slug),
      i = Number(a.dataset.index);
    const box = app.querySelector("[data-detail-photo]");
    box.innerHTML = photo(p.images[i], `${p.name}, view ${i + 1}`, i);
    app.querySelectorAll(".thumb").forEach((b, j) => {
      b.classList.toggle("active", j === i);
      b.setAttribute("aria-pressed", String(j === i));
    });
  }
  if (a.dataset.action === "lightbox") openLightbox(Number(a.dataset.index));
});
app.addEventListener("change", (e) => {
  if (e.target.matches("[data-filter]"))
    updateParams(e.target.dataset.filter, e.target.value);
});
app.addEventListener("input", (e) => {
  if (!e.target.matches("[data-search-input]")) return;
  const q = e.target.value,
    { path, params } = readRoute();
  if (q) params.set("q", q);
  else params.delete("q");
  const hash = "#" + path + (params.toString() ? `?${params}` : "");
  history.replaceState(null, "", hash);
  routeHistory[routeHistoryIndex] = location.hash || "#/";
  const pos = e.target.selectionStart;
  render();
  const input = app.querySelector("[data-search-input]");
  input.focus();
  input.setSelectionRange(pos, pos);
});
window.addEventListener("hashchange", () => {
  trackRouteHistory();
  render();
});
window.addEventListener(
  "scroll",
  () => {
    const h = app.querySelector(".site-header");
    if (h)
      h.classList.toggle(
        "solid",
        readRoute().path !== "/" || window.scrollY > 24,
      );
  },
  { passive: true },
);
render();
