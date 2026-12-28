// File ini yang kamu edit untuk mengubah isi website.

const TOKO = {
  nomorWA: "62811355266",
  alamat: "",   // contoh: "Jl. Contoh No. 1, Nama Kota". Kosong = lokasi disembunyikan
  linkMaps: ""  // tempel link "Bagikan" dari Google Maps
};

// id       : harus unik, jangan diganti setelah dipakai
// kategori : "berat" atau "ringan"
// harga    : angka tanpa titik (15000). null = "Tanya harga"
// foto     : nama file di folder yang sama, contoh "nasi-goreng.jpg". "" = tanpa foto
const MENU = [
  { id: "nasi-goreng", kategori: "berat", nama: "Nasi Goreng Telur", harga: null, foto: "", desc: "Nasi goreng rumahan dengan telur mata sapi, gurihnya pas." },
  { id: "nasi-rendang", kategori: "berat", nama: "Nasi Rendang", harga: null, foto: "", desc: "Rendang empuk bumbu medok, teman nasi paling mantap." },
  { id: "sate-ayam", kategori: "berat", nama: "Sate Ayam", harga: null, foto: "", desc: "Sate ayam bakar bumbu kacang, dibakar dadakan." },
  { id: "mie-bakso", kategori: "berat", nama: "Mie Bakso", harga: null, foto: "", desc: "Mie bakso kuah kaldu hangat, baksonya kenyal." },
  { id: "gado-gado", kategori: "berat", nama: "Gado-Gado", harga: null, foto: "", desc: "Sayuran segar siram bumbu kacang, sehat dan ngenyangin." },
  { id: "gorengan", kategori: "ringan", nama: "Gorengan Tempe & Bakwan", harga: null, foto: "", desc: "Gorengan renyah buat camilan atau lauk tambahan." },
  { id: "pisang-goreng", kategori: "ringan", nama: "Pisang Goreng", harga: null, foto: "", desc: "Pisang goreng manis legit, enak dimakan hangat-hangat." },
  { id: "risoles", kategori: "ringan", nama: "Risoles", harga: null, foto: "", desc: "Risoles kulit lembut isi sayur, gurih di setiap gigitan." },
  { id: "klepon", kategori: "ringan", nama: "Klepon", harga: null, foto: "", desc: "Klepon gula merah lumer, taburan kelapanya melimpah." },
  { id: "keripik", kategori: "ringan", nama: "Keripik & Kerupuk", harga: null, foto: "", desc: "Camilan renyah buat stok di rumah, awet dan gurih." }
];
