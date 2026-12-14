// Creates a team member (or resets an existing one) with a generated password, printed once.
//   pnpm user:create <email> "<full name>" [--admin]
// Resetting signs that person out everywhere.
import { generatePassword, hashPassword } from "../src/lib/auth/password.ts";
import { connect } from "./db.ts";

const args = process.argv.slice(2);
const role = args.includes("--admin") ? "admin" : "member";
const [email, ...nameParts] = args.filter((arg) => arg !== "--admin");
const name = nameParts.join(" ").trim();

if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !name) {
  console.error('Usage: pnpm user:create <email> "<full name>" [--admin]');
  process.exit(1);
}

const password = generatePassword();
const sql = connect();

const [user] = await sql<{ id: string; email: string; name: string; role: string }[]>`
  insert into users (email, name, role, password_hash)
  values (${email.toLowerCase()}, ${name}, ${role}, ${await hashPassword(password)})
  on conflict (email) do update
    set name = excluded.name, role = excluded.role, password_hash = excluded.password_hash,
        password_changed_at = now(), is_active = true
  returning id, email::text, name, role::text`;
await sql`update sessions set revoked_at = now() where user_id = ${user.id} and revoked_at is null`;
await sql.end();

console.log(`\n  ${user.name} (${user.role})\n  Email:    ${user.email}\n  Password: ${password}\n`);
console.log("Shown once and never stored readably. They can change it under Account after signing in.");
