import { escapeHTML } from "../utils/format.js";

export function photo(src, alt = "", tone = 0, extra = "") {
  const tones = ["#4a3a30", "#77765b", "#8a7a68", "#5a4a3c"];
  return `<img class="${extra}" src="${escapeHTML(src)}" alt="${escapeHTML(alt)}" loading="lazy" style="--tone:${tones[tone % 4]}" onerror="photoFail(this)">`;
}
export function photoFail(img) {
  const box = document.createElement("div");
  box.className = `photo-fallback ${img.className}`;
  box.setAttribute("aria-hidden", img.alt ? "false" : "true");
  if (img.alt) {
    box.setAttribute("role", "img");
    box.setAttribute("aria-label", img.alt);
    box.textContent = img.alt;
  }
  box.style.setProperty("--tone", img.style.getPropertyValue("--tone"));
  img.replaceWith(box);
}

window.photoFail = photoFail;
