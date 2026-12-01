# Security Verification Checklist

Panduan pengujian mandiri (*self-assessment*) untuk memverifikasi bahwa seluruh kontrol keamanan pada `secure-web-starter` berfungsi sebelum *deployment*.

## 1. Audit Dependensi (Supply Chain)
Jalankan pemindaian kerentanan paket pihak ketiga dengan perintah `npm run audit:sec`.
- **Kriteria lulus:** Tidak ada kerentanan tingkat `high` atau `critical`.

## 2. Verifikasi HTTP Security Headers
Periksa *response headers* dari server lokal menggunakan `curl -I http://localhost:3000`:
- [ ] `Content-Security-Policy` terpasang dengan `default-src 'self'` dan `object-src 'none'`.
- [ ] `Strict-Transport-Security` aktif (`max-age=31536000; includeSubDomains; preload`).
- [ ] `X-Frame-Options` bernilai `DENY`.
- [ ] Header `X-Powered-By` tidak tampil (*hidden*).

## 3. Verifikasi Autentikasi & Sesi (OWASP A07)
- [ ] **Rate Limiting:** Kirim 6 kali permintaan `POST /login` dengan kredensial salah secara beruntun; permintaan ke-6 wajib diblokir dengan status HTTP `429 Too Many Requests`.
- [ ] **Cookie Flags:** Periksa header `Set-Cookie` setelah login berhasil; pastikan atribut `HttpOnly`, `SameSite=Strict`, dan `Secure` (di mode produksi) aktif.
- [ ] **Password Hashing:** Pastikan nilai yang tersimpan di database diawali prefix bcrypt (`$2a$` atau `$2b$`) dengan *cost factor* 12, bukan teks polos.

## 4. Verifikasi Kontrol Akses & Validasi Input (OWASP A01 & A03)
- [ ] **Anti-IDOR:** Akses endpoint resource milik `user_b` menggunakan token sesi `user_a`; server wajib merespons dengan HTTP `403 Forbidden` (atau `404 Not Found` jika ID tidak valid).
- [ ] **Schema Validation:** Kirim payload dengan format email tidak valid atau properti tambahan yang tidak terdaftar di skema; server wajib menolak dengan HTTP `400 Bad Request` dan membuang properti liar tersebut.
