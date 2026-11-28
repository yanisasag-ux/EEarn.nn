// แก้ไขโหมดสีเริ่มต้นของหน้าเว็บ ("light" หรือ "dark") ตรงนี้
const DEFAULT_THEME = "light";
const THEME_STORAGE_KEY = "portfolio-theme";

function getSavedTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") {
      return saved;
    }
  } catch (error) {
    return DEFAULT_THEME;
  }

  return DEFAULT_THEME;
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    return;
  }
}

function applyTheme(theme, toggleButton) {
  document.documentElement.setAttribute("data-bs-theme", theme);

  if (!toggleButton) {
    return;
  }

  const isDark = theme === "dark";
  const iconElement = toggleButton.querySelector(".theme-icon");
  const labelElement = toggleButton.querySelector(".theme-label");

  if (iconElement) {
    iconElement.textContent = isDark ? "☀️" : "🌙";
  }

  if (labelElement) {
    labelElement.textContent = isDark ? "โหมดสว่าง" : "โหมดมืด";
  }

  toggleButton.setAttribute("aria-pressed", String(isDark));
  toggleButton.setAttribute("aria-label", isDark ? "สลับเป็นโหมดสว่าง" : "สลับเป็นโหมดมืด");
}

document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("theme-toggle");
  const currentTheme = getSavedTheme();

  applyTheme(currentTheme, themeToggle);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const activeTheme = document.documentElement.getAttribute("data-bs-theme");
      const nextTheme = activeTheme === "dark" ? "light" : "dark";
      applyTheme(nextTheme, themeToggle);
      saveTheme(nextTheme);
    });
  }

  const navbarCollapse = document.getElementById("mainNavbar");
  const navLinks = document.querySelectorAll("#mainNavbar .nav-link");

  if (navbarCollapse && typeof bootstrap !== "undefined") {
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (navbarCollapse.classList.contains("show")) {
          const collapseInstance = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
          collapseInstance.hide();
        }
      });
    });
  }
});
