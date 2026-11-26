import { CATEGORIES, navLinks } from "../data/storefront.js";
import { cartCount } from "../services/cart.js";
import { waButton } from "../services/whatsapp.js";
import { money } from "../utils/format.js";
import { photo } from "./media.js";

export function card(p, i = 0) {
  return `<a class="product-card" href="#/product/${p.slug}"><div class="product-image">${photo(p.images[0], p.name, i)}${photo(p.images[1], "", i + 1, "secondary")}<span class="view-label">Lihat detail</span></div><div class="product-meta"><div><p class="product-category">${p.category}</p><h3 class="display">${p.name}</h3></div><p>${money(p.price)}</p></div></a>`;
}
export function header(path) {
  const solid = path !== "/" || window.scrollY > 24;
  return `<header class="site-header ${solid ? "solid" : ""}"><nav class="nav wrap" aria-label="Navigasi utama"><a href="#/" class="brand">STRATA</a><ul class="nav-links">${navLinks.map(([label, to]) => `<li><a href="#${to}" class="${path === to ? "active" : ""}">${label}</a></li>`).join("")}</ul><div class="nav-actions"><button class="icon-button" aria-label="Cari produk" data-action="search">⌕</button><a class="cart-link" href="#/cart" aria-label="Keranjang belanja, ${cartCount()} item">Keranjang <span class="cart-count">${cartCount()}</span></a><button class="icon-button mobile-toggle" aria-label="Buka menu" aria-expanded="false" data-action="menu">☰</button></div></nav><div class="mobile-menu">${navLinks.map(([label, to]) => `<a href="#${to}">${label}</a>`).join("")}<a href="#/cart">Keranjang (${cartCount()})</a></div></header>`;
}
export function footer() {
  return `<footer class="site-footer"><div class="wrap"><div class="footer-grid"><div><p class="display footer-brand">STRATA</p><p>Classic menswear in natural fabrics. Quiet, well made and meant to be worn for years. Demo brand for a front-end assignment.</p></div><nav><h2>Produk</h2><ul>${CATEGORIES.map((c) => `<li><a href="#/shop?category=${encodeURIComponent(c)}">${c}</a></li>`).join("")}</ul></nav><nav><h2>Jelajahi</h2><ul>${navLinks
    .slice(1)
    .map(([l, to]) => `<li><a href="#${to}">${l}</a></li>`)
    .join(
      "",
    )}</ul></nav><div><h2>Kontak</h2><p>Ada pertanyaan tentang produk? Hubungi kami melalui WhatsApp.</p>${waButton("Chat via WhatsApp", null, true)}</div></div><p class="footer-note">© 2026 STRATA. Dirancang dengan cermat oleh Fariz Aditya Ardhana, Muhammad Ichsan Fachrulrozi, dan Muzayin Arifin. Produk dan harga merupakan contoh; situs ini tidak memproses pesanan maupun pembayaran.</p></div></footer>`;
}
