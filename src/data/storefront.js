// Catalog and editorial content for the STRATA storefront.
export const WHATSAPP_NUMBER = "6281310271381";
export const CATEGORIES = ["Knitwear", "Shirts", "Trousers", "Footwear"];
export const collections = [
  {
    slug: "the-essentials",
    title: "The Essentials",
    blurb:
      "The pieces everything else is built around: a navy polo, a good oxford, nothing loud.",
  },
  {
    slug: "mediterranean-summer",
    title: "Mediterranean Summer",
    blurb:
      "Open-weave linen and suede for long lunches, harbour walks and warm evenings.",
  },
  {
    slug: "modern-heritage",
    title: "Modern Heritage",
    blurb:
      "Classic tailoring and leather, cut a little softer for the way we dress now.",
  },
  {
    slug: "autumn-layers",
    title: "Autumn Layers",
    blurb:
      "Wool, cable knit and heavy twill in the colours of an estate in October.",
  },
];
const care = {
  Knitwear:
    "Cuci tangan dengan air dingin dan detergen khusus wol. Keringkan mendatar, jauh dari panas langsung.",
  Shirts:
    "Cuci dengan mode lembut pada suhu 30°C. Setrika saat kain masih sedikit lembap.",
  Trousers: "Gunakan jasa dry clean atau steamer. Gantung setelah dipakai.",
  Footwear:
    "Sikat setelah dipakai, gunakan shoe tree, dan rawat kulit secara berkala.",
};
const sizeClothes = ["S", "M", "L", "XL"],
  sizeShoes = ["40", "41", "42", "43", "44"];
function product(
  slug,
  name,
  category,
  price,
  collection,
  material,
  description,
  colors,
  best = false,
) {
  return {
    slug,
    name,
    category,
    price,
    collection,
    material,
    description,
    colors,
    sizes: category === "Footwear" ? sizeShoes : sizeClothes,
    care: care[category],
    images: [`images/products/${slug}.jpg`, `images/products/${slug}-02.jpg`],
    best,
  };
}
export const products = [
  product(
    "merino-knit-polo",
    "Merino Knit Polo",
    "Knitwear",
    890000,
    "the-essentials",
    "100% wol merino ekstra halus",
    "Polo rajut halus dengan kerah lembut dan jatuh yang rileks. Nyaman dikenakan sendiri atau sebagai lapisan di bawah jaket.",
    ["Navy", "Ivory"],
    true,
  ),
  product(
    "cable-knit-cardigan",
    "Cable Knit Cardigan",
    "Knitwear",
    1290000,
    "autumn-layers",
    "Campuran lambswool dan cashmere",
    "Cardigan berkerah shawl dengan rajutan kabel tebal dan kancing bernuansa tanduk.",
    ["Olive", "Espresso"],
  ),
  product(
    "fisherman-crewneck",
    "Fisherman Crewneck",
    "Knitwear",
    990000,
    "autumn-layers",
    "Lambswool brushed",
    "Crewneck berpotongan lega dengan rajut rib dan kelim lebar. Hangat tanpa terasa terlalu berat.",
    ["Ivory", "Olive"],
  ),
  product(
    "linen-camp-shirt",
    "Linen Camp Shirt",
    "Shirts",
    690000,
    "mediterranean-summer",
    "100% linen flax Eropa",
    "Kemeja lengan pendek dengan kerah camp terbuka. Linen-nya dicuci agar terasa lembut dan santai.",
    ["Ivory", "Sand"],
    true,
  ),
  product(
    "oxford-button-down",
    "Oxford Button-Down",
    "Shirts",
    650000,
    "the-essentials",
    "Kain oxford katun brushed",
    "Kemeja harian dengan kerah lembut, kancing bergaya mother-of-pearl, dan tekstur oxford klasik.",
    ["Ivory", "Navy"],
    true,
  ),
  product(
    "twill-overshirt",
    "Cotton Twill Overshirt",
    "Shirts",
    990000,
    "autumn-layers",
    "Katun twill tebal",
    "Overshirt berstruktur dengan dua saku dada, dirancang untuk dipakai di atas knitwear.",
    ["Olive", "Navy"],
  ),
  product(
    "pleated-wool-trousers",
    "Pleated Wool Trousers",
    "Trousers",
    1190000,
    "modern-heritage",
    "Twill campuran wol",
    "Celana berlipit tunggal dengan pinggang tinggi dan potongan meruncing yang jatuh rapi di atas loafer.",
    ["Espresso", "Navy"],
    true,
  ),
  product(
    "drawstring-linen-trousers",
    "Drawstring Linen Trousers",
    "Trousers",
    790000,
    "mediterranean-summer",
    "Campuran linen dan katun",
    "Celana santai berpinggang tali dengan potongan lurus, dibuat untuk cuaca hangat.",
    ["Sand", "Olive"],
  ),
  product(
    "leather-penny-loafer",
    "Leather Penny Loafer",
    "Footwear",
    1890000,
    "modern-heritage",
    "Bagian atas kulit calf, sol kulit",
    "Loafer dengan finishing tangan, bentuk ramping, dan detail saddle strap.",
    ["Espresso"],
    true,
  ),
  product(
    "suede-driving-shoe",
    "Suede Driving Shoe",
    "Footwear",
    1490000,
    "mediterranean-summer",
    "Suede, sol dengan stud karet",
    "Moccasin lentur tanpa lining, dirancang untuk suasana musim panas dan pemakaian tanpa kaus kaki.",
    ["Sand", "Navy"],
  ),
];
export const wearNotes = {
  "merino-knit-polo": [
    "Kurang ideal saat cuaca sangat panas atau untuk aktivitas yang membuat tubuh banyak berkeringat.",
    "Mengandung wol merino. Jika Anda memiliki sensitivitas terhadap wol, pewarna, atau bahan finishing tekstil, periksa detail bahan sebelum memakai.",
  ],
  "cable-knit-cardigan": [
    "Rajut tebal lebih cocok untuk udara sejuk dan layering; kurang nyaman saat cuaca panas atau lembap.",
    "Mengandung lambswool dan cashmere. Hindari kontak langsung bila Anda memiliki sensitivitas terhadap serat wol atau bahan finishing tekstil.",
  ],
  "fisherman-crewneck": [
    "Rajut wol brushed ini kurang ideal untuk cuaca panas, aktivitas intens, atau pemakaian berlapis di ruang gerah.",
    "Mengandung lambswool. Jika wol membuat kulit Anda iritasi, kenakan lapisan dasar atau pilih bahan lain.",
  ],
  "linen-camp-shirt": [
    "Lengan pendek dan linen ringan kurang ideal untuk cuaca dingin atau acara dengan aturan busana sangat formal.",
    "Terbuat dari linen. Sensitivitas juga dapat berkaitan dengan pewarna atau finishing kain; periksa label komposisi dan hentikan pemakaian bila timbul iritasi.",
  ],
  "oxford-button-down": [
    "Kain oxford terasa lebih berstruktur; untuk cuaca sangat panas, linen yang lebih ringan mungkin terasa lebih nyaman.",
    "Terbuat dari katun. Jika Anda memiliki riwayat reaksi pada tekstil, perhatikan pewarna, finishing, dan deterjen yang digunakan.",
  ],
  "twill-overshirt": [
    "Twill tebal lebih cocok sebagai outer layer; kurang ideal untuk cuaca terik atau aktivitas yang banyak bergerak.",
    "Terbuat dari katun twill. Reaksi pada pakaian juga dapat dipicu zat warna atau finishing, bukan hanya serat kain.",
  ],
  "pleated-wool-trousers": [
    "Twill campuran wol kurang ideal untuk cuaca panas-lembap atau aktivitas fisik intens.",
    "Mengandung wol. Jika Anda sensitif terhadap wol, pewarna, atau bahan finishing tekstil, cek komposisi lengkap sebelum memakai.",
  ],
  "drawstring-linen-trousers": [
    "Potongan santai dan tali pinggang kurang ideal untuk acara yang mewajibkan busana formal atau cuaca dingin.",
    "Mengandung linen dan katun. Bila Anda memiliki sensitivitas kulit terhadap tekstil, cek komposisi dan proses perawatannya.",
  ],
  "leather-penny-loafer": [
    "Kulit dan sol kulit kurang ideal untuk hujan atau permukaan basah; bahan dapat licin dan memerlukan perawatan khusus.",
    "Terbuat dari kulit. Sensitivitas dapat berkaitan dengan bahan penyamakan, pewarna, atau perekat sepatu; cek detail bahan bila Anda memiliki alergi kontak.",
  ],
  "suede-driving-shoe": [
    "Suede dan sol bertabur karet kurang ideal untuk hujan, genangan, atau medan kasar.",
    "Mengandung suede dan karet. Jika Anda sensitif terhadap bahan kulit, karet, pewarna, atau perekat sepatu, periksa bahan sebelum memakai.",
  ],
};
export const lookbook = [
  ["Terrace, morning", "Mediterranean Summer"],
  ["Library hall", "Modern Heritage"],
  ["Harbour walk", "Mediterranean Summer"],
  ["Estate gravel", "Autumn Layers"],
  ["Cafe table", "The Essentials"],
  ["Stone stairway", "Modern Heritage"],
  ["Orchard", "Autumn Layers"],
  ["Piazza, noon", "The Essentials"],
].map(([title, category], i) => ({
  id: `look-${i + 1}`,
  title,
  category,
  image: `images/lookbook/look-0${i + 1}.jpg`,
  description: "Sample editorial frame. Replace with your own photograph.",
}));
export const heroImage = "images/hero/hero-main.jpg";
export const navLinks = [
  ["Beranda", "/"],
  ["Koleksi", "/collections"],
  ["Produk", "/shop"],
  ["Lookbook", "/lookbook"],
  ["Tentang", "/about"],
  ["Kontak", "/contact"],
];
export const principles = [
  [
    "Versatile",
    "Pieces that move easily from a long lunch to an evening walk, and sit well with what you already own.",
  ],
  [
    "Considered detail",
    "Collars, buttons and proportions are kept simple and well judged, so the clothes stay quiet.",
  ],
  [
    "Classic, not dated",
    "Cuts drawn from the classic European wardrobe, softened for the way we dress now.",
  ],
];
export const aboutBlocks = [
  [
    "Inspired by the south of Europe",
    "Our reference points are a stone villa in the afternoon, a harbour cafe, a library with the shutters half closed. Clothes that look right there, and just as right in the city.",
  ],
  [
    "Materials first",
    "Flax linen, extra-fine merino, brushed cotton, calf leather and suede. We choose the fibre before the pattern, because the fabric decides how a garment ages.",
  ],
  [
    "Timeless by design",
    "No logos, no seasonal slogans. Cuts are relaxed and proportions are classic, so a piece bought this year still works in ten.",
  ],
];
