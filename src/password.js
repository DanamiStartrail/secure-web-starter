const bcrypt = require('bcryptjs');

const SALT_ROUNDS = 12;

/**
 * Utilitas Password Hashing (OWASP A07 - Authentication Failures)
 * - Menggunakan cost factor (salt rounds) 12 untuk memperlambat serangan brute-force
 * - Membatasi panjang input 72 byte untuk mencegah bcrypt truncation dan CPU DoS
 */
async function hashPassword(plainPassword) {
  if (typeof plainPassword !== 'string' || plainPassword.length < 8) {
    throw new Error('Password minimal harus terdiri dari 8 karakter');
  }
  if (Buffer.byteLength(plainPassword, 'utf8') > 72) {
    throw new Error('Password tidak boleh melebihi 72 byte');
  }

  const salt = await bcrypt.genSalt(SALT_ROUNDS);
  return bcrypt.hash(plainPassword, salt);
}

async function verifyPassword(plainPassword, hashedPassword) {
  if (!plainPassword || !hashedPassword) {
    return false;
  }
  return bcrypt.compare(plainPassword, hashedPassword);
}

module.exports = {
  hashPassword,
  verifyPassword,
};
