const { z } = require('zod');

/**
 * Middleware Validasi Skema Input (OWASP A03 - Injection)
 * - Memvalidasi tipe data, panjang, dan format input sebelum masuk ke controller/database
 * - Membuang properti liar yang tidak didefinisikan di skema untuk mencegah Mass Assignment
 * - Menahan pesan error internal agar tidak membocorkan detail struktur sistem
 */
function validateBody(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const formattedErrors = result.error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      }));

      return res.status(400).json({
        status: 'error',
        message: 'Validasi input gagal.',
        errors: formattedErrors,
      });
    }

    // Ganti req.body dengan data bersih yang sudah lolos validasi & sanitasi
    req.body = result.data;
    return next();
  };
}

// Contoh skema siap pakai untuk autentikasi & parameter ID
const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Format email tidak valid').max(255),
  password: z.string().min(8, 'Password minimal 8 karakter').max(72),
});

const uuidParamSchema = z.object({
  id: z.string().uuid('Format ID resource harus berupa UUID valid'),
});

module.exports = {
  validateBody,
  loginSchema,
  uuidParamSchema,
};
