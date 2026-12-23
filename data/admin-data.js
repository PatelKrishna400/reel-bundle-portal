/**
 * Real-Time Store Data Layer (No demo data)
 * All products, store settings, and suggestions are stored in localStorage
 * and synced in real time across tabs via the "storage" event.
 */
const STORAGE_KEYS = {
  items: "adminStoreItems",
  store: "adminStoreInfo",
  views: "adminStoreViews"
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
    category: "AI Reels",
    price: 0,
    type: "free",
    popular: true,
    date: "2026-12-22",
    badge: "Free",
    photo: "../assets/ai-miniature-reels.jpg",
    link: "https://filespay.vip/fw8yhikht6h5",
    description: "Free AI miniature reels bundle."
  },
  {
    id: "4k-reels-bundle",
    title: "4K REELS BUNDLE",
    category: "Reels",
    price: 0,
    type: "free",
    popular: true,
    date: "2026-12-23",
    badge: "Free",
    photo: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=600&q=80",
    link: "https://filespay.vip/r85hgzug6fmi",
    description: "Ultra HD 4K reels bundle."
  },
  {
    id: "mad-scientist-voice-reels",
    title: "MAD SCIENTIST VOICE REELS",
    category: "AI Reels",
    price: 0,
    type: "free",
    popular: true,
    date: "2026-12-23",
    badge: "Free",
    photo: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=600&q=80",
    link: "https://filespay.vip/mrpp0p75juje",
    description: "Mad scientist voiceover reels bundle."
  },
  {
    id: "money-motivational-reels-bundle",
    title: "MONEY MOTIVATIONAL REELS BUNDLE",
    category: "Motivational",
    price: 0,
    type: "free",
    popular: true,
    date: "2026-12-23",
    badge: "Free",
    photo: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=600&q=80",
    link: "https://flezen.com/s/dclksd9bjlnm94k69h60xorsdv8l-6a",
    description: "Money & finance motivational reels bundle."
  },
  {
    id: "travel-reels-bundle",
    title: "TRAVEL REELS BUNDLE",
    category: "Travel",
    price: 0,
    type: "free",
    popular: true,
    date: "2026-12-23",
    badge: "Free",
    photo: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80",
    link: "https://flezen.com/s/dclksthbjlnm9k7nt1i0sdimitrcyqo",
    description: "Cinematic travel reels bundle."
  },
  {
    id: "1400-motivational-reels",
    title: "1400+ MOTIVATIONAL REELS",
    category: "Motivational",
    price: 0,
    type: "free",
    popular: true,
    date: "2026-12-23",
    badge: "Free",
    photo: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=600&q=80",
    link: "https://flezen.com/s/dclktg1bjlnm95cr298g6qe1977art8",
    description: "1400+ motivational reels pack."
  },
  {
    id: "1300-motivational-reels",
    title: "1300+ MOTIVATIONAL REELS",
    category: "Motivational",
    price: 0,
    type: "free",
    popular: true,
    date: "2026-12-23",
    badge: "Free",
    photo: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80",
    link: "https://flezen.com/s/dclktv9bjlnm94k69i80t3hntzx5paa",
    description: "1300+ motivational reels pack."
  },
  {
    id: "1000-motivational-reels",
    title: "1000+ MOTIVATIONAL REELS",
    category: "Motivational",
    price: 0,
    type: "free",
    popular: false,
    date: "2026-12-23",
    badge: "Free",
    photo: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80",
    link: "https://flezen.com/s/dclkudhbjlnm9j7asr7g_5isq5ufovi",
    description: "1000+ motivational reels pack."
  },
  {
    id: "500-nature-reels",
    title: "500+ NATURE REELS",
    category: "Nature",
    price: 0,
    type: "free",
    popular: true,
    date: "2026-12-23",
    badge: "Free",
    photo: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=600&q=80",
    link: "https://flezen.com/s/dcll051bjlnm95cr2bs0mfrx1-_lcd4",
    description: "500+ peaceful nature reels pack."
  },
  {
    id: "500-ai-tech-reels",
    title: "500+ AI TECH REELS",
    category: "AI Reels",
    price: 0,
    type: "free",
    popular: true,
    date: "2026-12-23",
    badge: "Free",
    photo: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80",
    link: "https://flezen.com/s/dcll0lhbjlnm9ih6078gjajdpooihdi",
    description: "500+ AI & technology reels pack."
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

function getItemViews() {
  const saved = readJson(STORAGE_KEYS.views, {});
  return saved && typeof saved === "object" ? saved : {};
}

function saveItemViews(views) {
  localStorage.setItem(STORAGE_KEYS.views, JSON.stringify(views));
}

function incrementItemView(itemId) {
  if (!itemId) return 0;
  const views = getItemViews();
  const next = (Number(views[itemId]) || 0) + 1;
  views[itemId] = next;
  saveItemViews(views);

  if (window.firebaseDB) {
    try {
      window.firebaseDB
        .ref("views/" + itemId)
        .transaction((current) => (Number(current) || 0) + 1);
    } catch (err) {
      console.warn("Firebase view increment failed:", err);
    }
  }
  return next;
}

/**
 * Subscribe to real-time updates from Firebase Realtime Database.
 * Calls onUpdate() whenever `items`, `store`, or `views` changes in Firebase.
 */
function subscribeFirebaseData(onUpdate) {
  if (!window.firebaseDB) return;

  try {
    window.firebaseDB.ref("items").on("value", (snapshot) => {
      const val = snapshot.val();
      if (val) {
        const list = Array.isArray(val) ? val.filter(Boolean) : Object.values(val);
        if (list.length > 0) {
          saveStoreItems(list);
          if (typeof onUpdate === "function") onUpdate();
        }
      }
    });

    window.firebaseDB.ref("store").on("value", (snapshot) => {
      const val = snapshot.val();
      if (val && typeof val === "object") {
        saveStoreInfo({ ...EMPTY_STORE_INFO, ...val });
        if (typeof onUpdate === "function") onUpdate();
      }
    });

    window.firebaseDB.ref("views").on("value", (snapshot) => {
      const val = snapshot.val();
      if (val && typeof val === "object") {
        saveItemViews(val);
        if (typeof onUpdate === "function") onUpdate();
      }
    });
  } catch (err) {
    console.warn("Firebase realtime sync failed:", err);
  }
}
