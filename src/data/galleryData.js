/**
 * Configuration Data Galeri Foto
 * 
 * CARA MENAMBAH / MENGUBAH FOTO:
 * 1. Simpan file foto Anda di dalam folder: public/images/gallery/
 *    Contoh: public/images/gallery/nama_foto.png
 * 2. Tambahkan entri baru pada daftar `galleryItems` di bawah ini, 
 *    isi `filename` sesuai nama file foto tersebut.
 */

export const galleryItems = [
  {
    id: 'gallery-1',
    filename: 'Tahap 1.png',
    title: 'Tahap 1: Mengisi Peserta & Panitia',
    description: 'Langkah pertama pemesanan, yaitu menginput data serta jumlah peserta dan panitia pelatihan.',
    category: 'Tahap 1 Pemesanan'
  },
  {
    id: 'gallery-2',
    filename: 'Tahap 2.png',
    title: 'Tahap 2: Pilih Rentang Tanggal',
    description: 'Menentukan jadwal pelaksanaan pelatihan dengan memilih rentang tanggal mulai hingga selesai.',
    category: 'Tahap 2 Pemesanan'
  },
  {
    id: 'gallery-3',
    filename: 'tahap 3.png',
    title: 'Tahap 3: Pilih Ruangan Tersedia',
    description: 'Memilih fasilitas atau ruang pelatihan yang statusnya tersedia pada rentang waktu yang dipilih.',
    category: 'Tahap 3 Pemesanan'
  },
  {
    id: 'gallery-4',
    filename: 'tahap 4.png',
    title: 'Tahap 4: Isi Detail Pemesanan',
    description: 'Mengisi rincian kebutuhan seperti perlengkapan fasilitas, konsumsi, dan catatan khusus acara.',
    category: 'Tahap 4 Pemesanan'
  },
  {
    id: 'gallery-5',
    filename: 'Tahap 5.png',
    title: 'Tahap 5: Review & Konfirmasi Pemesanan',
    description: 'Memeriksa kembali seluruh rangkuman informasi reservasi sebelum diajukan untuk proses approval.',
    category: 'Tahap 5 Pemesanan'
  },
  {
    id: 'gallery-6',
    filename: 'pesanan masuk ke dashboard admin.png',
    title: 'Pesanan Masuk ke Dashboard Admin',
    description: 'Tampilan notifikasi dan daftar pengajuan reservasi baru yang masuk secara langsung ke panel dashboard admin untuk diverifikasi.',
    category: 'Dashboard Admin'
  }
];
