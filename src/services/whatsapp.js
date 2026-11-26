import { WHATSAPP_NUMBER } from "../data/storefront.js";

export const validWhatsApp = /^[1-9]\d{7,14}$/.test(WHATSAPP_NUMBER);
export function waLink(p) {
  if (!validWhatsApp) return "";
  const text = p
    ? `Halo STRATA, saya tertarik dengan produk ${p.name}. Boleh minta informasi lebih lanjut mengenai ketersediaan dan ukurannya?`
    : "Halo STRATA, saya ingin bertanya mengenai koleksi Anda.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
export function waButton(
  label = "Tanya via WhatsApp",
  p = null,
  light = false,
) {
  return validWhatsApp
    ? `<a class="button ${light ? "light" : ""}" href="${waLink(p)}" target="_blank" rel="noopener noreferrer">${label}</a>`
    : `<button class="button ${light ? "light" : ""}" disabled>${label}</button>`;
}
