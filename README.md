# STRATA — HTML, CSS & JavaScript

This is the framework-free STRATA demo storefront. It uses plain HTML, CSS, and native JavaScript modules. There is no framework, package installation, or build step.

## Run it

Run a local static server from the project folder, then open its local address in a browser. For example, with Python installed, run `python -m http.server 8000` and visit `http://localhost:8000`. Native JavaScript modules require HTTP and do not run reliably from a `file://` URL.

Navigation uses hash URLs such as `#/shop` and `#/product/merino-knit-polo`.

## Project structure

- `src/app.js` connects the pages, hash navigation, and user interactions.
- `src/data/` contains catalog and editorial content.
- `src/pages/` contains page renderers.
- `src/components/` contains shared page chrome and image helpers.
- `src/services/` contains cart and WhatsApp behavior.
- `src/utils/` contains shared formatting helpers.
- `styles/` contains ordered stylesheets for the site sections.

## Replace the sample photos

Put your own images in `images/hero/`, `images/products/`, `images/lookbook/`, or `images/collections/`. Expected filenames are noted in `images/README.md`. If a photo is missing, the site shows a colored placeholder.

## Edit the WhatsApp number

Change `WHATSAPP_NUMBER` in `src/data/storefront.js`. Use the international format with digits only, for example `6281234567890`.

## Keranjang dan checkout

Pilih warna dan ukuran pada halaman produk, lalu tekan **Tambah ke keranjang**. Keranjang tersimpan di browser ini, jadi jumlah produk tetap ada saat halaman dibuka kembali. Pelanggan dapat mengubah jumlah atau menghapus item, lalu memilih **Lanjutkan melalui WhatsApp** untuk membuka chat berisi daftar produk, pilihan warna/ukuran, jumlah, subtotal, dan total sementara. Tidak ada payment gateway. Jika keranjang kosong, tombol WhatsApp membuka pesan pertanyaan umum.

All product details and prices are sample content. The site does not take orders or payments.

## Bahasa dan gaya brand

- Bahasa Indonesia dipakai untuk navigasi, filter, deskripsi produk, perawatan, dan panduan pemakaian.
- Nama produk dan koleksi, kategori seperti `Knitwear`, serta headline editorial dipertahankan dalam bahasa Inggris untuk menjaga identitas STRATA.
- Halaman detail produk memuat kondisi pemakaian yang kurang ideal dan catatan sensitivitas bahan. Catatan tersebut bersifat umum; tanyakan komposisi lengkap jika memiliki alergi kontak yang diketahui.
