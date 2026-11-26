// Shared formatting and URL helpers.
import { collections } from "../data/storefront.js";

export const escapeHTML = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
export const money = (n) => "Rp " + Number(n).toLocaleString("id-ID");
export const slugCollection = (slug) =>
  collections.find((c) => c.slug === slug);
