// Isi dengan data dari Firebase Console:
// Project settings (ikon roda gigi) > General > Your apps > Web app (</>) > SDK setup and configuration > Config
// Ganti semua tulisan ISI_DI_SINI, tetap pakai tanda kutip "".
const firebaseConfig = {
  apiKey: "AIzaSyAcd16reGCzCooHM9oMbRvxgErmS6aBAis",
  authDomain: "absensi-siskomfc.firebaseapp.com",
  projectId: "absensi-siskomfc",
  storageBucket: "absensi-siskomfc.firebasestorage.app",
  messagingSenderId: "537937011519",
  appId: "1:537937011519:android:38806924b493d0c938e98a",
  // OPSIONAL, untuk notifikasi saat aplikasi tertutup (lihat PANDUAN.md bagian Notifikasi).
  // Project settings > Cloud Messaging > Web Push certificates > Generate key pair > salin "Key pair".
  // Kalau tidak dipakai, biarkan tulisan di bawah apa adanya.
  vapidKey: "BNFpohOSfHBG1txeGDKDnkhkBUY5IBmEmT_s8bRGNnhM_XVd0x6aUYnmoCGj2Il9G5IVvns3LxwPASHERr-23nE"
};
