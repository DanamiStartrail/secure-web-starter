const isProduction = process.env.NODE_ENV === 'production';

/**
 * Konfigurasi Keamanan Cookie Sesi (OWASP A07 - Authentication Failures)
 * - httpOnly: Memblokir akses cookie dari JavaScript (document.cookie) untuk mitigasi XSS
 * - secure: Mewajibkan transmisi cookie hanya lewat HTTPS pada lingkungan produksi
 * - sameSite: 'strict' menahan pengiriman cookie pada request lintas domain (mitigasi CSRF)
 */
const sessionCookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: 'strict',
  maxAge: 60 * 60 * 1000, // 1 jam
  path: '/',
};

function setAuthCookie(res, token) {
  const cookieName = isProduction ? '__Host-session_id' : 'session_id';
  res.cookie(cookieName, token, sessionCookieOptions);
}

function clearAuthCookie(res) {
  const cookieName = isProduction ? '__Host-session_id' : 'session_id';
  res.clearCookie(cookieName, {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'strict',
    path: '/',
  });
}

module.exports = {
  sessionCookieOptions,
  setAuthCookie,
  clearAuthCookie,
};
