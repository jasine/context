const strings = {
  zh: {
    title: "Context · 四个入口，一套秩序",
    description: "Context 官网：kdview、AudioRouter、MediaMeta 与 NetMounter 的产品入口与导览。",
    productsTitle: "四个入口，通往同一套秩序。",
    productsLede: "每个产品都解决一件具体的事，不堆功能，也不打扰你的注意力。",
    kdviewCopy: "给闲置 Kindle 一个新的日常：照片轮播、提醒事项、工作用量与 HomePod 音乐控制，安静地放在客厅或桌面。",
    audioCopy: "让声音更容易到达该去的地方：macOS 与家庭音频路由，路径清晰，切换顺手。",
    metaCopy: "让媒体参数透明起来，文件规格一眼可见。",
    mountCopy: "把网络存储做成日常动作，随用随接。",
    open: "打开",
    skip: "跳到产品",
    contact: "联系"
  },
  en: {
    productsTitle: "Four entries, one quiet order.",
    productsLede: "Each tool solves one specific thing—without stacking features or stealing attention.",
    kdviewCopy: "Give an idle Kindle a new role as a calm dashboard for photos, reminders, work metrics, and HomePod music.",
    audioCopy: "Make audio routing easy when macOS paths become complex.",
    metaCopy: "Make media parameters transparent, so file specs are visible at a glance.",
    mountCopy: "Keep network storage close at hand and always ready to mount.",
    open: "Open",
    skip: "Jump to products",
    contact: "Contact"
  }
};

const setLanguage = (lang) => {
  const dictionary = strings[lang];
  if (!dictionary) return;

  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.documentElement.dataset.lang = lang;
  document.title = lang === "zh" ? "Context · 让工具回到日常" : "Context · Tools that stay out of the way";

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (dictionary[key]) node.textContent = dictionary[key];
  });

  document.querySelectorAll("[data-aria-key]").forEach((node) => {
    const key = node.dataset.ariaKey;
    if (dictionary[key]) node.setAttribute("aria-label", dictionary[key]);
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

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
