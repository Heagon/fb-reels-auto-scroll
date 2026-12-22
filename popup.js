const STORAGE_KEY = "autoScrollEnabled";
const LANG_KEY = "uiLang";

const I18N = {
  en: {
    statusOn: "ON",
    statusOff: "OFF",
    toggleAria: "Toggle Facebook Reels auto-scroll",
    popupNote:
      "Automatically advances to the next Reel when the current video ends or loops. Works with both English and Vietnamese Facebook.",
    langBtn: "EN | VI",
    langBtnTitle: "Switch to Vietnamese / Chuyển sang Tiếng Việt",
  },
  vi: {
    statusOn: "Đang BẬT",
    statusOff: "Đang TẮT",
    toggleAria: "Bật hoặc tắt tự động lướt Facebook Reels",
    popupNote:
      "Tự động chuyển sang video tiếp theo khi Reel kết thúc hoặc lặp lại. Hỗ trợ cả Facebook tiếng Việt và tiếng Anh.",
    langBtn: "VI | EN",
    langBtnTitle: "Switch to English / Chuyển sang Tiếng Anh",
  },
};

function detectDefaultLang() {
  const raw =
    (typeof chrome !== "undefined" &&
      chrome.i18n &&
      typeof chrome.i18n.getUILanguage === "function" &&
      chrome.i18n.getUILanguage()) ||
    navigator.language ||
    "en";
  return raw.toLowerCase().startsWith("vi") ? "vi" : "en";
}

let currentLang = detectDefaultLang();
let isEnabled = true;

const toggleEl = document.getElementById("toggleAutoScroll");
const toggleLabelEl = document.getElementById("toggleLabel");
const statusLabelEl = document.getElementById("statusLabel");
const noteTextEl = document.getElementById("noteText");
const langBtnEl = document.getElementById("langBtn");

function renderUI() {
  const t = I18N[currentLang] || I18N.en;
  document.documentElement.lang = currentLang;

  toggleEl.checked = isEnabled;
  statusLabelEl.textContent = isEnabled ? t.statusOn : t.statusOff;
  statusLabelEl.className = isEnabled
    ? "status-text status-on"
    : "status-text status-off";

  if (toggleLabelEl) {
    toggleLabelEl.setAttribute("aria-label", t.toggleAria);
  }
  if (noteTextEl) {
    noteTextEl.textContent = t.popupNote;
  }
  if (langBtnEl) {
    langBtnEl.textContent = t.langBtn;
    langBtnEl.title = t.langBtnTitle;
  }
}

chrome.storage.local.get(
  { [STORAGE_KEY]: true, [LANG_KEY]: detectDefaultLang() },
  (result) => {
    isEnabled = result[STORAGE_KEY] !== false;
    currentLang = result[LANG_KEY] === "vi" ? "vi" : "en";
    renderUI();
  }
);

toggleEl.addEventListener("change", () => {
  isEnabled = toggleEl.checked;
  renderUI();
  chrome.storage.local.set({ [STORAGE_KEY]: isEnabled });
});

if (langBtnEl) {
  langBtnEl.addEventListener("click", () => {
    currentLang = currentLang === "vi" ? "en" : "vi";
    renderUI();
    chrome.storage.local.set({ [LANG_KEY]: currentLang });
  });
}

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName !== "local") {
    return;
  }
  if (changes[STORAGE_KEY]) {
    isEnabled = changes[STORAGE_KEY].newValue !== false;
  }
  if (changes[LANG_KEY]) {
    currentLang = changes[LANG_KEY].newValue === "vi" ? "vi" : "en";
  }
  renderUI();
});
