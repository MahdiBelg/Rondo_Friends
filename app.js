(() => {
  // Menu mobile
  const burger = document.getElementById("burger");
  const menuMobile = document.getElementById("menuMobile");

  if (burger && menuMobile) {
    burger.addEventListener("click", () => {
      const hidden = menuMobile.hasAttribute("hidden");
      if (hidden) menuMobile.removeAttribute("hidden");
      else menuMobile.setAttribute("hidden", "");
    });
  }

  // Année footer
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Stats (localStorage)
  const countEl = document.getElementById("count");
  const lastEl = document.getElementById("last");

  const count = Number(localStorage.getItem("rf_count") || "0");
  const last = localStorage.getItem("rf_last");

  if (countEl) countEl.textContent = String(count);
  if (lastEl) {
    lastEl.textContent = last
      ? new Date(last).toLocaleDateString("fr-FR", { year:"numeric", month:"short", day:"2-digit" })
      : "—";
  }
})();
