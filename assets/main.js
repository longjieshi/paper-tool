const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    navLinks.classList.toggle("is-open", !expanded);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("is-open");
    });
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

document.querySelectorAll("[data-copy-wechat]").forEach((button) => {
  button.addEventListener("click", async () => {
    const wechatId = button.dataset.wechatId || "WECHAT_ID_PLACEHOLDER";
    const originalLabel = button.dataset.originalLabel || button.textContent;
    button.dataset.originalLabel = originalLabel;

    try {
      await navigator.clipboard.writeText(wechatId);
      button.textContent = "微信号已复制";
    } catch {
      button.textContent = `微信号：${wechatId}`;
    }

    window.setTimeout(() => {
      button.textContent = originalLabel;
    }, 2600);
  });
});

document.querySelectorAll("[data-confirm]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    const message = form.dataset.confirm || "确认执行这个操作吗？";
    if (!window.confirm(message)) event.preventDefault();
  });
});

const leadForm = document.querySelector("[data-lead-form]");

if (leadForm) {
  leadForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = leadForm.querySelector("button[type='submit']");
    const originalText = button ? button.textContent : "";
    if (button) {
      button.disabled = true;
      button.textContent = "提交中...";
    }

    try {
      const response = await fetch(leadForm.action, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams(new FormData(leadForm))
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.message || "提交失败");

      leadForm.reset();
      leadForm.querySelectorAll(".success-message, .error-message").forEach((node) => node.remove());
      leadForm.insertAdjacentHTML("afterbegin", '<p class="success-message">已收到你的信息，请留意微信或电话联系。</p>');
    } catch (error) {
      leadForm.querySelectorAll(".success-message, .error-message").forEach((node) => node.remove());
      leadForm.insertAdjacentHTML("afterbegin", `<p class="error-message">${error.message || "提交失败，请稍后重试。"}</p>`);
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = originalText;
      }
    }
  });
}
