(() => {
  const key = "gpt-guide-theme";
  const root = document.documentElement;

  function applyTheme(value) {
    const dark = value === "dark";
    root.dataset.theme = dark ? "dark" : "light";
    const button = document.querySelector(".appearance");
    if (button) {
      button.title = dark ? "切换到浅色" : "切换到深色";
      button.setAttribute("aria-label", button.title);
    }
  }

  function restoreTheme() {
    try {
      applyTheme(localStorage.getItem(key));
    } catch {
      applyTheme(root.dataset.theme);
    }
  }

  restoreTheme();
  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(root.dataset.theme);
    document.querySelector(".appearance").addEventListener("click", () => {
      applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
      try {
        localStorage.setItem(key, root.dataset.theme);
      } catch {
        // Theme switching still works if storage is disabled.
      }
    });
  });
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) restoreTheme();
  });
  window.addEventListener("pageshow", event => {
    if (event.persisted) restoreTheme();
  });
})();
