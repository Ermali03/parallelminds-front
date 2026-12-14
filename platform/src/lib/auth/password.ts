// Pure Node crypto, no framework imports: also used by the CLI scripts in /scripts.
import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

type ScryptOptions = { N: number; r: number; p: number; maxmem: number };
const scrypt = promisify(scryptCallback) as (password: string, salt: Buffer, length: number, options: ScryptOptions) => Promise<Buffer>;

const N = 32768;
const R = 8;
const P = 1;
const KEY_LENGTH = 64;
const options = (n: number, r: number, p: number): ScryptOptions => ({ N: n, r, p, maxmem: 128 * n * r * 2 });

/** Stored as `scrypt$N$r$p$salt$hash` so the cost can be raised later without breaking old hashes. */
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const hash = await scrypt(password, salt, KEY_LENGTH, options(N, R, P));
  return ["scrypt", N, R, P, salt.toString("base64"), hash.toString("base64")].join("$");
}

// Verified when the email is unknown, so a wrong email and a wrong password take the same time.
const DUMMY_HASH = ["scrypt", N, R, P, Buffer.alloc(16).toString("base64"), Buffer.alloc(KEY_LENGTH).toString("base64")].join("$");

export async function verifyPassword(password: string, stored: string | null): Promise<boolean> {
  const [algorithm, n, r, p, salt, hash] = (stored ?? DUMMY_HASH).split("$");
  if (algorithm !== "scrypt" || !salt || !hash) return false;
  const expected = Buffer.from(hash, "base64");
  const actual = await scrypt(password, Buffer.from(salt, "base64"), expected.length, options(Number(n), Number(r), Number(p)));
  return stored !== null && timingSafeEqual(actual, expected);
}

// No 0/O or 1/l/I, so a generated password can be read out loud or typed from paper.
const ALPHABET = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";

/** 20 unbiased random characters in groups of five (about 115 bits), e.g. `Hk7mQ-p3XwZ-9rTbn-4FsYe`. */
export function generatePassword(): string {
  const chars: string[] = [];
  const limit = 256 - (256 % ALPHABET.length);
  while (chars.length < 20) {
    for (const byte of randomBytes(32)) {
      if (byte < limit && chars.length < 20) chars.push(ALPHABET[byte % ALPHABET.length]);
    }
  }
  return chars.join("").match(/.{5}/g)!.join("-");
}
