const helmet = require('helmet');

/**
 * Middleware HTTP Security Headers (OWASP Security Baseline)
 * - CSP: Membatasi sumber eksekusi skrip & aset untuk mitigasi XSS
 * - HSTS: Memaksa koneksi HTTPS selama 1 tahun untuk mitigasi MITM
 * - X-Frame-Options: Memblokir rendering dalam iframe untuk mitigasi Clickjacking
 */
const securityHeaders = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'"],
      imgSrc: ["'self'", 'data:'],
      objectSrc: ["'none'"],
      upgradeInsecureRequests: [],
    },
  },
  strictTransportSecurity: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true,
  },
  frameguard: {
    action: 'deny',
  },
  hidePoweredBy: true,
});

module.exports = securityHeaders;
