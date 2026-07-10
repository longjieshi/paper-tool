import mysql from "mysql2/promise";

const required = ["DB_HOST", "DB_USER", "DB_NAME"];

for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

export const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  namedPlaceholders: true,
  charset: "utf8mb4"
});

export async function query(sql, params = []) {
  const [rows] = await pool.execute(sql, params);
  return rows;
}

export async function getSettings() {
  const rows = await query("SELECT setting_key, setting_value FROM settings");
  const defaults = {
    site_title: "AI科研工具箱",
    site_subtitle: "科研写作、职称文章、本科毕设与 AI 工具导航",
    wechat_id: "WECHAT_ID_PLACEHOLDER",
    wechat_note: "添加微信领取 AI 写作工具清单、提示词模板和更新提醒。",
    site_notice: "本站分享知识、工具流程和检查方法，不提供代写、代投、包发表或结果承诺。"
  };

  return rows.reduce((settings, row) => {
    settings[row.setting_key] = row.setting_value;
    return settings;
  }, defaults);
}
