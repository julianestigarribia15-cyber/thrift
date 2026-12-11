// Verifica el ID token de Firebase (sin clave secreta: usa las claves públicas de Google).
// Variables de entorno en Netlify: FIREBASE_PROJECT_ID, ADMIN_EMAILS (emails separados por coma), ADMIN_KEY (clave de respaldo).
import { createRemoteJWKSet, jwtVerify } from 'jose';

const JWKS = createRemoteJWKSet(new URL('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'));

export async function usuario(req) {
  const pid = (process.env.FIREBASE_PROJECT_ID || '').trim().replace(/[^a-z0-9-]+$/i, ''), h = req.headers.get('authorization') || '';
  if (!pid || !h.startsWith('Bearer ')) return null;
  try {
    const { payload } = await jwtVerify(h.slice(7), JWKS, { issuer: 'https://securetoken.google.com/' + pid, audience: pid });
    const email = (payload.email || '').toLowerCase();
    const admins = (process.env.ADMIN_EMAILS || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
    return { uid: payload.sub, email, nombre: payload.name || '', admin: !!payload.email_verified && admins.includes(email) || (admins.includes(email) && payload.firebase?.sign_in_provider == 'google.com') };
  } catch { return null; }
}

// admin = usuario con email de administrador, o la clave ADMIN_KEY (respaldo)
export async function esAdmin(req, url, body) {
  const u = await usuario(req); if (u?.admin) return true;
  const clave = process.env.ADMIN_KEY, key = url.searchParams.get('key') || body?.key;
  return !!clave && key === clave;
}
