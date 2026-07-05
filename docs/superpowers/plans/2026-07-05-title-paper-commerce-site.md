# Title Paper Commerce Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the first complete static website for selling a professional-title article AI writing resource pack, with undergraduate capstone support as a secondary entry.

**Architecture:** Use a static multi-section landing site with one HTML document, one CSS file, and one JavaScript file. Content is embedded directly in semantic sections so the site can be opened locally or hosted as static files without a build step.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript, local static preview server.

---

## File Structure

- Create: `index.html`
  - Owns semantic page content, navigation anchors, sales sections, resource-pack detail, article previews, undergraduate capstone entry, consulting CTA, FAQ, and compliance copy.
- Create: `assets/styles.css`
  - Owns responsive layout, visual system, typography, buttons, cards, section spacing, mobile navigation, and accessible focus states.
- Create: `assets/main.js`
  - Owns mobile navigation toggling, FAQ disclosure behavior, smooth in-page navigation, and CTA click feedback for placeholder purchase/contact actions.
- Create: `docs/superpowers/plans/2026-07-05-title-paper-commerce-site.md`
  - Tracks this implementation plan.
- Modify: `.gitignore`
  - Already excludes `.superpowers/` and `.DS_Store`; no implementation change expected.

## Task 1: Static Content Shell

**Files:**
- Create: `index.html`

- [ ] **Step 1: Create the semantic HTML document**

Create `index.html` with this structure:

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>职称文章 AI 助手 | 职称文章资料包与写作辅导</title>
    <meta name="description" content="面向需要评职称、晋升和岗位考核文章的人群，提供职称文章 AI 写作资料包、模板样例、AI 提示词、本科毕设资料和写作辅导。">
    <link rel="stylesheet" href="assets/styles.css">
  </head>
  <body>
    <header class="site-header" data-header>
      <nav class="nav" aria-label="主导航">
        <a class="brand" href="#top" aria-label="职称文章 AI 助手首页">职称文章 AI 助手</a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-links">菜单</button>
        <div class="nav-links" id="nav-links">
          <a href="#pack">资料包</a>
          <a href="#samples">模板样例</a>
          <a href="#articles">AI 技巧</a>
          <a href="#graduation">毕设专区</a>
          <a href="#consulting">辅导咨询</a>
        </div>
      </nav>
    </header>
    <main id="top"></main>
    <script src="assets/main.js"></script>
  </body>
</html>
```

- [ ] **Step 2: Add all required content sections inside `main`**

Replace `<main id="top"></main>` with sections for hero, audience, pack, workflow, samples, articles, graduation, consulting, FAQ, and footer CTA. The page must include these exact visible claims:

```html
<h1>用 AI 把职称文章写作变成可复用流程</h1>
<p>面向需要评职称、晋升或岗位考核文章的人群，提供选题、框架、资料整理、AI 提示词和修改检查资料包。</p>
<a class="button primary" href="#buy">购买职称文章资料包</a>
<a class="button secondary" href="#samples">查看免费样例</a>
<p>本站提供资料、方法、工具流程、诊断和辅导，不提供代写、代投、包发表或结果承诺。</p>
```

- [ ] **Step 3: Run structural verification**

Run:

```bash
rg -n "用 AI 把职称文章写作变成可复用流程|购买职称文章资料包|查看免费样例|不提供代写|本科毕设" index.html
```

Expected: each search term appears in `index.html`.

- [ ] **Step 4: Commit**

Run:

```bash
git add index.html
git commit -m "Build static content shell"
```

## Task 2: Visual Design And Responsive Layout

**Files:**
- Create: `assets/styles.css`
- Modify: `index.html`

- [ ] **Step 1: Add the CSS design system**

Create `assets/styles.css` with variables for a professional, non-blue-purple-dominant palette:

```css
:root {
  --ink: #16211f;
  --muted: #5f6d67;
  --paper: #f7f6f1;
  --surface: #ffffff;
  --line: #dce4df;
  --green: #1f6f5b;
  --teal: #2f8f83;
  --warm: #c86b35;
  --warm-dark: #9d4f28;
  --shadow: 0 18px 45px rgba(22, 33, 31, 0.12);
}
```

The CSS must define: `.site-header`, `.nav`, `.nav-toggle`, `.nav-links`, `.hero`, `.button`, `.section`, `.grid`, `.card`, `.product-panel`, `.sample-preview`, `.faq-item`, `.footer`, and responsive rules for screens below `760px`.

- [ ] **Step 2: Add polished layout classes to `index.html`**

Apply the CSS classes so the first viewport has a clear product signal, product preview, and primary purchase CTA. Repeated items should use `.card`; page bands should use `.section`, not nested cards.

- [ ] **Step 3: Run responsive CSS checks**

Run:

```bash
rg -n "@media|nav-toggle|hero|button|faq-item|grid" assets/styles.css
```

Expected: all listed selectors or terms appear.

- [ ] **Step 4: Commit**

Run:

```bash
git add index.html assets/styles.css
git commit -m "Add responsive visual design"
```

## Task 3: Interaction Layer

**Files:**
- Create: `assets/main.js`
- Modify: `index.html`

- [ ] **Step 1: Add JavaScript behavior**

Create `assets/main.js` with:

```js
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    navLinks.classList.toggle("is-open", !expanded);
  });
}

document.querySelectorAll("[data-faq]").forEach((button) => {
  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    if (panel) panel.hidden = expanded;
  });
});

document.querySelectorAll("[data-placeholder-action]").forEach((button) => {
  button.addEventListener("click", () => {
    const message = button.dataset.message || "购买渠道确定后替换为真实链接。";
    button.setAttribute("aria-label", message);
    button.textContent = message;
    window.setTimeout(() => {
      button.textContent = button.dataset.originalLabel || "购买资料包";
    }, 2600);
  });
});
```

- [ ] **Step 2: Wire FAQ and placeholder CTA attributes**

In `index.html`, each FAQ button must use `data-faq`, `aria-expanded`, and `aria-controls`. Placeholder purchase/contact buttons must use `data-placeholder-action`, `data-message`, and `data-original-label`.

- [ ] **Step 3: Run interaction checks**

Run:

```bash
rg -n "data-faq|aria-controls|data-placeholder-action|is-open" index.html assets/main.js assets/styles.css
```

Expected: FAQ and placeholder action attributes appear in HTML; JavaScript references them; CSS supports `.is-open`.

- [ ] **Step 4: Commit**

Run:

```bash
git add index.html assets/main.js assets/styles.css
git commit -m "Add site interactions"
```

## Task 4: Verification And Preview

**Files:**
- Modify only if verification finds issues: `index.html`, `assets/styles.css`, `assets/main.js`

- [ ] **Step 1: Run final static checks**

Run:

```bash
rg -n "案例|用户评价|包发表|包通过|代写|代投|不承诺发表|不承诺职称评审结果" index.html
```

Expected: `案例` and `用户评价` do not appear as live marketing sections; compliance terms appear only in boundary/FAQ copy.

- [ ] **Step 2: Start a local static preview server**

Run:

```bash
python3 -m http.server 8000
```

Expected: server starts and the site is available at `http://localhost:8000`.

- [ ] **Step 3: Inspect desktop and mobile viewports**

Open `http://localhost:8000` in a browser. Check:

- Hero text and CTA fit without overlap.
- Mobile menu opens and closes.
- FAQ items expand and collapse.
- Purchase placeholder buttons give clear feedback.
- No customer cases or testimonials are shown.

- [ ] **Step 4: Commit verification fixes**

If files changed during verification, run:

```bash
git add index.html assets/styles.css assets/main.js
git commit -m "Polish static site verification issues"
```

