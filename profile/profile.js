(function () {
  function renderStoreHeader() {
    const info = getStoreInfo();
    const items = getStoreItems();

    document.getElementById("logoMark").textContent = info.logoText || "P";
    document.getElementById("storeName").textContent = info.name || "Store";
    document.getElementById("ownerAvatar").textContent = (info.ownerName || "S").charAt(0).toUpperCase();
    document.getElementById("ownerName").textContent = info.ownerName || "Store Owner";
    document.getElementById("ownerHandle").textContent = info.ownerHandle || "@owner";
    document.getElementById("ownerBio").textContent = info.ownerEmail
      ? info.ownerEmail
      : info.bio || "Digital products store.";

    document.getElementById("infoStoreName").textContent = info.name || "Store";
    document.getElementById("infoProductCount").textContent = items.length;
    document.getElementById("infoEmail").textContent = info.ownerEmail || "-";
  }

  // Real-time cross-tab sync
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEYS.store || e.key === STORAGE_KEYS.items) {
      renderStoreHeader();
    }
  });

  // Real-time Firebase sync
  if (typeof subscribeFirebaseData === "function") {
    subscribeFirebaseData(renderStoreHeader);
  }

  renderStoreHeader();
})();
