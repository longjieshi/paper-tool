import "dotenv/config";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { pool } from "../src/db.js";
import { hashPassword } from "../src/security.js";

const rl = readline.createInterface({ input, output });

const username = process.env.ADMIN_USERNAME || (await rl.question("Admin username: "));
const password = process.env.ADMIN_PASSWORD || (await rl.question("Admin password: "));

if (!username || !password || password.length < 8) {
  await rl.close();
  await pool.end();
  throw new Error("Admin username is required and password must be at least 8 characters.");
}

await pool.execute(
  `INSERT INTO admins (username, password_hash)
   VALUES (?, ?)
   ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash)`,
  [username.trim(), hashPassword(password)]
);

await rl.close();
await pool.end();
console.log(`Admin "${username.trim()}" is ready.`);
