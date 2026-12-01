const rateLimit = require('express-rate-limit');

/**
 * Rate Limiter Khusus Autentikasi (OWASP A07 - Authentication Failures)
 * Membatasi maksimal 5 kali percobaan gagal per IP dalam jendela 15 menit
 * untuk mencegah serangan brute-force pada endpoint login/reset password.
 */
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 menit
  max: 5,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 'error',
    message: 'Terlalu banyak percobaan login gagal. Silakan coba lagi setelah 15 menit.',
  },
});

/**
 * Rate Limiter Umum untuk Seluruh Endpoint API
 * Mencegah abuse dan penyalahgunaan resource server.
 */
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 menit
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 'error',
    message: 'Batas permintaan tercapai. Silakan kurangi frekuensi request.',
  },
});

module.exports = {
  authLimiter,
  apiLimiter,
};
