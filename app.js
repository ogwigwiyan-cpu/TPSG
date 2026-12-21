(() => {
  const navButtons = Array.from(document.querySelectorAll("[data-nav]"));
  const pages = Array.from(document.querySelectorAll("[data-page]"));
  const sidebar = document.getElementById("sidebar");
  const menuButton = document.getElementById("mobile-menu");
  const searchInput = document.getElementById("view-search");
  const toast = document.getElementById("toast");
  const areaLabel = document.getElementById("area-label");
  let toastTimer;
  const pageNames = {
    home: "Overview",
    agenda: "Citizen agenda",
    power: "Citizen power",
    oversight: "Citizen oversight",
    legislation: "Legislation & policy",
    projects: "Community projects",
    skills: "NSD · Skills",
    economy: "ZAR · Economy",
    library: "Knowledge library"
  };

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3500);
  }

  function closeMenu() {
    sidebar.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  }

  function showPage(pageName, shouldScroll = true) {
    const target = pageNames[pageName] ? pageName : "home";
    pages.forEach((page) => {
      page.hidden = page.dataset.page !== target;
    });
    navButtons.forEach((button) => {
      const active = button.dataset.nav === target;
      button.classList.toggle("is-active", active);
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
    document.title = pageNames[target] + " | TPSG";
    searchInput.value = "";
    filterCurrentView("");
    closeMenu();
    if (shouldScroll) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function filterCurrentView(query) {
    const page = pages.find((item) => !item.hidden);
    if (!page) return;
    const term = query.trim().toLocaleLowerCase();
    page.querySelectorAll("[data-searchable]").forEach((item) => {
      item.hidden = Boolean(term) && !item.textContent.toLocaleLowerCase().includes(term);
    });
  }

  navButtons.forEach((button) => {
    button.addEventListener("click", () => showPage(button.dataset.nav));
  });

  document.querySelectorAll("[data-view-target]").forEach((button) => {
    button.addEventListener("click", () => showPage(button.dataset.viewTarget));
  });

  document.querySelectorAll("[data-open-dialog]").forEach((button) => {
    button.addEventListener("click", () => {
      const dialog = document.getElementById(button.dataset.openDialog);
      if (dialog && typeof dialog.showModal === "function") dialog.showModal();
    });
  });

  document.querySelectorAll("[data-close-dialog]").forEach((button) => {
    button.addEventListener("click", () => button.closest("dialog").close());
  });

  document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  });

  menuButton.addEventListener("click", () => {
    const isOpen = sidebar.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  searchInput.addEventListener("input", (event) => {
    filterCurrentView(event.target.value);
  });

  document.getElementById("area-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const value = document.getElementById("area-input").value.trim();
    if (!value) return;
    areaLabel.textContent = value;
    document.getElementById("area-dialog").close();
    showToast("Area label updated for this session only. It was not sent or saved.");
  });

  document.getElementById("priority-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const text = document.getElementById("priority-input").value.trim();
    if (!text) return;
    document.getElementById("priority-dialog").close();
    event.currentTarget.reset();
    showToast("Draft preview only. Your priority was not submitted, stored or published.");
  });

  document.getElementById("report-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const text = document.getElementById("report-input").value.trim();
    if (!text) return;
    document.getElementById("report-dialog").close();
    event.currentTarget.reset();
    showToast("Draft preview only. No service report or evidence was sent or saved.");
  });

  document.querySelectorAll("[data-support]").forEach((button) => {
    button.addEventListener("click", () => {
      const pressed = button.getAttribute("aria-pressed") === "true";
      button.setAttribute("aria-pressed", String(!pressed));
      const label = button.textContent.replace(/^✓?\s*/, "").replace(/^Support/, "").replace(/^Remove support/, "");
      button.textContent = pressed ? "Support" + label : "✓ Remove support" + label;
      showToast("Sample support changed in this view only. No participation was recorded.");
    });
  });

  document.querySelectorAll("[data-follow]").forEach((button) => {
    button.addEventListener("click", () => {
      const following = button.getAttribute("aria-pressed") !== "true";
      button.setAttribute("aria-pressed", String(following));
      button.textContent = following ? "✓ Following" : "＋ Follow";
      showToast(following ? "Following in this view only. Nothing was saved." : "Follow state cleared from this view.");
    });
  });

  document.querySelectorAll("[data-toast]").forEach((button) => {
    button.addEventListener("click", () => showToast(button.dataset.toast));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
})();