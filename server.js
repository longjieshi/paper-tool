import "dotenv/config";
import express from "express";
import { getSettings, pool, query } from "./src/db.js";
import {
  createSessionToken,
  hashToken,
  parseCookies,
  slugify,
  verifyPassword
} from "./src/security.js";
import {
  renderContent,
  renderDashboard,
  renderErrorPage,
  renderHome,
  renderLeads,
  renderLogin
} from "./src/views.js";

const app = express();
const port = Number(process.env.PORT || 3000);
const cookieName = process.env.SESSION_COOKIE || "paper_session";
const sessionDays = Number(process.env.SESSION_DAYS || 7);

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use("/assets", express.static("assets", { maxAge: "1h" }));

app.use(async (req, res, next) => {
  try {
    const cookies = parseCookies(req.headers.cookie);
    const token = cookies[cookieName];

    if (!token) return next();

    const rows = await query(
      `SELECT admins.id, admins.username
       FROM admin_sessions
       JOIN admins ON admins.id = admin_sessions.admin_id
       WHERE admin_sessions.token_hash = ? AND admin_sessions.expires_at > NOW()
       LIMIT 1`,
      [hashToken(token)]
    );

    if (rows[0]) req.admin = rows[0];
    return next();
  } catch (error) {
    return next(error);
  }
});

function requireAdmin(req, res, next) {
  if (!req.admin) return res.redirect("/admin/login");
  return next();
}

app.get("/", async (req, res, next) => {
  try {
    const [settings, tools, articles] = await Promise.all([
      getSettings(),
      query("SELECT * FROM tools WHERE status = 'published' ORDER BY sort_order ASC, id DESC LIMIT 12"),
      query("SELECT * FROM articles WHERE status = 'published' ORDER BY sort_order ASC, published_at DESC LIMIT 9")
    ]);

    res.send(renderHome({ settings, tools, articles, sent: req.query.sent === "1" }));
  } catch (error) {
    next(error);
  }
});

app.post("/api/leads", async (req, res, next) => {
  try {
    const { name, phone, wechat, email, identity_label, need_scene, message } = req.body;
    const wantsJson = String(req.headers.accept || "").includes("application/json");

    if (!name || (!phone && !wechat && !email)) {
      if (wantsJson) return res.status(400).json({ ok: false, message: "请至少填写称呼和一种联系方式。" });
      return res.redirect("/?sent=0#contact");
    }

    await pool.execute(
      `INSERT INTO leads (name, phone, wechat, email, identity_label, need_scene, message, source)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'website')`,
      [
        String(name).trim().slice(0, 80),
        String(phone || "").trim().slice(0, 40) || null,
        String(wechat || "").trim().slice(0, 80) || null,
        String(email || "").trim().slice(0, 120) || null,
        String(identity_label || "").trim().slice(0, 120) || null,
        String(need_scene || "").trim().slice(0, 120) || null,
        String(message || "").trim().slice(0, 1000) || null
      ]
    );

    if (wantsJson) return res.json({ ok: true });
    return res.redirect("/?sent=1#contact");
  } catch (error) {
    return next(error);
  }
});

app.get("/admin/login", (req, res) => {
  if (req.admin) return res.redirect("/admin");
  return res.send(renderLogin({}));
});

app.post("/admin/login", async (req, res, next) => {
  try {
    const rows = await query("SELECT id, username, password_hash FROM admins WHERE username = ? LIMIT 1", [
      req.body.username
    ]);
    const admin = rows[0];

    if (!admin || !verifyPassword(req.body.password || "", admin.password_hash)) {
      return res.status(401).send(renderLogin({ error: "用户名或密码不正确。" }));
    }

    const token = createSessionToken();
    const expires = new Date(Date.now() + sessionDays * 24 * 60 * 60 * 1000);

    await pool.execute(
      "INSERT INTO admin_sessions (admin_id, token_hash, expires_at) VALUES (?, ?, ?)",
      [admin.id, hashToken(token), expires]
    );
    await pool.execute("UPDATE admins SET last_login_at = NOW() WHERE id = ?", [admin.id]);

    res.cookie(cookieName, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: req.secure || req.headers["x-forwarded-proto"] === "https",
      maxAge: sessionDays * 24 * 60 * 60 * 1000
    });
    return res.redirect("/admin");
  } catch (error) {
    return next(error);
  }
});

app.post("/admin/logout", async (req, res, next) => {
  try {
    const token = parseCookies(req.headers.cookie)[cookieName];
    if (token) await pool.execute("DELETE FROM admin_sessions WHERE token_hash = ?", [hashToken(token)]);
    res.clearCookie(cookieName);
    return res.redirect("/admin/login");
  } catch (error) {
    return next(error);
  }
});

app.get("/admin", requireAdmin, async (req, res, next) => {
  try {
    const [[leadCount], [toolCount], [articleCount], leads] = await Promise.all([
      query("SELECT COUNT(*) AS total FROM leads"),
      query("SELECT COUNT(*) AS total FROM tools"),
      query("SELECT COUNT(*) AS total FROM articles"),
      query("SELECT * FROM leads ORDER BY created_at DESC LIMIT 8")
    ]);

    res.send(renderDashboard({
      admin: req.admin,
      counts: {
        leads: leadCount.total,
        tools: toolCount.total,
        articles: articleCount.total
      },
      leads
    }));
  } catch (error) {
    next(error);
  }
});

app.get("/admin/leads", requireAdmin, async (req, res, next) => {
  try {
    const leads = await query("SELECT * FROM leads ORDER BY created_at DESC LIMIT 200");
    res.send(renderLeads({ admin: req.admin, leads }));
  } catch (error) {
    next(error);
  }
});

app.get("/admin/content", requireAdmin, async (req, res, next) => {
  try {
    const [settings, tools, articles] = await Promise.all([
      getSettings(),
      query("SELECT * FROM tools ORDER BY sort_order ASC, id DESC"),
      query("SELECT * FROM articles ORDER BY sort_order ASC, id DESC")
    ]);
    res.send(renderContent({ admin: req.admin, settings, tools, articles, message: req.query.saved ? "已保存。" : "" }));
  } catch (error) {
    next(error);
  }
});

app.post("/admin/settings", requireAdmin, async (req, res, next) => {
  try {
    const allowed = ["wechat_id", "wechat_note", "site_notice"];
    for (const key of allowed) {
      await pool.execute(
        `INSERT INTO settings (setting_key, setting_value)
         VALUES (?, ?)
         ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
        [key, String(req.body[key] || "").trim()]
      );
    }
    res.redirect("/admin/content?saved=1");
  } catch (error) {
    next(error);
  }
});

app.post("/admin/tools", requireAdmin, async (req, res, next) => {
  try {
    await pool.execute(
      `INSERT INTO tools (title, category, description, action_label, link_url, sort_order)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        req.body.title,
        req.body.category,
        req.body.description,
        req.body.action_label || "提交需求",
        req.body.link_url || "#contact",
        Number(req.body.sort_order || 100)
      ]
    );
    res.redirect("/admin/content?saved=1");
  } catch (error) {
    next(error);
  }
});

app.post("/admin/tools/:id/delete", requireAdmin, async (req, res, next) => {
  try {
    await pool.execute("DELETE FROM tools WHERE id = ?", [req.params.id]);
    res.redirect("/admin/content?saved=1");
  } catch (error) {
    next(error);
  }
});

app.post("/admin/articles", requireAdmin, async (req, res, next) => {
  try {
    const slug = slugify(req.body.title);
    await pool.execute(
      `INSERT INTO articles (title, slug, category, summary, content, sort_order)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        req.body.title,
        slug,
        req.body.category,
        req.body.summary,
        req.body.content || "",
        Number(req.body.sort_order || 100)
      ]
    );
    res.redirect("/admin/content?saved=1");
  } catch (error) {
    next(error);
  }
});

app.post("/admin/articles/:id/delete", requireAdmin, async (req, res, next) => {
  try {
    await pool.execute("DELETE FROM articles WHERE id = ?", [req.params.id]);
    res.redirect("/admin/content?saved=1");
  } catch (error) {
    next(error);
  }
});

app.use((req, res) => {
  res.status(404).send(renderErrorPage({ title: "页面不存在", message: "你访问的页面不存在。" }));
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).send(renderErrorPage({ title: "服务暂时不可用", message: "数据库或服务连接异常，请检查服务器配置后重试。" }));
});

app.listen(port, () => {
  console.log(`AI科研工具箱已启动：http://localhost:${port}`);
});
