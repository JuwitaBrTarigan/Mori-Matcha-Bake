// 1. FITUR FILTER KATEGORI PRODUK
const tombolFilter = document.querySelectorAll('.filter-btn');
const kartuProduk = document.querySelectorAll('.produk-card');

tombolFilter.forEach(function (tombol) {
  tombol.addEventListener('click', function () {
    tombolFilter.forEach(function (btn) {
      btn.classList.remove('active');
    });
    this.classList.add('active');

    const kategoriDipilih = this.getAttribute('data-kategori');

    kartuProduk.forEach(function (kartu) {
      const kategoriProduk = kartu.getAttribute('data-kategori');

      if (kategoriDipilih === 'semua' || kategoriDipilih === kategoriProduk) {
        kartu.style.display = 'flex';
      } else {
        kartu.style.display = 'none';
      }
    });
  });
});

// 2. FITUR KLIK GAMBAR / KARTU MENU -> POP-UP PEMESANAN
const modal = document.getElementById('modal-pesan');
const tombolTutup = document.querySelector('.tutup-modal');
const modalGambar = document.getElementById('modal-gambar');
const modalNama = document.getElementById('modal-nama');
const modalHarga = document.getElementById('modal-harga');
const modalDeskripsi = document.getElementById('modal-deskripsi');
const inputPemesan = document.getElementById('input-pemesan');
const inputJumlah = document.getElementById('input-jumlah');
const inputCatatan = document.getElementById('input-catatan');
const modalTotal = document.getElementById('modal-total');
const btnKonfirmasi = document.getElementById('btn-konfirmasi-pesan');

let hargaSatuanAktif = 0;
let namaProdukAktif = '';

function formatRupiah(angka) {
  return 'Rp ' + angka.toLocaleString('id-ID');
}

function hitungTotal() {
  const jumlah = parseInt(inputJumlah.value) || 1;
  const total = hargaSatuanAktif * jumlah;
  modalTotal.textContent = formatRupiah(total);
}

// Buka pop-up saat gambar atau kartu produk diklik
kartuProduk.forEach(function (kartu) {
  kartu.addEventListener('click', function () {
    namaProdukAktif = this.getAttribute('data-nama');
    hargaSatuanAktif = parseInt(this.getAttribute('data-harga'));
    const deskripsi = this.getAttribute('data-deskripsi');
    const gambar = this.getAttribute('data-gambar');

    modalNama.textContent = namaProdukAktif;
    modalHarga.textContent = formatRupiah(hargaSatuanAktif);
    modalDeskripsi.textContent = deskripsi;
    modalGambar.src = gambar;

    inputPemesan.value = '';
    inputJumlah.value = 1;
    inputCatatan.value = '';
    hitungTotal();

    modal.style.display = 'flex';
  });
});

// Hitung ulang total otomatis saat jumlah diubah
inputJumlah.addEventListener('input', hitungTotal);

// Tutup pop-up saat tombol X atau area luar diklik
tombolTutup.addEventListener('click', function () {
  modal.style.display = 'none';
});

window.addEventListener('click', function (event) {
  if (event.target === modal) {
    modal.style.display = 'none';
  }
});

// Konfirmasi pesanan langsung di pop-up
btnKonfirmasi.addEventListener('click', function () {
  const namaPemesan = inputPemesan.value.trim() || 'Pelanggan';
  const jumlah = parseInt(inputJumlah.value) || 1;
  const total = formatRupiah(hargaSatuanAktif * jumlah);
  const catatan = inputCatatan.value.trim() || 'Tidak ada';

  alert(
    `Terima kasih, ${namaPemesan}! Pesanan berhasil dicatat:\n\n` +
    `• Menu: ${namaProdukAktif}\n` +
    `• Jumlah: ${jumlah} pcs\n` +
    `• Catatan: ${catatan}\n` +
    `• Total Bayar: ${total}\n\n` +
    `Pesanan kamu sedang disiapkan oleh Mori Matcha & Bake!`
  );

  modal.style.display = 'none';
});