(() => {
  const KEY = "vebhavsh_theme";
  const mq = window.matchMedia("(prefers-color-scheme: dark)");

  function getSaved() {
    try {
      const val = localStorage.getItem(KEY);
      return val === "dark" || val === "light" ? val : null;
    } catch {
      return null;
    }
  }

  function resolveTheme() {
    return getSaved() || (mq.matches ? "dark" : "light");
  }

  function apply(theme) {
    document.documentElement.dataset.theme = theme;
    const moon = document.getElementById("iconMoon");
    const sun = document.getElementById("iconSun");
    const btn = document.getElementById("themeToggle");
    const isDark = theme === "dark";
    if (moon) moon.hidden = isDark;
    if (sun) sun.hidden = !isDark;
    if (btn) {
      const label = isDark ? "Switch to light mode" : "Switch to dark mode";
      btn.title = label;
      btn.setAttribute("aria-label", label);
    }
  }

  apply(resolveTheme());

  document.addEventListener("DOMContentLoaded", () => {
    apply(resolveTheme());

    const btn = document.getElementById("themeToggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        try {
          localStorage.setItem(KEY, next);
        } catch {}
        apply(next);
      });
    }

    mq.addEventListener("change", () => {
      if (!getSaved()) {
        apply(mq.matches ? "dark" : "light");
      }
    });
  });
})();
