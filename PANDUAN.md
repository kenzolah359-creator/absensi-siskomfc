# Panduan SiskomFc Agent: web sendiri + APK (semua dari HP)

Isi paket: index.html, config.js, manifest.json, sw.js, icon-192.png, icon-512.png.

## Tahap 1: Firestore (database)
1. Chrome > console.firebase.google.com > buka project absensi-siskomfc.
2. Build > Firestore Database > Create database > lokasi Jakarta (asia-southeast2) > Production mode > Create.
3. Tab Rules, hapus isinya, tempel ini lalu Publish:

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{col}/{id} {
      allow read, write: if col in ['members','attendance','chat','settings','pengumuman'];
    }
  }
}

## Tahap 2: Ambil config
Project settings (ikon gerigi) > General > Your apps > ikon web </> > daftarkan app (nama bebas) > salin isi firebaseConfig.

## Tahap 3: Upload ke GitHub
1. Daftar di github.com, buat repository baru: absensi-siskomfc (Public).
2. Add file > Upload files > pilih SEMUA file hasil ekstrak zip > Commit changes.

## Tahap 4: Isi config
Di repository, ketuk config.js > ikon pensil (Edit) > ganti semua ISI_DI_SINI dengan data Tahap 2 > Commit changes.

## Tahap 5: Aktifkan web
Settings > Pages > Source: Deploy from a branch > Branch: main, folder / (root) > Save.
Tunggu 1-2 menit. Link: https://NAMAANDA.github.io/absensi-siskomfc/
Dua owner dibuat otomatis saat halaman pertama dibuka: KELVIANSAH dan RIA RAMADHANI, password 123456 (segera ganti).

## Tahap 6: APK
1. Buka pwabuilder.com > tempel link Tahap 5 > Start.
2. Package for stores > Android > Generate. Unduh zip, di dalamnya ada file .apk.
3. Bagikan APK. Penerima mengizinkan pasang dari sumber tak dikenal.
Tanpa APK: buka link di Chrome > titik tiga > Tambahkan ke layar utama.
