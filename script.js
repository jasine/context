const strings = {
  zh: {
    title: "Context · 把复杂的连接，收进安静的日常",
    description: "Context 官网：kdview、AudioRouter、MediaMeta 与 NetMounter 的产品入口与导览。",
    products_title: "把复杂的连接，<br>收进安静的日常。",
    products_lede: "四个工具，各自解决一件具体的事。不堆功能，也不打扰你的注意力。",
    kdview_copy: "给闲置 Kindle 一个新的角色：照片、提醒事项、工作用量与 HomePod 控制，安静地放在客厅或桌面。",
    audio_copy: "让声音更容易到达该去的地方：macOS 与家庭音频路由，路径清晰，切换顺手。",
    meta_copy: "让媒体参数透明起来，文件规格一眼可见。",
    mount_copy: "把网络存储做成日常动作，随用随接。",
    open: "打开",
    skip: "跳到产品",
    contact: "反馈与联系",
    contact_eyebrow: "支持",
    contact_title: "告诉我们你在用的产品。",
    contact_body: "无论是对产品有建议，还是遇到了具体问题，都可以直接联系我们。",
    contact_mail: "打开邮件应用",
    contact_hint: "打开后会自动填入收件人。"
  },
  en: {
    title: "Context · Complex connections, quietly usable",
    description: "Context is the home for kdview, AudioRouter, MediaMeta and NetMounter.",
    products_title: "Complex connections, <br>quietly usable.",
    products_lede: "Four tools, each built around one specific job—without stacking features or stealing attention.",
    kdview_copy: "Give an idle Kindle a new role as a calm dashboard for photos, reminders, work metrics, and HomePod music.",
    audio_copy: "Make audio routing easy when macOS paths become complex.",
    meta_copy: "Make media parameters transparent, so file specs are visible at a glance.",
    mount_copy: "Keep network storage close at hand and always ready to mount.",
    open: "Open",
    skip: "Jump to products",
    contact: "Feedback & contact",
    contact_eyebrow: "Support",
    contact_title: "Tell us what you're using.",
    contact_body: "Send feedback or describe the issue, and we can help directly.",
    contact_mail: "Open mail app",
    contact_hint: "The recipient will be prefilled."
  }
};

const setLanguage = (lang) => {
  const dictionary = strings[lang];
  if (!dictionary) return;

  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.documentElement.dataset.lang = lang;
  document.title = dictionary.title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", dictionary.description);

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (!dictionary[key]) return;
    node.textContent = dictionary[key];
  });

  document.querySelectorAll("[data-lang-option]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.langOption === lang));
  });

  try {
    localStorage.setItem("context-lang", lang);
  } catch {
    /* LocalStorage can be unavailable in private browsing. */
  }
};

const stored = (() => {
  try {
    return localStorage.getItem("context-lang");
  } catch {
    return null;
  }
})();

const initialLang = stored || (navigator.language?.toLowerCase().startsWith("zh") ? "zh" : "en");
setLanguage(initialLang);

document.querySelectorAll("[data-lang-option]").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.langOption));
});

// Contact is kept out of the page markup and assembled only when requested.
const contactMail = document.getElementById("contact-mail");
if (contactMail) contactMail.href = `mailto:${["jas", "ine", "chen"].join("")}@${["gmail", "com"].join(".")}`;

const contactModal = document.getElementById("contact-modal");
document.querySelectorAll("[data-contact-open]").forEach((button) => {
  button.addEventListener("click", () => contactModal?.showModal());
});
document.querySelectorAll("[data-contact-close]").forEach((button) => {
  button.addEventListener("click", () => contactModal?.close());
});

const revealables = document.querySelectorAll(".product:not(.in-view)");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = `${index * 70}ms`;
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });
  revealables.forEach((item) => observer.observe(item));
} else {
  revealables.forEach((item) => item.classList.add("in-view"));
}
