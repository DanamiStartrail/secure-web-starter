# Secure Web Starter

Boilerplate kerangka kerja Express.js dengan konfigurasi *security baseline* bawaan untuk memitigasi celah keamanan umum berdasarkan **OWASP Top 10** sejak fase pengembangan awal.

## Cakupan Kontrol Keamanan (Security Baseline)

- [x] **HTTP Security Headers (`middlewares/securityHeaders.js`):** Implementasi `Content-Security-Policy` (CSP), `Strict-Transport-Security` (HSTS), dan `X-Frame-Options` untuk mencegah XSS dan *clickjacking*.
- [x] **A07 - Authentication & Session Management (`src/password.js`, `middlewares/rateLimiter.js`, `config/session.js`):** *Password hashing* menggunakan bcryptjs (cost 12), *rate limiting* pada *endpoint* login, serta perlindungan *cookie* sesi (`HttpOnly`, `Secure`, `SameSite=Strict`).
- [x] **A01 - Broken Access Control (`middlewares/ownershipCheck.js`):** Validasi kepemilikan objek (*object ownership check*) di sisi *backend* untuk mencegah celah IDOR.
- [x] **A03 - Injection (`middlewares/validateInput.js`):** Validasi skema input ketat berbasis Zod untuk mencegah *injection* dan *mass assignment*.

## Struktur Direktori

```text
├── config/        # Konfigurasi sesi, environment, dan kebijakan keamanan
├── docs/          # Dokumentasi verifikasi dan checklist pengujian keamanan
├── middlewares/   # Security headers, rate-limiter, validasi input, dan anti-IDOR
└── src/           # Logika utama aplikasi dan utilitas autentikasi
