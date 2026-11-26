import { waButton } from "../services/whatsapp.js";

export function contactPage() {
  return `<section class="page"><div class="wrap"><h1 class="display">Kontak</h1><p class="contact-copy">STRATA adalah katalog, bukan toko online. Hubungi kami melalui WhatsApp untuk menanyakan produk, ketersediaan, ukuran, atau harga.</p><p style="margin-top:30px">${waButton("Chat via WhatsApp")}</p><p class="page-intro" style="margin-top:36px;font-size:14px">Situs ini tidak memproses pesanan atau pembayaran. Ketersediaan, ukuran, dan harga akhir dikonfirmasi melalui WhatsApp.</p></div></section>`;
}
