/**
 * Middleware Validasi Kepemilikan Objek / Anti-IDOR (OWASP A01 - Broken Access Control)
 * Memastikan user yang terautentikasi hanya dapat mengakses atau mengubah data miliknya,
 * bukan sekadar mengandalkan pembatasan tampilan di sisi antarmuka (UI).
 *
 * @param {Function} getResourceOwnerId - Fungsi async (req) => ownerId dari database
 */
function requireOwnership(getResourceOwnerId) {
  return async (req, res, next) => {
    try {
      if (!req.user || !req.user.id) {
        return res.status(401).json({
          status: 'error',
          message: 'Autentikasi diperlukan untuk mengakses resource ini.',
        });
      }

      const ownerId = await getResourceOwnerId(req);

      // Kembalikan 404 jika data tidak ada untuk mencegah enumerasi ID
      if (!ownerId) {
        return res.status(404).json({
          status: 'error',
          message: 'Resource tidak ditemukan.',
        });
      }

      // Validasi kepemilikan secara ketat di sisi server
      if (String(ownerId) !== String(req.user.id)) {
        return res.status(403).json({
          status: 'error',
          message: 'Akses ditolak: Anda tidak memiliki izin atas resource ini.',
        });
      }

      return next();
    } catch (err) {
      return next(err);
    }
  };
}

module.exports = {
  requireOwnership,
};
