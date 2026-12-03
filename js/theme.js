const STORAGE_KEY = "theme";
const THEME_COLORS = { dark: "#0b0b0e", light: "#f6f7fb" };

export function initTheme() {
  const root = document.documentElement;
  const button = document.getElementById("theme-toggle");
  const metaColor = document.querySelector('meta[name="theme-color"]');
  if (!button) return;

  const apply = (theme) => {
    root.dataset.theme = theme;
    button.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
    );
    if (metaColor) metaColor.setAttribute("content", THEME_COLORS[theme]);
  };

  apply(root.dataset.theme === "light" ? "light" : "dark");

  button.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    apply(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be blocked; the toggle still works for this visit.
    }
  });
}
