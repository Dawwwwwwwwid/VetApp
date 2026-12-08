import { randomBytes, scrypt, timingSafeEqual, createHash } from 'node:crypto';
import { promisify } from 'node:util';
import type { AstroCookies } from 'astro';
import { db, User, Session, Owner, eq } from 'astro:db';

const scryptAsync = promisify(scrypt) as (password: string, salt: Buffer, keylen: number) => Promise<Buffer>;

export const SESSION_COOKIE = 'petnest_session';
const SESSION_DAYS = 30;

// ===== Passwords =====

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const hash = await scryptAsync(password, salt, 64);
  return `${salt.toString('hex')}:${hash.toString('hex')}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [saltHex, hashHex] = stored.split(':');
  if (!saltHex || !hashHex) return false;
  const expected = Buffer.from(hashHex, 'hex');
  const actual = await scryptAsync(password, Buffer.from(saltHex, 'hex'), expected.length);
  return timingSafeEqual(actual, expected);
}

// ===== Sessions =====

const hashToken = (token: string) => createHash('sha256').update(token).digest('hex');

export async function createSession(userId: number, cookies: AstroCookies) {
  const token = randomBytes(32).toString('base64url');
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await db.insert(Session).values({ id: hashToken(token), userId, expiresAt });
  cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: import.meta.env.PROD,
    path: '/',
    expires: expiresAt,
  });
}

export async function deleteSession(cookies: AstroCookies) {
  const token = cookies.get(SESSION_COOKIE)?.value;
  if (token) await db.delete(Session).where(eq(Session.id, hashToken(token)));
  cookies.delete(SESSION_COOKIE, { path: '/' });
}

export type CurrentUser = {
  id: number;
  role: string;
  name: string | null;
  address: string | null;
  email: string;
};

/** Looks up the logged-in user from the session cookie, or returns null. */
export async function getCurrentUser(cookies: AstroCookies): Promise<CurrentUser | null> {
  const token = cookies.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const [row] = await db
    .select({
      id: User.id,
      role: User.role,
      expiresAt: Session.expiresAt,
      name: Owner.name,
      address: Owner.address,
      email: User.email,
    })
    .from(Session)
    .innerJoin(User, eq(Session.userId, User.id))
    .leftJoin(Owner, eq(Owner.userId, User.id))
    .where(eq(Session.id, hashToken(token)));

  if (!row) return null;
  if (row.expiresAt.getTime() < Date.now()) {
    await deleteSession(cookies);
    return null;
  }
  const { expiresAt, ...user } = row;
  return user;
}
