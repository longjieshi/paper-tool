# Tool Navigation Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the existing static site from a product-sales page into a knowledge-sharing and AI tool-navigation website with WeChat as the primary conversion path.

**Architecture:** Keep the existing static architecture: one HTML page, one CSS file, and one JavaScript file. Replace sales-oriented content with tool cards, knowledge categories, workflow guidance, undergraduate capstone support, WeChat contact, and compliance FAQ.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript, local static preview server.

---

## File Structure

- Modify: `index.html`
  - Replace product/pack/purchase content with tool-navigation content, knowledge modules, WeChat section, and FAQ boundary copy.
- Modify: `assets/styles.css`
  - Reuse the existing visual system while adding styles for tool cards, WeChat contact panel, resource links, and copyable WeChat ID feedback.
- Modify: `assets/main.js`
  - Keep mobile menu and FAQ behavior; replace placeholder purchase behavior with WeChat copy/feedback behavior.

## Task 1: Replace Sales Page Content With Tool Navigation Content

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Run a failing content check before editing**

Run:

```bash
rg -n "购买|主产品|资料包|价格|产品包|购买渠道|成交" index.html
```

Expected: matches appear, proving the current page still contains sales-oriented language.

- [ ] **Step 2: Replace `index.html` with the redesigned content**

`index.html` must include these visible phrases:

```html
<h1>把科研写作和文章准备，拆成可复用的 AI 工具流程</h1>
<a class="button primary" href="#tools">浏览 AI 工具箱</a>
<a class="button secondary" href="#wechat">添加微信领取工具清单</a>
<h2 id="tools-title">AI 工具箱</h2>
<h2 id="knowledge-title">知识库</h2>
<h2 id="wechat-title">添加微信，领取 AI 写作工具清单</h2>
```

`index.html` must not include these sales phrases:

```text
购买
主产品
购买渠道
资料包预览
先看样例，再决定是否购买
```

- [ ] **Step 3: Run the content verification**

Run:

```bash
rg -n "把科研写作和文章准备，拆成可复用的 AI 工具流程|浏览 AI 工具箱|添加微信领取工具清单|AI 工具箱|知识库|不提供代写" index.html
```

Expected: all required phrases appear.

Run:

```bash
rg -n "购买|主产品|购买渠道|资料包预览|先看样例，再决定是否购买" index.html
```

Expected: no matches.

- [ ] **Step 4: Commit**

Run:

```bash
git add index.html
git commit -m "Redesign site content as tool navigation"
```

## Task 2: Update Visual Design For Tool Navigation

**Files:**
- Modify: `assets/styles.css`
- Modify: `index.html`

- [ ] **Step 1: Run a failing style check before editing**

Run:

```bash
rg -n "tool-card|wechat-panel|resource-strip|copy-chip" assets/styles.css
```

Expected: no matches before this task begins.

- [ ] **Step 2: Add styles for the new sections**

Add or update CSS classes for:

```css
.tool-card
.tool-icon
.resource-strip
.wechat-panel
.wechat-code
.copy-chip
.knowledge-card
.guide-panel
```

The design must keep the professional tool-site tone, avoid sales landing-page styling, and remain responsive below `760px`.

- [ ] **Step 3: Run style verification**

Run:

```bash
rg -n "tool-card|wechat-panel|resource-strip|copy-chip|knowledge-card|guide-panel|@media" assets/styles.css
```

Expected: all listed selectors appear.

- [ ] **Step 4: Commit**

Run:

```bash
git add index.html assets/styles.css
git commit -m "Update layout for tool navigation site"
```

## Task 3: Update Interactions And Verify

**Files:**
- Modify: `assets/main.js`
- Modify if verification finds issues: `index.html`, `assets/styles.css`

- [ ] **Step 1: Replace purchase placeholder behavior**

`assets/main.js` must keep:

```js
const navToggle = document.querySelector(".nav-toggle");
document.querySelectorAll("[data-faq]").forEach((button) => {
```

It must replace `data-placeholder-action` purchase behavior with `data-copy-wechat` behavior:

```js
document.querySelectorAll("[data-copy-wechat]").forEach((button) => {
  button.addEventListener("click", async () => {
    const wechatId = button.dataset.wechatId || "WECHAT_ID_PLACEHOLDER";
    await navigator.clipboard.writeText(wechatId);
    button.textContent = "微信号已复制";
  });
});
```

- [ ] **Step 2: Run interaction verification**

Run:

```bash
rg -n "data-copy-wechat|WECHAT_ID_PLACEHOLDER|data-faq|is-open" index.html assets/main.js assets/styles.css
```

Expected: WeChat copy hooks, FAQ hooks, and mobile menu hooks appear.

Run:

```bash
rg -n "data-placeholder-action|购买渠道|购买资料包|购买职称文章资料包" index.html assets/main.js
```

Expected: no matches.

- [ ] **Step 3: Browser preview verification**

Run:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000` and verify:

- Desktop has no horizontal overflow.
- Mobile menu opens and closes.
- FAQ items expand and collapse.
- WeChat copy button provides feedback.
- No purchase/product module is visible.

- [ ] **Step 4: Commit verification fixes**

If any file changed during verification, run:

```bash
git add index.html assets/styles.css assets/main.js
git commit -m "Verify tool navigation redesign"
```

