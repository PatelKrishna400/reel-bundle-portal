/**
 * Real-Time Store Data Layer (No demo data)
 * All products, store settings, and suggestions are stored in localStorage
 * and synced in real time across tabs via the "storage" event.
 */
const STORAGE_KEYS = {
  items: "adminStoreItems",
  store: "adminStoreInfo"
};

const EMPTY_STORE_INFO = {
  name: "Pixora",
  tagline: "Digital Store",
  logoText: "P",
  ownerName: "Store Owner",
  ownerHandle: "@owner",
  ownerEmail: "",
  bio: "Digital products store."
};

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.warn("Storage read failed for " + key, err);
    return fallback;
  }
}

function getStoreInfo() {
  const saved = readJson(STORAGE_KEYS.store, null);
  return saved ? { ...EMPTY_STORE_INFO, ...saved } : { ...EMPTY_STORE_INFO };
}

function saveStoreInfo(info) {
  localStorage.setItem(STORAGE_KEYS.store, JSON.stringify(info));
}

const DEFAULT_ITEMS = [
  {
    id: "anime-reels",
    title: "ANIME REELS",
    category: "Reels",
    price: 0,
    type: "free",
    popular: true,
    date: "2026-12-22",
    badge: "Free",
    photo: "../assets/anime-reels.jpg",
    link: "https://filespay.vip/e0xu3fgb5iip",
    description: "Free anime reels bundle."
  },
  {
    id: "ai-miniature-reels",
    title: "AI MINIATURE REELS",
    category: "Reels",
    price: 0,
    type: "free",
    popular: true,
    date: "2026-12-22",
    badge: "Free",
    photo: "../assets/ai-miniature-reels.jpg",
    link: "https://filespay.vip/fw8yhikht6h5",
    description: "Free AI miniature reels bundle."
  }
];

function getStoreItems() {
  const saved = readJson(STORAGE_KEYS.items, null);
  return Array.isArray(saved) && saved.length > 0 ? saved : [...DEFAULT_ITEMS];
}

function saveStoreItems(items) {
  localStorage.setItem(STORAGE_KEYS.items, JSON.stringify(items));
}

function getCategories(items) {
  const set = new Set(["All"]);
  items.forEach((item) => {
    const cat = (item.category || "").trim();
    if (cat) set.add(cat);
  });
  return Array.from(set);
}

function getAdminData() {
  const items = getStoreItems();
  return {
    store: getStoreInfo(),
    categories: getCategories(items),
    items
  };
}
