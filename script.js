document.getElementById("year").textContent = new Date().getFullYear();
const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("pranjul_portfolio_theme");
if (savedTheme === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
  themeToggle.textContent = "Light Mode";
}
themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  if (isDark) {
    document.documentElement.removeAttribute("data-theme");
    localStorage.setItem("pranjul_portfolio_theme", "light");
    themeToggle.textContent = "Dark Mode";
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("pranjul_portfolio_theme", "dark");
    themeToggle.textContent = "Light Mode";
  }
});
