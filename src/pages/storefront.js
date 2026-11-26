import {
  CATEGORIES,
  collections,
  heroImage,
  lookbook,
  principles,
  products,
} from "../data/storefront.js";
import { escapeHTML, slugCollection } from "../utils/format.js";
import { waButton } from "../services/whatsapp.js";
import { card } from "../components/site-shell.js";
import { photo } from "../components/media.js";

export function home() {
  const featured = products.filter((p) => p.best).slice(0, 4);
  return `<section class="hero"><div class="hero-photo">${photo(heroImage, "Man in a linen shirt on a stone terrace", 0)}</div><div class="hero-shade"></div><div class="hero-copy wrap"><h1 class="display">A Quiet Kind of Confidence.</h1><p>Considered essentials. Natural textures. Timeless everyday dressing.</p><div class="hero-actions"><a class="button light" href="#/collections">Jelajahi Koleksi</a><a class="text-link" href="#/about">Kenali STRATA</a></div></div></section><section class="home-idea wrap"><div><p class="eyebrow">The idea</p><h2 class="display">Less, but considered.</h2></div><p>Menswear built on classic cuts, natural textures and everyday comfort. Pieces meant to sit easily together, season after season.</p></section><section class="band"><div class="wrap section-pad"><div class="section-head"><h2 class="display">Pilihan STRATA</h2><a class="text-link" href="#/shop">Lihat katalog</a></div><div class="product-grid">${featured.map(card).join("")}</div></div></section><section class="feature-story wrap"><div>${photo(lookbook[0].image, lookbook[0].title, 1, "story-photo")}</div><div class="story-side"><div><p class="eyebrow">Lookbook</p><h2 class="display">Afternoons, well dressed.</h2><a class="text-link" href="#/lookbook">See the lookbook</a></div>${photo(lookbook[3].image, lookbook[3].title, 2, "small-photo")}</div></section><section class="dark-section"><div class="wrap principles"><div><p class="eyebrow" style="color:var(--sand)">Philosophy</p><h2 class="display">Dressed well, never dressed up.</h2></div><ul>${principles.map(([t, d]) => `<li><h3 class="display">${t}</h3><p>${d}</p></li>`).join("")}</ul></div></section><section class="closing wrap"><h2 class="display">Find the piece you will reach for every week.</h2><div class="closing-actions"><a class="button" href="#/collections">Jelajahi Koleksi</a>${waButton("Chat via WhatsApp", null, true)}</div></section>`;
}
export function shop(params) {
  const q = params.get("q") || "",
    cat = params.get("category") || "All",
    col = params.get("collection") || "",
    sort = params.get("sort") || "",
    pr = params.get("price") || "all";
  const ranges = {
      all: [0, Infinity],
      u: [0, 800000],
      m: [800000, 1200000],
      o: [1200000, Infinity],
    },
    [lo, hi] = ranges[pr] || ranges.all;
  let list = products.filter(
    (p) =>
      (cat === "All" || p.category === cat) &&
      (!col || p.collection === col) &&
      p.price >= lo &&
      p.price < hi &&
      `${p.name} ${p.category} ${p.material}`
        .toLowerCase()
        .includes(q.toLowerCase()),
  );
  if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
  const title = slugCollection(col)?.title || "Produk";
  return `<section class="page"><div class="wrap"><h1 class="display">${title}</h1><p class="page-intro">${list.length} produk. Harga contoh dalam rupiah.</p><div class="category-list" role="group" aria-label="Kategori">${["All", ...CATEGORIES].map((c) => `<button class="${cat === c ? "selected" : ""}" aria-pressed="${cat === c}" data-filter="category" data-value="${c}">${c}</button>`).join("")}</div><div class="filters"><input type="search" aria-label="Cari produk" placeholder="Cari produk" value="${escapeHTML(q)}" data-search-input><select aria-label="Rentang harga" data-filter="price"><option value="all" ${pr === "all" ? "selected" : ""}>Semua harga</option><option value="u" ${pr === "u" ? "selected" : ""}>Di bawah Rp 800.000</option><option value="m" ${pr === "m" ? "selected" : ""}>Rp 800.000–1.200.000</option><option value="o" ${pr === "o" ? "selected" : ""}>Di atas Rp 1.200.000</option></select><select aria-label="Urutkan" data-filter="sort"><option value="" ${!sort ? "selected" : ""}>Pilihan STRATA</option><option value="name" ${sort === "name" ? "selected" : ""}>Nama</option><option value="price-asc" ${sort === "price-asc" ? "selected" : ""}>Harga: terendah</option><option value="price-desc" ${sort === "price-desc" ? "selected" : ""}>Harga: tertinggi</option></select>${col ? `<button class="field-button" data-filter="collection" data-value="">Hapus filter koleksi</button>` : ""}</div>${list.length ? `<div class="product-grid listing-grid">${list.map(card).join("")}</div>` : `<div class="empty-state"><p class="display" style="font-size:38px">Tidak ada produk yang cocok dengan filter ini.</p><button class="text-link" data-action="clear-filters">Hapus semua filter</button></div>`}</div></section>`;
}
export function collectionsPage() {
  return `<section class="page"><div class="wrap"><h1 class="display">Koleksi</h1><p class="page-intro">Empat tema, masing-masing dirancang sebagai pilihan gaya yang mudah dipadukan.</p>${collections
    .map((c, i) => {
      const items = products.filter((p) => p.collection === c.slug).slice(0, 3);
      return `<article class="collection-row ${i % 2 ? "reverse" : ""}"><div class="collection-info">${photo(`images/collections/${c.slug}.jpg`, c.title, i, "collection-photo")}<h2 class="display">${c.title}</h2><p>${c.blurb}</p><a class="text-link" href="#/shop?collection=${c.slug}">Lihat koleksi</a></div><div class="collection-cards">${items.map(card).join("")}</div></article>`;
    })
    .join("")}</div></section>`;
}
