// scripts/run-sql.js — schema/seed calistirmak icin kucuk yardimci
// Kullanim: node scripts/run-sql.js schema.sql
const fs = require("fs");
const path = require("path");
const { Pool } = require("pg");

function loadEnv() {
  const p = path.join(__dirname, "..", ".env.local");
  if (!fs.existsSync(p)) return;
  for (const line of fs.readFileSync(p, "utf8").split("\n")) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const i = t.indexOf("=");
    if (i > 0) process.env[t.slice(0, i).trim()] ||= t.slice(i + 1).trim().replace(/^"|"$/g, "");
  }
}

(async () => {
  loadEnv();
  const file = process.argv[2];
  if (!file) {
    console.error("Kullanim: node scripts/run-sql.js <schema.sql|seed.sql>");
    process.exit(1);
  }
  const sql = fs.readFileSync(path.join(__dirname, "..", file), "utf8");
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_URL.includes("sslmode=require")
      ? { rejectUnauthorized: false }
      : undefined,
  });
  try {
    await pool.query(sql);
    console.log(`${file} basariyla calistirildi.`);
  } catch (e) {
    console.error("SQL hatasi:", e.message);
    process.exit(1);
  } finally {
    await pool.end();
  }
})();
