/**
 * ✏️ UBAH DI SINI: nama kantor, ruangan, agen, jadwal, dan data contoh.
 * Semua yang tampil di kantor diambil dari file ini. Nama dan angka di bawah fiktif.
 */

import laporanAgen from './laporan.json';
import type { GayaId } from './gaya/daftar';

export const KANTOR = {
  nama: '[NAMA USAHA]',
  /** Baris kecil di bawah nama (mis. nama perusahaan). */
  subjudul: 'Biji kopi & kopi seduh',
};

/**
 * Gaya 3D kantor (lihat README, "Ganti gaya 3D"): 'asli' | 'clay' | 'felt' | 'voxel' | 'vinyl' | 'diorama' | 'kayu' |
 * 'stickman' | 'pulau' | 'toko' | 'menara' | 'taman' | 'gedung30' | 'hologram' | 'angkringan' | 'pecellele' | 'bakso'. Bisa ditimpa lewat ?gaya=<id> atau pemilih di layar.
 */
export const GAYA: GayaId = 'asli';
/** Tombol pemilih gaya di pojok kanan bawah. false = sembunyikan (mis. untuk video final). */
export const TAMPIL_PEMILIH_GAYA = true;

/** Empat ruangan dari kiri ke kanan, masing-masing 3,5 m. `warna` = lantai, `karpet` = karpet sekaligus warna baju divisi. */
export const RUANGAN = [
  { key: 'manajemen', label: 'Manajemen', x0: -7, x1: -3.5, warna: '#e8d3b8', karpet: '#7a3e22' },
  { key: 'penjualan', label: 'Penjualan', x0: -3.5, x1: 0, warna: '#f2e2c6', karpet: '#c9822b' },
  { key: 'produk', label: 'Produk Kopi', x0: 0, x1: 3.5, warna: '#e2e0c3', karpet: '#66853a' },
  { key: 'it', label: 'IT', x0: 3.5, x1: 7, warna: '#dfded6', karpet: '#2f7f8c' },
] as const;
export type RoomKey = (typeof RUANGAN)[number]['key'];

export interface Agen {
  key: string;
  nama: string;
  /** Tugasnya, satu baris. */
  tugas: string;
  ruang: RoomKey;
  /** Warna baju. */
  warna: string;
  /** Posisi meja (x kiri–kanan −7…7, z belakang–depan −3…3). */
  x: number;
  z: number;
}

/** Tiap ruangan: dua meja belakang (tengah ± 0,85) dan satu meja depan (tengah). */
const meja = (ruang: RoomKey, posisi: 'kiri' | 'kanan' | 'depan') => {
  const r = RUANGAN.find((x) => x.key === ruang)!;
  const tengah = (r.x0 + r.x1) / 2;
  return {
    ruang,
    warna: r.karpet,
    x: tengah + (posisi === 'kiri' ? -0.85 : posisi === 'kanan' ? 0.85 : 0),
    z: posisi === 'depan' ? 0.8 : -1.4,
  };
};

/** Dua belas agen, tiga per divisi. Nama fiktif. */
export const AGEN: Agen[] = [
  { key: 'ceo', nama: 'Bima', tugas: 'CEO', ...meja('manajemen', 'kiri') },
  { key: 'keuangan', nama: 'Ratna', tugas: 'Keuangan', ...meja('manajemen', 'kanan') },
  { key: 'hr', nama: 'Dewi', tugas: 'HR & Admin', ...meja('manajemen', 'depan') },
  { key: 'marketing', nama: 'Arif', tugas: 'Marketing', ...meja('penjualan', 'kiri') },
  { key: 'sales', nama: 'Sinta', tugas: 'Sales Biji Kopi (B2B)', ...meja('penjualan', 'kanan') },
  { key: 'cs', nama: 'Nadia', tugas: 'Customer Service Online', ...meja('penjualan', 'depan') },
  { key: 'greenbean', nama: 'Joko', tugas: 'Pengadaan Green Bean', ...meja('produk', 'kiri') },
  { key: 'roaster', nama: 'Wulan', tugas: 'Roaster & QC', ...meja('produk', 'kanan') },
  { key: 'barista', nama: 'Yoga', tugas: 'Kepala Barista', ...meja('produk', 'depan') },
  { key: 'web', nama: 'Fajar', tugas: 'Pengelola Web', ...meja('it', 'kiri') },
  { key: 'wifi', nama: 'Rizky', tugas: 'Pengelola Wi-Fi & Jaringan', ...meja('it', 'kanan') },
  { key: 'kasir', nama: 'Putri', tugas: 'IT Support Kasir', ...meja('it', 'depan') },
];

export type Aktivitas = 'kerja' | 'laporan' | 'belajar';

/** Jadwal kerja (WIB). `agen: '*'` = semua agen. `hari` 1 = Senin … 7 = Minggu. `menit` = lama tampil. */
export const JADWAL: { agen: string[] | '*'; mulai: string; menit: number; hari: number[]; aktivitas: Aktivitas; label: string }[] = [
  { agen: ['barista'], mulai: '07:30', menit: 30, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'cek stok kedai…' },
  { agen: ['greenbean'], mulai: '07:32', menit: 30, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'cek stok green bean…' },
  { agen: ['wifi'], mulai: '07:34', menit: 30, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'cek jaringan…' },
  { agen: ['web'], mulai: '07:36', menit: 30, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'cek web toko…' },
  { agen: ['roaster'], mulai: '07:40', menit: 40, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'roasting batch pagi…' },
  { agen: ['kasir'], mulai: '07:42', menit: 25, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'cek mesin kasir…' },
  { agen: ['cs'], mulai: '07:45', menit: 30, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'balas chat pelanggan…' },
  { agen: ['marketing'], mulai: '07:55', menit: 30, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'siapkan konten…' },
  { agen: ['sales'], mulai: '08:00', menit: 30, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'cek pesanan B2B…' },
  { agen: ['hr'], mulai: '08:02', menit: 25, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'cek jadwal shift…' },
  { agen: ['keuangan'], mulai: '08:08', menit: 30, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'cocokkan kas…' },
  { agen: ['ceo'], mulai: '08:20', menit: 24, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'baca ringkasan pagi…' },
  { agen: ['roaster'], mulai: '08:22', menit: 22, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'QC cupping…' },
  { agen: ['greenbean'], mulai: '10:00', menit: 45, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'hubungi pemasok…' },
  { agen: ['sales'], mulai: '10:30', menit: 60, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'follow up klien…' },
  { agen: ['barista'], mulai: '11:00', menit: 30, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'briefing barista…' },
  { agen: ['cs'], mulai: '13:00', menit: 60, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'balas chat pelanggan…' },
  { agen: ['kasir'], mulai: '14:00', menit: 30, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'backup data kasir…' },
  { agen: '*', mulai: '15:42', menit: 25, hari: [1, 2, 3, 4, 5], aktivitas: 'laporan', label: 'menulis laporan…' },
  { agen: '*', mulai: '20:00', menit: 120, hari: [1, 2, 3, 4, 5, 6, 7], aktivitas: 'belajar', label: 'belajar malam…' },
];

/** Jam kantor: di luar jadwal, agen "siap menerima perintah" (atau ngopi, lihat papan, ngobrol). */
export const JAM_KANTOR = { buka: '07:30', tutup: '18:00' };

export interface Laporan {
  /** Ringkasan hari ini (gelembung di atas kepala). */
  ringkasan?: string;
  /** Butir yang menunggu keputusanmu (tanda "!" dan Mission Board). */
  menunggu?: string[];
  /** Butir mendesak (mejanya berkedip). */
  mendesak?: string[];
  /** Angka hari ini (Mission Board). Jangan isi nominal uang kalau videonya mau dibagikan. */
  angka?: { label: string; nilai: string }[];
}

/**
 * Laporan hari ini per agen. Ini data contoh; untuk data asli, isi dari API/JSON agenmu (lihat README, "Sambungkan agen
 * asli").
 */
export const LAPORAN: Record<string, Laporan> = laporanAgen;

/** Timelapse: satu hari dalam tiga babak (detik = lama tiap babak di video). */
export const BABAK = [
  { dari: '07:28', sampai: '08:44', detik: 12, judul: 'Pagi · stok, roasting & cek sistem' },
  { dari: '15:36', sampai: '16:10', detik: 9, judul: 'Sore · laporan harian' },
  { dari: '19:52', sampai: '20:26', detik: 9, judul: 'Malam · belajar' },
];
