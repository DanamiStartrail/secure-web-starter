# Secure Web Starter

Boilerplate kerangka kerja web dengan konfigurasi _security baseline_ bawaan untuk memitigasi celah keamanan umum berdasarkan **OWASP Top 10** sejak fase pengembangan awal.

## Cakupan Kontrol Keamanan (Security Baseline)

- [ ] **HTTP Security Headers:** Implementasi `Content-Security-Policy` (CSP), `Strict-Transport-Security` (HSTS), dan `X-Frame-Options` untuk mencegah XSS dan _clickjacking_.
- [ ] **A07 - Authentication & Session Management:** _Password hashing_ menggunakan Argon2id/bcrypt, _rate limiting_ pada _endpoint_ login, serta perlindungan _cookie_ sesi (`HttpOnly`, `Secure`, `SameSite=Strict`).
- [ ] **A01 - Broken Access Control:** Validasi kepemilikan objek (_object ownership check_) di sisi _backend_ untuk mencegah celah IDOR.
- [ ] **A03 - Injection:** Validasi skema input ketat dan penggunaan _parameterized queries_ / ORM.

## Struktur Direktori

```text
├── config/        # Konfigurasi sesi, environment, dan kebijakan keamanan
├── docs/          # Dokumentasi verifikasi dan checklist pengujian keamanan
├── middlewares/   # Security headers, rate-limiter, dan validasi akses (anti-IDOR)
└── src/           # Logika utama aplikasi dan utilitas autentikasi
```
