# ABSOLUTE LIFE — Android build lewat HP

## Cara membuat APK tanpa komputer
1. Buat akun GitHub di https://github.com (gratis).
2. Di GitHub, buat repository baru bernama `absolute-life`, pilih **Private**.
3. Unduh dan ekstrak ZIP proyek ini di HP menggunakan aplikasi pengelola arsip.
4. Upload semua isi folder proyek ke repository GitHub. Pastikan folder `.github/workflows` ikut ter-upload.
5. Buka tab **Actions** pada repository.
6. Pilih workflow **Build ABSOLUTE LIFE APK**, lalu tekan **Run workflow**.
7. Tunggu sampai proses build selesai dengan tanda centang hijau.
8. Buka hasil run tersebut, cari bagian **Artifacts**, lalu unduh `absolute-life-debug-apk`.
9. Ekstrak file ZIP artefak dan pasang `app-debug.apk` di Android.

## Catatan
- Build dijalankan oleh GitHub Actions di cloud, bukan di HP.
- APK debug cocok untuk uji coba pribadi. Belum merupakan APK release yang ditandatangani untuk distribusi publik.
- Jangan pernah mengunggah password, token, atau kunci penandatanganan ke repository.
- Proyek memakai Capacitor 7, Node.js 20, dan Java 21.
