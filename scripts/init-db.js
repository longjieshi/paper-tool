import "dotenv/config";
import fs from "node:fs/promises";
import path from "node:path";
import mysql from "mysql2/promise";

const dbName = process.env.DB_NAME || "paper_business";

const connection = await mysql.createConnection({
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || process.env.MYSQL_ROOT_PASSWORD || "",
  multipleStatements: false
});

await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
await connection.query(`USE \`${dbName}\``);

const schemaPath = path.join(process.cwd(), "db", "schema.sql");
const schema = await fs.readFile(schemaPath, "utf8");
const statements = schema
  .split(/;\s*\n/g)
  .map((statement) => statement.trim())
  .filter(Boolean);

for (const statement of statements) {
  await connection.query(statement);
}

await connection.end();
console.log(`Database "${dbName}" is ready.`);
