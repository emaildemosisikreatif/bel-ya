const $ = (s) => document.querySelector(s);
const KUNCI = "belya_keranjang_v2";
const rupiah = (n) => "Rp " + n.toLocaleString("id-ID");
const cari = (id) => MENU.find((m) => m.id === id);
const linkWA = (teks) => `https://wa.me/${TOKO.nomorWA}?text=${encodeURIComponent(teks)}`;

// Elemen dibuat lewat DOM supaya teks menu tidak pernah dibaca sebagai HTML
function el(tag, props = {}, ...anak) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...anak);
  return node;
}

function muatKeranjang() {
  try {
    const data = JSON.parse(localStorage.getItem(KUNCI)) || {};
    // Buang menu yang sudah tidak ada
    return Object.fromEntries(Object.entries(data).filter(([id, n]) => cari(id) && Number.isInteger(n) && n > 0));
  } catch {
    return {};
  }
}

let keranjang = muatKeranjang();

function ubah(id, delta) {
  keranjang[id] = (keranjang[id] || 0) + delta;
  if (keranjang[id] <= 0) delete keranjang[id];
  try { localStorage.setItem(KUNCI, JSON.stringify(keranjang)); } catch {}
  tampilKeranjang();
}

function tampilMenu(kategori = "semua") {
  const daftar = MENU.filter((m) => kategori === "semua" || m.kategori === kategori);
  $("#daftar-menu").replaceChildren(...daftar.map((m) => {
    const tombol = el("button", { className: "tambah", textContent: "Tambah" });
    tombol.setAttribute("aria-label", "Tambah " + m.nama);
    tombol.onclick = () => { ubah(m.id, 1); toast(m.nama + " masuk keranjang"); };

    const kartu = el("article", { className: "kartu" });
    if (m.foto) kartu.append(el("img", { src: m.foto, alt: m.nama, loading: "lazy" }));
    kartu.append(el("div", { className: "kartu-isi" },
      el("h3", { textContent: m.nama }),
      el("p", { textContent: m.desc }),
      el("div", { className: "kartu-bawah" },
        el("span", { className: "harga", textContent: m.harga ? rupiah(m.harga) : "Tanya harga" }),
        tombol)));
    return kartu;
  }));
}

function hitungTotal() {
  let total = 0, belumAdaHarga = false;
  for (const [id, n] of Object.entries(keranjang)) {
    const { harga } = cari(id);
    if (harga) total += harga * n; else belumAdaHarga = true;
  }
  if (!belumAdaHarga) return rupiah(total);
  return total ? rupiah(total) + " + menu tanya harga" : "Dikonfirmasi via WA";
}

function tampilKeranjang() {
  const isi = Object.entries(keranjang);
  $("#jumlah").textContent = isi.reduce((a, [, n]) => a + n, 0);
  $("#total").textContent = isi.length ? hitungTotal() : rupiah(0);
  $("#kirim").disabled = !isi.length;

  if (!isi.length) {
    $("#isi-keranjang").replaceChildren(el("p", { className: "kosong", textContent: "Keranjang masih kosong." }));
    return;
  }

  $("#isi-keranjang").replaceChildren(...isi.map(([id, n]) => {
    const m = cari(id);
    const kurang = el("button", { type: "button", textContent: "−" });
    const lebih = el("button", { type: "button", textContent: "+" });
    kurang.setAttribute("aria-label", "Kurangi " + m.nama);
    lebih.setAttribute("aria-label", "Tambah " + m.nama);
    kurang.onclick = () => ubah(id, -1);
    lebih.onclick = () => ubah(id, 1);
    return el("div", { className: "baris" },
      el("div", {},
        el("strong", { textContent: m.nama }),
        el("small", { textContent: m.harga ? rupiah(m.harga * n) : "Tanya harga" })),
      el("div", { className: "qty" }, kurang, el("span", { textContent: n }), lebih));
  }));
}

let waktuToast;
function toast(teks) {
  const t = $("#toast");
  t.textContent = teks;
  t.classList.add("muncul");
  clearTimeout(waktuToast);
  waktuToast = setTimeout(() => t.classList.remove("muncul"), 2000);
}

// Filter
$("#filter").onclick = (e) => {
  const tombol = e.target.closest("button");
  if (!tombol) return;
  for (const b of $("#filter").children) b.setAttribute("aria-pressed", b === tombol);
  tampilMenu(tombol.dataset.kategori);
};

// Navigasi HP
function aturNav(buka) {
  $("#nav").classList.toggle("terbuka", buka);
  $("#tombol-nav").setAttribute("aria-expanded", buka);
}
$("#tombol-nav").onclick = () => aturNav(!$("#nav").classList.contains("terbuka"));
$("#nav").onclick = () => aturNav(false);

// Keranjang & checkout
$("#buka-keranjang").onclick = () => $("#keranjang").showModal();
$("#tutup-keranjang").onclick = () => $("#keranjang").close();

$("#form-order").onsubmit = (e) => {
  e.preventDefault();
  const isi = Object.entries(keranjang);
  if (!isi.length) return;

  const data = new FormData(e.target);
  const nama = data.get("nama").trim();
  const alamat = data.get("alamat").trim();
  const catatan = data.get("catatan").trim();
  if (!nama || !alamat) return toast("Isi nama dan alamat dulu ya");

  const baris = isi.map(([id, n], i) => {
    const m = cari(id);
    return `${i + 1}. ${m.nama} x${n}` + (m.harga ? ` = ${rupiah(m.harga * n)}` : " (tanya harga)");
  });
  const pesan = [
    "Halo Bel!-Ya, saya mau order:", "",
    ...baris, "",
    "Total: " + hitungTotal(),
    "Nama: " + nama,
    "Alamat/Ambil: " + alamat,
    ...(catatan ? ["Catatan: " + catatan] : [])
  ].join("\n");

  window.open(linkWA(pesan), "_blank", "noopener");
};

// Link WhatsApp & lokasi
for (const a of document.querySelectorAll("[data-wa]")) {
  a.href = linkWA("Halo Bel!-Ya, saya mau order");
  a.target = "_blank";
  a.rel = "noopener";
}
if (TOKO.alamat && TOKO.linkMaps) {
  $("#alamat-teks").textContent = TOKO.alamat;
  $("#link-maps").href = TOKO.linkMaps;
  $("#info-lokasi").hidden = false;
}

tampilMenu();
tampilKeranjang();
