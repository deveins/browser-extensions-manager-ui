const state = {
  extensions: [],
  filter: "all",
};
const extensionList = document.querySelector(".extensions__grid");
const extensionFilterBtn = document.querySelector(".extensions__filters");
const themeToggle = document.querySelector(".header__theme-togggle");

async function getExtensions() {
  const response = await fetch("/data.json");
  const data = await response.json();
  const extensions = data.map((extension, index) => ({
    ...extension,
    id: index + 1,
  }));
  state.extensions = extensions;
}

function filterExtensions() {
  extensionFilterBtn.addEventListener("click", (e) => {
    const filterBtn = e.target.closest(".extensions__filter");
    if (!filterBtn) return;
    const filter = filterBtn.dataset.filter;
    state.filter = filter;
    extensionFilterBtn
      .querySelectorAll(".extensions__filter")
      .forEach((btn) => btn.classList.remove("active-filter"));
    filterBtn.classList.add("active-filter");
    renderExtensions();
  });
}

function getFilteredExtensions() {
  if (state.filter === "active") {
    return state.extensions.filter((extension) => extension.isActive);
  }

  if (state.filter === "inactive") {
    return state.extensions.filter((extension) => !extension.isActive);
  }

  return state.extensions;
}

function toggleExtensions() {
  extensionList.addEventListener("change", (e) => {
    if (!e.target.matches(".extension-card__toggle-checkbox")) return;
    const id = Number(e.target.dataset.id);
    const extension = state.extensions.find((extension) => extension.id === id);
    if (!extension) return;
    extension.isActive = e.target.checked;
    renderExtensions();
  });
}

function removeExtensions() {
  extensionList.addEventListener("click", (e) => {
    const removeBtn = e.target.closest(".extension-card__remove");
    if (!removeBtn) return;
    const id = Number(removeBtn.dataset.id);
    state.extensions = state.extensions.filter(
      (extension) => extension.id !== id,
    );
    renderExtensions();
  });
}

function renderExtensions() {
  const html = getFilteredExtensions()
    .map((extension) => {
      return `<div class="extension-card">
                    <div class="extension-card__content">
                        <img class="extension-card__logo" src="${extension.logo}" alt="" width="60" height="60">
                        <div class="extension-card__details">
                            <h2 class="extension-card__title">${extension.name}</h2>
                            <p class="extension-card__description">${extension.description}</p>
                        </div>
                    </div>
                    <div class="extension-card__actions">
                        <button type="button" class="extension-card__remove" data-id="${extension.id}">Remove</button>
                        <div class="extension-card__toggle">
                            <input type="checkbox" id="extension-${extension.id}" class="extension-card__toggle-checkbox" data-id="${extension.id}" ${extension.isActive ? "checked" : ""}>
                            <label for="extension-${extension.id}" class="extension-card__toggle-label">
                                <span class="extension-card__toggle-slider"></span>
                            </label>
                        </div>
                    </div>
                </div>`;
    })
    .join("");
  extensionList.innerHTML = html;
}

function initTheme() {
  const savedTheme = localStorage.getItem("savedTheme") || "light";
  setTheme(savedTheme);
  updateThemeUI();

  themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.dataset.theme;
    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    setTheme(nextTheme);
    updateThemeUI();
    saveThemeToStorage();
  });
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
}

function updateThemeUI() {
  const themeIcon = document.getElementById("theme-toggle__icon");
  const logo = document.querySelector(".header__logo");
  const currentTheme = document.documentElement.dataset.theme;

  if (currentTheme === "dark") {
    themeIcon.src = "./assets/images/icon-sun.svg";
    logo.src = "./assets/images/logo-dark.svg";
  } else {
    themeIcon.src = "./assets/images/icon-moon.svg";
    logo.src = "./assets/images/logo-light.svg";
  }
}

function saveThemeToStorage() {
  localStorage.setItem("savedTheme", document.documentElement.dataset.theme);
}

async function init() {
  await getExtensions();
  renderExtensions();
  removeExtensions();
  filterExtensions();
  toggleExtensions();
  initTheme();
}

init();
