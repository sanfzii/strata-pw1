import { WHATSAPP_NUMBER } from "../data/storefront.js";
import { money } from "../utils/format.js";

function readCart() {
  try {
    return JSON.parse(localStorage.getItem("strata-cart") || "[]");
  } catch {
    return [];
  }
}
export let cart = readCart();
function saveCart() {
  try {
    localStorage.setItem("strata-cart", JSON.stringify(cart));
  } catch {}
}
export function cartCount() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}
export function cartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
export function addToCart(p, color, size) {
  const id = `${p.slug}|${color}|${size}`,
    existing = cart.find((item) => item.id === id);
  if (existing) existing.quantity += 1;
  else
    cart.push({
      id,
      slug: p.slug,
      name: p.name,
      price: p.price,
      image: p.images[0],
      color,
      size,
      quantity: 1,
    });
  saveCart();
}
export function updateCartItem(id, delta) {
  const item = cart.find((x) => x.id === id);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity < 1) cart = cart.filter((x) => x.id !== id);
  saveCart();
}
export function removeCartItem(id) {
  cart = cart.filter((x) => x.id !== id);
  saveCart();
}
export function checkoutLink() {
  const lines = cart
    .map(
      (item, i) =>
        `${i + 1}. ${item.name}\n   Warna: ${item.color} | Ukuran: ${item.size} | Jumlah: ${item.quantity}\n   Subtotal: ${money(item.price * item.quantity)}`,
    )
    .join("\n\n");
  const text = `Halo STRATA, saya ingin memesan produk berikut:\n\n${lines}\n\nTotal sementara: ${money(cartTotal())}\n\nMohon konfirmasi ketersediaan, ongkir, dan total akhir. Terima kasih.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
