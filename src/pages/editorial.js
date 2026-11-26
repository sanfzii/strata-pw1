import { aboutBlocks, lookbook } from "../data/storefront.js";
import { photo } from "../components/media.js";

export function lookbookPage() {
  return `<section class="page"><div class="wrap"><h1 class="display">Lookbook</h1><p class="page-intro">Delapan inspirasi gaya dari teras, perpustakaan, dan jalan berbatu. Pilih foto untuk melihatnya lebih besar.</p><div class="look-grid">${lookbook.map((l, i) => `<figure class="look-item"><button data-action="lightbox" data-index="${i}" aria-label="Perbesar: ${l.title}">${photo(l.image, l.title, i)}</button><p>${l.title}, ${l.category}</p></figure>`).join("")}</div></div></section>`;
}
export function aboutPage() {
  return `<section class="about-title wrap"><h1 class="display">Clothes that do not need to explain themselves.</h1></section>${aboutBlocks.map(([t, d], i) => `<section class="${i === 1 ? "dark-section" : ""}"><div class="about-block wrap ${i % 2 ? "reverse" : ""} ${i === 1 ? "dark" : ""}">${photo(`images/lookbook/about-0${i + 1}.jpg`, t, i, "about-image")}<div><h2 class="display">${t}</h2><p>${d}</p></div></div></section>`).join("")}<section class="wrap" style="padding-block:75px"><p style="max-width:600px;color:#625951">STRATA is a demo brand made for a front-end assignment. Questions about a piece? Message us on WhatsApp.</p><a href="#/contact" class="text-link">Contact us</a></section>`;
}
