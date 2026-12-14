// What makes a password acceptable. Pure, so the account form can show the same rules.

export const MIN_PASSWORD_LENGTH = 12;
const MAX_PASSWORD_LENGTH = 200;

const COMMON_WORDS = ["password", "passwort", "fjalekalim", "qwerty", "123456", "parallelminds", "admin", "letmein", "welcome"];

/** A reason the password is too weak, or null when it is acceptable. */
export function passwordProblem(password: string, personal: string[] = []): string | null {
  if (password.length < MIN_PASSWORD_LENGTH) return `Use at least ${MIN_PASSWORD_LENGTH} characters.`;
  if (password.length > MAX_PASSWORD_LENGTH) return `Use at most ${MAX_PASSWORD_LENGTH} characters.`;
  const plain = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (COMMON_WORDS.some((word) => plain(password).includes(word))) return "Too easy to guess: avoid common words.";
  if (personal.some((part) => plain(part).length >= 3 && plain(password).includes(plain(part)))) return "Do not use your name or email.";
  if (new Set(password).size < 6) return "Too simple: use more different characters.";
  return null;
}
