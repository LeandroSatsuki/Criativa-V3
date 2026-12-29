import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const derive = promisify(scrypt);
const prefix = 'scrypt-v1:';

export async function encodeRegistryPassword(password: string) {
  const salt = randomBytes(16).toString('hex');
  const digest = await derive(password.trim().toLowerCase(), salt, 64) as Buffer;
  return prefix + salt + ':' + digest.toString('hex');
}

export async function matchesRegistryPassword(password: string, stored: string) {
  const input = password.trim().toLowerCase();
  if (!input || !stored) return false;
  if (!stored.startsWith(prefix)) return stored === input;
  const match = /^scrypt-v1:([a-f0-9]{32}):([a-f0-9]{128})$/.exec(stored);
  if (!match || input.length > 256) return false;
  const digest = await derive(input, match[1], 64) as Buffer;
  return timingSafeEqual(digest, Buffer.from(match[2], 'hex'));
}
