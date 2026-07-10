import crypto from "node:crypto";

const iterations = 120000;
const keyLength = 32;
const digest = "sha256";

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(password, salt, iterations, keyLength, digest).toString("hex");
  return `pbkdf2_${digest}$${iterations}$${salt}$${hash}`;
}

export function verifyPassword(password, storedHash) {
  const [algorithm, rounds, salt, hash] = String(storedHash || "").split("$");
  if (algorithm !== `pbkdf2_${digest}` || !rounds || !salt || !hash) return false;

  const candidate = crypto
    .pbkdf2Sync(password, salt, Number(rounds), keyLength, digest)
    .toString("hex");

  return crypto.timingSafeEqual(Buffer.from(candidate, "hex"), Buffer.from(hash, "hex"));
}

export function createSessionToken() {
  return crypto.randomBytes(32).toString("base64url");
}

export function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export function parseCookies(cookieHeader = "") {
  return cookieHeader.split(";").reduce((cookies, part) => {
    const [rawKey, ...valueParts] = part.trim().split("=");
    if (!rawKey) return cookies;
    cookies[rawKey] = decodeURIComponent(valueParts.join("="));
    return cookies;
  }, {});
}

export function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export function slugify(value) {
  const cleaned = String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^\p{Letter}\p{Number}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
  return cleaned || `article-${Date.now()}`;
}
