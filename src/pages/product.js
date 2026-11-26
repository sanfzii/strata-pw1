import { products, wearNotes } from "../data/storefront.js";
import { money } from "../utils/format.js";
import { waButton } from "../services/whatsapp.js";
import { card } from "../components/site-shell.js";
import { photo } from "../components/media.js";

export function productPage(slug) {
  const p = products.find((x) => x.slug === slug);
  if (!p)
    return `<section class="page wrap"><h1 class="display">Produk tidak ditemukan</h1><a class="text-link" href="#/shop">Kembali ke katalog</a></section>`;
  const related = products
    .filter(
      (x) =>
        x.slug !== p.slug &&
        (x.collection === p.collection || x.category === p.category),
    )
    .slice(0, 4);
  return `<section class="wrap detail-grid"><div><div class="detail-photo" data-detail-photo>${photo(p.images[0], `${p.name}, view 1`, 0)}</div><div class="thumbs">${p.images.map((s, i) => `<button class="thumb ${i === 0 ? "active" : ""}" data-action="thumb" data-index="${i}" data-slug="${p.slug}" aria-label="Lihat foto ${i + 1}" aria-pressed="${i === 0}">${photo(s, "", i)}</button>`).join("")}</div></div><div class="detail-copy"><p class="product-category">${p.category}</p><h1 class="display">${p.name}</h1><p class="price">${money(p.price)}</p><p class="disclaimer">Harga ini adalah contoh. Ketersediaan dan harga akhir dikonfirmasi melalui WhatsApp.</p><p class="description">${p.description}</p><div class="purchase-options"><label>Warna<select data-cart-color>${p.colors.map((color, i) => `<option value="${color}" ${i === 0 ? "selected" : ""}>${color}</option>`).join("")}</select></label><label>Ukuran<select data-cart-size>${p.sizes.map((size, i) => `<option value="${size}" ${i === 0 ? "selected" : ""}>${size}</option>`).join("")}</select></label></div><dl class="specs"><div><dt>Warna</dt><dd>${p.colors.join(", ")}</dd></div><div><dt>Ukuran</dt><dd>${p.sizes.join(", ")}</dd></div><div><dt>Bahan</dt><dd>${p.material}</dd></div><div><dt>Perawatan</dt><dd>${p.care}</dd></div><div><dt>Kurang ideal saat</dt><dd>${wearNotes[p.slug][0]}</dd></div><div><dt>Catatan sensitivitas</dt><dd>${wearNotes[p.slug][1]}</dd></div></dl><p class="sensitivity-note">Catatan umum: reaksi kulit terhadap pakaian dapat dipicu serat maupun bahan proses seperti pewarna atau finishing. Jika Anda memiliki alergi kontak yang sudah diketahui, tanyakan detail komposisi sebelum membeli.</p><div class="product-actions"><button class="button" data-action="add-cart" data-slug="${p.slug}">Tambah ke keranjang</button>${waButton("Tanya via WhatsApp", p)}</div></div></section><section class="wrap related"><h2 class="display">Pilihan lainnya</h2><div class="product-grid">${related.map(card).join("")}</div></section>`;
}
