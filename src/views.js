import { escapeHtml } from "./security.js";

function layout({ title, description, body, admin = false }) {
  return `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}">
    <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='12' fill='%231f6f5b'/%3E%3Ctext x='32' y='39' text-anchor='middle' font-family='Arial,sans-serif' font-size='24' font-weight='700' fill='white'%3EAI%3C/text%3E%3C/svg%3E">
    <link rel="stylesheet" href="/assets/styles.css">
  </head>
  <body class="${admin ? "admin-body" : ""}">
    ${body}
    <script src="/assets/main.js"></script>
  </body>
</html>`;
}

export function renderHome({ settings, tools, articles, sent = false }) {
  const title = settings.site_title || "AI科研工具箱";
  const subtitle = settings.site_subtitle || "科研写作、职称文章、本科毕设与 AI 工具导航";
  const wechatId = settings.wechat_id || "WECHAT_ID_PLACEHOLDER";

  const toolCards = tools.map((tool, index) => `
    <article class="card tool-card">
      <span class="tool-icon">${String(index + 1).padStart(2, "0")}</span>
      <div>
        <p class="card-label">${escapeHtml(tool.category)}</p>
        <h3>${escapeHtml(tool.title)}</h3>
        <p>${escapeHtml(tool.description)}</p>
      </div>
      <a href="${escapeHtml(tool.link_url)}">${escapeHtml(tool.action_label)}</a>
    </article>`).join("");

  const articleCards = articles.map((article) => `
    <article class="card knowledge-card">
      <span>${escapeHtml(article.category)}</span>
      <h3>${escapeHtml(article.title)}</h3>
      <p>${escapeHtml(article.summary)}</p>
      <a href="#contact">需要类似资料，提交需求</a>
    </article>`).join("");

  const body = `
    <header class="site-header" data-header>
      <nav class="nav" aria-label="主导航">
        <a class="brand" href="#top" aria-label="${escapeHtml(title)}首页">
          <span class="brand-mark">AI</span>
          <span>${escapeHtml(title)}</span>
        </a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-links">菜单</button>
        <div class="nav-links" id="nav-links">
          <a href="#tools">工具导航</a>
          <a href="#workflow">流程</a>
          <a href="#knowledge">知识库</a>
          <a href="#graduation">毕设</a>
          <a href="#contact">加微信</a>
        </div>
      </nav>
    </header>

    <main id="top">
      <section class="hero section">
        <div class="hero-copy">
          <p class="eyebrow">科研写作 / 职称文章 / 本科毕设 / AI 提效</p>
          <h1>把科研知识和 AI 工具，整理成能直接使用的写作导航</h1>
          <p class="hero-lede">${escapeHtml(subtitle)}。面向需要文章评职称、本科毕业设计和日常材料写作的人群，先帮你找到下一步该用什么工具、怎么检查风险。</p>
          <div class="hero-actions">
            <a class="button primary" href="#tools">浏览工具导航</a>
            <a class="button secondary" href="#contact">添加微信领取清单</a>
          </div>
          <p class="boundary-note">${escapeHtml(settings.site_notice)}</p>
        </div>
        <aside class="wechat-panel hero-wechat" aria-labelledby="hero-wechat-title">
          <p class="eyebrow">微信入口</p>
          <h2 id="hero-wechat-title">领取工具清单与更新提醒</h2>
          <div class="wechat-code" aria-label="二维码占位">二维码占位</div>
          <p>${escapeHtml(settings.wechat_note)}</p>
          <button class="copy-chip" type="button" data-copy-wechat data-wechat-id="${escapeHtml(wechatId)}">复制微信号</button>
        </aside>
      </section>

      <section class="section resource-strip" aria-label="网站提供的内容方向">
        <div><strong>知识</strong><span>AI边界、写作方法、资料整理</span></div>
        <div><strong>工具</strong><span>选题、大纲、提示词、检查清单</span></div>
        <div><strong>线索</strong><span>需求表单、微信入口、后台管理</span></div>
      </section>

      <section class="section tools-section" id="tools" aria-labelledby="tools-title">
        <div class="section-heading compact">
          <p class="eyebrow">Tools</p>
          <h2 id="tools-title">工具导航</h2>
          <p>这些条目来自后台数据库，后续你可以在后台新增、下架或调整排序。</p>
        </div>
        <div class="grid three">${toolCards}</div>
      </section>

      <section class="section workflow-section" id="workflow" aria-labelledby="workflow-title">
        <div class="section-heading">
          <p class="eyebrow">Workflow</p>
          <h2 id="workflow-title">从问题到初稿，按步骤使用工具</h2>
          <p>工具不是替用户完成成果，而是把混乱材料拆成可检查、可修改、可核验的流程。</p>
        </div>
        <div class="workflow">
          ${["明确用途", "寻找问题", "搭建框架", "整理资料", "AI 辅助", "人工核验"].map((name, index) => `
            <div class="workflow-step">
              <span>${index + 1}</span>
              <h3>${name}</h3>
              <p>${[
                "判断是职称文章、岗位材料、课程论文还是本科毕设。",
                "从真实经验、资料来源和要求中提炼可写问题。",
                "用大纲助手确定论证顺序，再补充材料。",
                "记录来源、观点、方法和证据，保留可追溯信息。",
                "用提示词扩展思路、检查逻辑和优化表达。",
                "核对事实、引用、数据和风险表达。"
              ][index]}</p>
            </div>`).join("")}
        </div>
      </section>

      <section class="section knowledge-section" id="knowledge" aria-labelledby="knowledge-title">
        <div class="section-heading">
          <p class="eyebrow">Knowledge</p>
          <h2 id="knowledge-title">知识库</h2>
          <p>知识库内容同样由数据库管理，适合持续更新文章、指南和工具说明。</p>
        </div>
        <div class="grid three">${articleCards}</div>
      </section>

      <section class="section graduation-section" id="graduation" aria-labelledby="graduation-title">
        <div class="split-layout">
          <div>
            <p class="eyebrow">Graduation Guide</p>
            <h2 id="graduation-title">本科毕设指南</h2>
            <p>本科毕设作为独立入口，重点帮助用户拆任务、列材料、搭结构和准备答辩，不替代学生完成成果。</p>
          </div>
          <div class="card guide-panel">
            <h3>毕设工具路径</h3>
            <ul>
              <li>开题报告拆解：背景、问题、方法、进度</li>
              <li>文献综述整理：主题、观点、方法、局限</li>
              <li>正文框架搭建：章节、图表、结论</li>
              <li>答辩 PPT 准备：重点、图示、可能问题</li>
              <li>查重前检查：引用、表达、AI 痕迹和格式</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="section contact-section" id="contact" aria-labelledby="contact-title">
        <div class="contact-grid">
          <div class="wechat-panel">
            <p class="eyebrow">WeChat</p>
            <h2 id="contact-title">添加微信，领取 AI 写作工具清单</h2>
            <p>${escapeHtml(settings.wechat_note)}</p>
            <div class="wechat-code">二维码占位</div>
            <p class="wechat-id">微信号：<strong>${escapeHtml(wechatId)}</strong></p>
            <button class="copy-chip" type="button" data-copy-wechat data-wechat-id="${escapeHtml(wechatId)}">复制微信号</button>
          </div>
          <form class="lead-form" method="post" action="/api/leads" data-lead-form>
            <p class="eyebrow">需求登记</p>
            <h2>留下需求，后台自动保存</h2>
            ${sent ? '<p class="success-message">已收到你的信息，请留意微信或电话联系。</p>' : ""}
            <label>姓名或称呼<input name="name" required maxlength="80" placeholder="例如：张老师"></label>
            <label>微信号<input name="wechat" maxlength="80" placeholder="方便添加微信"></label>
            <label>手机号<input name="phone" maxlength="40" placeholder="可选"></label>
            <label>身份/职业<input name="identity_label" maxlength="120" placeholder="例如：教师、医生、工程师、本科生"></label>
            <label>需求场景
              <select name="need_scene">
                <option value="职称文章">职称文章</option>
                <option value="本科毕设">本科毕设</option>
                <option value="AI工具学习">AI工具学习</option>
                <option value="资料整理">资料整理</option>
              </select>
            </label>
            <label>具体需求<textarea name="message" rows="4" maxlength="1000" placeholder="简单说一下你目前卡在哪一步"></textarea></label>
            <button class="button primary" type="submit">提交需求</button>
            <p class="form-note">提交即表示同意我们仅为联系和需求沟通保存这些信息。</p>
          </form>
        </div>
      </section>

      <section class="section faq-section" id="faq" aria-labelledby="faq-title">
        <div class="section-heading compact">
          <p class="eyebrow">FAQ</p>
          <h2 id="faq-title">使用工具前需要知道的边界</h2>
        </div>
        <div class="faq-list">
          ${[
            ["这些工具会直接帮我写完文章吗？", "不会。工具和知识内容用于拆解思路、整理资料、搭建结构和检查表达，最终内容需要用户基于真实经历、资料和要求完成并核验。"],
            ["能承诺发表、评审或毕业结果吗？", "不能。本站不包发表，不承诺职称评审或毕业通过结果，也不提供代写、代投或虚假材料服务。"],
            ["AI 生成内容可以直接使用吗？", "不建议直接使用。AI 内容需要人工核验事实、补充真实材料、检查引用依据，并按照单位、学校或期刊要求修改。"]
          ].map(([question, answer], index) => `
            <article class="faq-item">
              <button type="button" data-faq aria-expanded="false" aria-controls="faq-${index + 1}">${question}</button>
              <div id="faq-${index + 1}" hidden><p>${answer}</p></div>
            </article>`).join("")}
        </div>
      </section>
    </main>

    <footer class="footer">
      <p>© 2026 ${escapeHtml(title)}。${escapeHtml(settings.site_notice)}</p>
      <a href="/admin">后台管理</a>
    </footer>`;

  return layout({ title: `${title} | ${subtitle}`, description: subtitle, body });
}

function adminShell({ title, admin, body }) {
  return layout({
    title: `${title} | 后台管理`,
    description: "AI科研工具箱后台管理系统",
    admin: true,
    body: `
      <header class="admin-header">
        <a class="brand" href="/admin"><span class="brand-mark">AI</span><span>后台管理</span></a>
        ${admin ? `<nav class="admin-nav">
          <a href="/admin">概览</a>
          <a href="/admin/leads">用户信息</a>
          <a href="/admin/content">内容管理</a>
          <form method="post" action="/admin/logout"><button type="submit">退出</button></form>
        </nav>` : ""}
      </header>
      <main class="admin-main">${body}</main>`
  });
}

export function renderLogin({ error = "" }) {
  return adminShell({
    title: "登录",
    admin: null,
    body: `
      <section class="login-panel">
        <p class="eyebrow">Admin</p>
        <h1>登录后台</h1>
        <p>管理用户信息、工具导航、知识库文章和微信入口。</p>
        ${error ? `<p class="error-message">${escapeHtml(error)}</p>` : ""}
        <form method="post" action="/admin/login" class="admin-form">
          <label>用户名<input name="username" required autocomplete="username"></label>
          <label>密码<input name="password" type="password" required autocomplete="current-password"></label>
          <button class="button primary" type="submit">登录</button>
        </form>
      </section>`
  });
}

export function renderDashboard({ admin, counts, leads }) {
  return adminShell({
    title: "概览",
    admin,
    body: `
      <section class="admin-title">
        <div>
          <p class="eyebrow">Dashboard</p>
          <h1>网站数据概览</h1>
        </div>
        <a class="button secondary" href="/" target="_blank" rel="noreferrer">查看前台</a>
      </section>
      <section class="metric-grid">
        <div><strong>${counts.leads}</strong><span>用户信息</span></div>
        <div><strong>${counts.tools}</strong><span>工具条目</span></div>
        <div><strong>${counts.articles}</strong><span>知识文章</span></div>
      </section>
      <section class="admin-card">
        <div class="admin-card-title">
          <h2>最新用户信息</h2>
          <a href="/admin/leads">查看全部</a>
        </div>
        ${renderLeadTable(leads)}
      </section>`
  });
}

function renderLeadTable(leads) {
  if (!leads.length) {
    return '<p class="empty-state">还没有用户提交信息。</p>';
  }

  return `<div class="table-wrap"><table>
    <thead><tr><th>时间</th><th>称呼</th><th>微信</th><th>电话</th><th>身份</th><th>需求</th><th>留言</th></tr></thead>
    <tbody>
      ${leads.map((lead) => `
        <tr>
          <td>${escapeHtml(new Date(lead.created_at).toLocaleString("zh-CN", { hour12: false }))}</td>
          <td>${escapeHtml(lead.name)}</td>
          <td>${escapeHtml(lead.wechat || "-")}</td>
          <td>${escapeHtml(lead.phone || "-")}</td>
          <td>${escapeHtml(lead.identity_label || "-")}</td>
          <td>${escapeHtml(lead.need_scene || "-")}</td>
          <td>${escapeHtml(lead.message || "-")}</td>
        </tr>`).join("")}
    </tbody>
  </table></div>`;
}

export function renderLeads({ admin, leads }) {
  return adminShell({
    title: "用户信息",
    admin,
    body: `
      <section class="admin-title">
        <div><p class="eyebrow">Leads</p><h1>用户信息</h1></div>
      </section>
      <section class="admin-card">${renderLeadTable(leads)}</section>`
  });
}

export function renderContent({ admin, settings, tools, articles, message = "" }) {
  return adminShell({
    title: "内容管理",
    admin,
    body: `
      <section class="admin-title">
        <div><p class="eyebrow">Content</p><h1>内容管理</h1></div>
      </section>
      ${message ? `<p class="success-message">${escapeHtml(message)}</p>` : ""}
      <section class="admin-grid">
        <form class="admin-card admin-form" method="post" action="/admin/settings">
          <h2>微信与站点设置</h2>
          <label>微信号<input name="wechat_id" value="${escapeHtml(settings.wechat_id)}" required></label>
          <label>微信说明<textarea name="wechat_note" rows="3">${escapeHtml(settings.wechat_note)}</textarea></label>
          <label>边界说明<textarea name="site_notice" rows="3">${escapeHtml(settings.site_notice)}</textarea></label>
          <button class="button primary" type="submit">保存设置</button>
        </form>
        <form class="admin-card admin-form" method="post" action="/admin/tools">
          <h2>新增工具</h2>
          <label>工具名称<input name="title" required maxlength="120"></label>
          <label>分类<input name="category" required maxlength="80"></label>
          <label>说明<textarea name="description" required rows="4"></textarea></label>
          <label>按钮文字<input name="action_label" value="提交需求" maxlength="80"></label>
          <label>链接<input name="link_url" value="#contact" maxlength="255"></label>
          <label>排序<input name="sort_order" type="number" value="100"></label>
          <button class="button primary" type="submit">新增工具</button>
        </form>
        <form class="admin-card admin-form" method="post" action="/admin/articles">
          <h2>新增知识文章</h2>
          <label>标题<input name="title" required maxlength="180"></label>
          <label>分类<input name="category" required maxlength="80"></label>
          <label>摘要<textarea name="summary" required rows="3"></textarea></label>
          <label>正文<textarea name="content" rows="5"></textarea></label>
          <label>排序<input name="sort_order" type="number" value="100"></label>
          <button class="button primary" type="submit">新增文章</button>
        </form>
      </section>
      <section class="admin-card">
        <h2>当前工具</h2>
        <div class="manage-list">${tools.map((tool) => manageRow(tool, "tools")).join("")}</div>
      </section>
      <section class="admin-card">
        <h2>当前知识文章</h2>
        <div class="manage-list">${articles.map((article) => manageRow(article, "articles")).join("")}</div>
      </section>`
  });
}

function manageRow(item, type) {
  return `<div class="manage-row">
    <div>
      <strong>${escapeHtml(item.title)}</strong>
      <span>${escapeHtml(item.category)} · 排序 ${escapeHtml(item.sort_order)}</span>
    </div>
    <form method="post" action="/admin/${type}/${item.id}/delete" data-confirm="确认删除这条内容吗？">
      <button type="submit">删除</button>
    </form>
  </div>`;
}

export function renderErrorPage({ title = "页面出错", message = "请稍后重试。" }) {
  return layout({
    title,
    description: message,
    body: `<main class="section error-page"><h1>${escapeHtml(title)}</h1><p>${escapeHtml(message)}</p><a class="button primary" href="/">返回首页</a></main>`
  });
}
