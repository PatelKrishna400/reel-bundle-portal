(function () {
  let adminData = getAdminData();

  const state = {
    search: "",
    category: "All",
    sort: "popular"
  };

  // Elements
  const logoMark = document.getElementById("logoMark");
  const storeName = document.getElementById("storeName");
  const storeTagline = document.getElementById("storeTagline");
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const filterToggleBtn = document.getElementById("filterToggleBtn");
  const filterPanel = document.getElementById("filterPanel");
  const filterDot = document.getElementById("filterDot");
  const sortFilterChips = document.getElementById("sortFilterChips");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");
  const applyFiltersBtn = document.getElementById("applyFiltersBtn");
  const categoryList = document.getElementById("categoryList");
  const productGrid = document.getElementById("productGrid");
  const resultsCount = document.getElementById("resultsCount");
  const activeFilterLabel = document.getElementById("activeFilterLabel");
  const emptyState = document.getElementById("emptyState");
  const emptyTitle = emptyState.querySelector("h3");
  const emptyDesc = emptyState.querySelector("p");
  const emptyResetBtn = document.getElementById("emptyResetBtn");

  function renderHeader() {
    logoMark.textContent = adminData.store.logoText || "P";
    storeName.textContent = adminData.store.name || "Store";
    storeTagline.textContent = adminData.store.tagline || "Digital Store";
    document.title = `${adminData.store.name || "Store"} — Digital Store`;
  }

  function renderCategories() {
    if (!adminData.categories.includes(state.category)) {
      state.category = "All";
    }
    categoryList.innerHTML = "";
    adminData.categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-pill" + (state.category === cat ? " active" : "");
      btn.textContent = cat;
      btn.addEventListener("click", () => {
        state.category = cat;
        renderCategories();
        renderProducts();
      });
      categoryList.appendChild(btn);
    });
  }

  function getFilteredItems() {
    const query = state.search.trim().toLowerCase();

    let items = adminData.items.filter((item) => {
      const matchesCategory =
        state.category === "All" || item.category === state.category;

      const matchesSearch =
        !query ||
        (item.title || "").toLowerCase().includes(query) ||
        (item.category || "").toLowerCase().includes(query) ||
        (item.description || "").toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });

    switch (state.sort) {
      case "newest":
        items.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
        break;
      case "popular":
      default:
        items.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));
        break;
    }

    return items;
  }

  function updateFilterIndicator() {
    const hasFilter = state.sort !== "popular";
    filterDot.classList.toggle("hidden", !hasFilter);

    activeFilterLabel.textContent = state.category !== "All" ? state.category : "";
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str == null ? "" : String(str);
    return div.innerHTML;
  }

  function renderProducts() {
    const items = getFilteredItems();
    updateFilterIndicator();

    resultsCount.textContent = `${items.length} ${items.length === 1 ? "item" : "items"}`;

    if (adminData.items.length === 0) {
      productGrid.innerHTML = "";
      emptyTitle.textContent = "No products yet";
      emptyDesc.textContent = "Products added from the admin panel will appear here in real time.";
      emptyResetBtn.classList.add("hidden");
      emptyState.classList.remove("hidden");
      return;
    }

    emptyResetBtn.classList.remove("hidden");

    if (items.length === 0) {
      productGrid.innerHTML = "";
      emptyTitle.textContent = "No products found";
      emptyDesc.textContent = "Try a different keyword or reset your filters.";
      emptyResetBtn.textContent = "Show all items";
      emptyResetBtn.dataset.mode = "reset";
      emptyState.classList.remove("hidden");
      return;
    }

    emptyState.classList.add("hidden");
    const viewsMap = getItemViews();
    productGrid.innerHTML = items
      .map((item) => {
        const badgeHtml = item.badge
          ? `<span class="card-badge free">${escapeHtml(item.badge)}</span>`
          : "";
        const photoUrl = item.photo || "https://placehold.co/600x450/f8f9fc/6b7280?text=No+Image";
        const viewCount = Number(viewsMap[item.id]) || 0;

        return `
          <article class="product-card">
            <div class="card-media">
              <img src="${escapeHtml(photoUrl)}" alt="${escapeHtml(item.title)}" loading="lazy">
              ${badgeHtml}
            </div>
            <div class="card-body">
              <div class="card-meta">
                <span class="card-category">${escapeHtml(item.category || "Item")}</span>
                <span class="card-views" data-view-id="${escapeHtml(item.id)}" title="${viewCount} views">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                  <span class="view-num">${viewCount}</span>
                </span>
              </div>
              <h2 class="card-title">${escapeHtml(item.title)}</h2>
              <p class="card-desc">${escapeHtml(item.description || "")}</p>
              <a class="open-btn" data-item-id="${escapeHtml(item.id)}" href="${escapeHtml(item.link || "#")}" target="_blank" rel="noopener noreferrer">
                <span>Open</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                  <path d="M7 17 17 7M7 7h10v10"></path>
                </svg>
              </a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function resetAllFilters() {
    state.search = "";
    state.category = "All";
    state.sort = "popular";

    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");

    sortFilterChips.querySelectorAll(".chip").forEach((c) => {
      c.classList.toggle("active", c.dataset.sort === "popular");
    });

    renderCategories();
    renderProducts();
  }

  function syncData() {
    adminData = getAdminData();
    renderHeader();
    renderCategories();
    renderProducts();
  }

  // Events
  searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    clearSearchBtn.classList.toggle("hidden", !state.search);
    renderProducts();
  });

  clearSearchBtn.addEventListener("click", () => {
    state.search = "";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    searchInput.focus();
    renderProducts();
  });

  filterToggleBtn.addEventListener("click", () => {
    const isOpen = !filterPanel.classList.contains("hidden");
    filterPanel.classList.toggle("hidden", isOpen);
    filterToggleBtn.classList.toggle("active", !isOpen);
    filterToggleBtn.setAttribute("aria-expanded", String(!isOpen));
  });

  applyFiltersBtn.addEventListener("click", () => {
    filterPanel.classList.add("hidden");
    filterToggleBtn.classList.remove("active");
    filterToggleBtn.setAttribute("aria-expanded", "false");
  });

  sortFilterChips.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    state.sort = chip.dataset.sort;
    sortFilterChips.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    renderProducts();
  });

  resetFiltersBtn.addEventListener("click", resetAllFilters);
  emptyResetBtn.addEventListener("click", resetAllFilters);

  // Increment individual view count on Open button click
  productGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".open-btn");
    if (!btn) return;
    const itemId = btn.dataset.itemId;
    if (!itemId) return;
    const nextCount = incrementItemView(itemId);
    const numEl = productGrid.querySelector(`[data-view-id="${itemId}"] .view-num`);
    if (numEl) numEl.textContent = nextCount;
  });

  // Real-time cross-tab sync
  window.addEventListener("storage", (e) => {
    if (
      e.key === STORAGE_KEYS.items ||
      e.key === STORAGE_KEYS.store ||
      e.key === STORAGE_KEYS.views
    ) {
      syncData();
    }
  });

  // Real-time Firebase sync
  if (typeof subscribeFirebaseData === "function") {
    subscribeFirebaseData(syncData);
  }

  // Initial render
  syncData();
})();
