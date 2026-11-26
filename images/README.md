# Image guide (STRATA demo menswear store)

No photographs ship with the project. Every image is optional: a missing file shows a tonal placeholder.
Use only photos you own or have a licence for. Image paths are set near the top of `app.js`.

| What | Folder and file name |
|---|---|
| Home hero | `hero/hero-main.jpg` (about 1600x2000, portrait) |
| Product, main and second view | `products/<slug>.jpg`, `products/<slug>-02.jpg` (4:5, about 1200x1500) |
| Collection cover | `collections/<collection-slug>.jpg` (4:5) |
| Lookbook | `lookbook/look-01.jpg` to `look-08.jpg`; home editorial `lookbook/editorial.jpg`; About `lookbook/about-01.jpg` to `about-03.jpg` |

Product slugs: merino-knit-polo, cable-knit-cardigan, fisherman-crewneck, linen-camp-shirt, oxford-button-down, twill-overshirt, pleated-wool-trousers, drawstring-linen-trousers, leather-penny-loafer, suede-driving-shoe.
Collection slugs: the-essentials, mediterranean-summer, modern-heritage, autumn-layers.

To add a product, add it to the `products` list in `app.js` and drop its two photos in `products/`. Use JPG or WebP under 400 KB, lowercase, hyphenated names.
