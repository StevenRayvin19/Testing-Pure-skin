const products = [
  { name: "Pure Skin Clear Dew Lip Oil", category: "lip", skins: ["normal", "dry"], price: 45000, rating: "4.9", image: "clear dew lip oil.jpeg", ingredients: "Jojoba Oil, Vitamin E, Squalane, Clear Gloss Complex", benefits: "Melembapkan bibir kering, memberi kilau natural, dan membuat bibir terasa lebih halus.", description: "Lip oil clear untuk tampilan natural. Cocok untuk bibir normal atau kering." },
  { name: "Pure Skin Rose Clay Tint Lip Oil", category: "lip", skins: ["normal", "dry", "brightening"], price: 49000, rating: "4.8", image: "rose clay tint lip oil.jpeg", ingredients: "Rosehip Oil, Vitamin E, Shea Butter, Soft Pink Pigment", benefits: "Memberi warna rose pink lembut, menjaga kelembapan bibir, dan membuat tampilan lebih segar.", description: "Lip oil rose pink soft yang memberi warna segar dan natural." },
  { name: "Pure Skin Terracotta Glow Lip Oil", category: "lip", skins: ["normal", "dry"], price: 49000, rating: "4.8", image: "terracotta glow lip oil.jpeg", ingredients: "Argan Oil, Vitamin E, Squalane, Warm Tint Pigment", benefits: "Melembapkan bibir, memberi warna hangat, dan menghasilkan efek glow natural.", description: "Lip oil warna coklat bata dengan efek glow yang hangat." },
  { name: "Pure Skin Mocha Nude Lip Oil", category: "lip", skins: ["normal", "dry"], price: 49000, rating: "4.9", image: "mocha nude lip oil.jpeg", ingredients: "Jojoba Oil, Coconut Oil, Vitamin E, Nude Tint Pigment", benefits: "Membuat bibir lembap, terlihat lembut, dan cocok untuk tampilan natural sehari-hari.", description: "Lip oil warna mocha nude untuk tampilan lembut dan elegan." },
  { name: "Pure Skin Ceramide Daily Moisturizer", category: "moisturizer", skins: ["normal", "dry"], price: 85000, rating: "4.7", image: "ceramide daily moisturizer.jpeg", ingredients: "Ceramide, Hyaluronic Acid, Glycerin, Panthenol", benefits: "Menjaga skin barrier, melembapkan kulit, dan membantu kulit terasa lebih lembut.", description: "Moisturizer dengan ceramide untuk menjaga skin barrier kulit normal dan kering." },
  { name: "Pure Skin Centella Calm Moisturizer", category: "moisturizer", skins: ["acne"], price: 95000, rating: "4.8", image: "centella calm moisturizer.jpeg", ingredients: "Centella Asiatica, Cica, Panthenol, Green Tea", benefits: "Menenangkan kulit berjerawat, mengurangi rasa tidak nyaman, dan menjaga kelembapan.", description: "Moisturizer centella dan cica untuk membantu menenangkan kulit berjerawat." },
  { name: "Pure Skin Niacinamide Glow Moisturizer", category: "moisturizer", skins: ["brightening"], price: 110000, rating: "4.9", image: "niacinamide glow moisturizer.jpeg", ingredients: "Niacinamide, Licorice Extract, Hyaluronic Acid, Vitamin B5", benefits: "Membantu kulit tampak lebih cerah, lembap, dan terlihat lebih sehat.", description: "Moisturizer untuk membantu kulit tampak lebih cerah dan lembap." },
  { name: "Pure Skin Retinol Repair Moisturizer", category: "moisturizer", skins: ["anti-aging"], price: 175000, rating: "4.8", image: "retinol repair moisturizer.jpeg", ingredients: "Retinol, Peptide, Ceramide, Hyaluronic Acid", benefits: "Membantu menyamarkan garis halus, menjaga elastisitas, dan merawat tekstur kulit.", description: "Moisturizer retinol ringan untuk menyamarkan garis halus." },
  { name: "Pure Skin Acne Care Toner", category: "toner", skins: ["acne"], price: 62000, rating: "4.7", image: "acne care toner.jpeg", ingredients: "Salicylic Acid, Tea Tree, Centella Asiatica, Witch Hazel", benefits: "Membantu merawat kulit acne-prone, menyegarkan, dan menjaga kulit terasa seimbang.", description: "Toner ringan untuk kulit acne-prone agar terasa lebih segar dan seimbang." },
  { name: "Pure Skin Hydra Balance Toner", category: "toner", skins: ["normal", "dry"], price: 55000, rating: "4.7", image: "hydra balance toner.jpeg", ingredients: "Hyaluronic Acid, Aloe Vera, Glycerin, Panthenol", benefits: "Memberi hidrasi ringan setelah mencuci wajah dan membantu kulit terasa lebih nyaman.", description: "Toner hydrating untuk menjaga kelembapan setelah mencuci wajah." },
  { name: "Pure Skin Bright Glow Toner", category: "toner", skins: ["brightening"], price: 68000, rating: "4.8", image: "bright glow toner.jpeg", ingredients: "Niacinamide, Vitamin C Derivative, Licorice Extract, Aloe Vera", benefits: "Membantu kulit kusam terlihat lebih segar, cerah, dan lembap.", description: "Toner untuk membantu kulit kusam terlihat lebih segar dan cerah." },
  { name: "Pure Skin Firming Renewal Toner", category: "toner", skins: ["anti-aging"], price: 88000, rating: "4.8", image: "firming renewal toner.jpeg", ingredients: "Peptide, Adenosine, Hyaluronic Acid, Green Tea", benefits: "Membantu kulit terasa lebih kenyal, halus, dan terhidrasi.", description: "Toner anti-aging untuk membantu kulit terasa lebih halus dan kenyal." },
  { name: "Pure Skin Cica Recovery Serum", category: "serum", skins: ["acne"], price: 125000, rating: "4.9", image: "cica recovery serum.jpeg", ingredients: "Centella Asiatica, Madecassoside, Panthenol, Zinc PCA", benefits: "Menenangkan kulit berjerawat, membantu merawat kemerahan, dan menjaga skin barrier.", description: "Serum Centella Asiatica untuk membantu menenangkan kulit berjerawat." },
  { name: "Pure Skin Daily Hydration Serum", category: "serum", skins: ["normal", "dry"], price: 115000, rating: "4.8", image: "daily hydration serum.jpeg", ingredients: "Hyaluronic Acid, Glycerin, Aloe Vera, Betaine", benefits: "Memberikan hidrasi ringan, membuat kulit terasa lembap, dan nyaman dipakai harian.", description: "Serum hidrasi ringan untuk kulit normal dan kering." },
  { name: "Pure Skin Radiance Serum", category: "serum", skins: ["brightening"], price: 135000, rating: "4.8", image: "radiance serum.jpeg", ingredients: "Niacinamide, Alpha Arbutin, Vitamin C Derivative, Licorice Extract", benefits: "Membantu mencerahkan kulit kusam dan meratakan tampilan warna kulit.", description: "Serum untuk membantu mencerahkan kulit kusam dan meratakan warna kulit." },
  { name: "Pure Skin Youth Repair Serum", category: "serum", skins: ["anti-aging"], price: 165000, rating: "4.8", image: "youth repair serum.jpeg", ingredients: "Peptide, Retinol, Ceramide, Hyaluronic Acid", benefits: "Membantu menjaga elastisitas kulit dan merawat tanda penuaan dini.", description: "Serum anti-aging untuk membantu menjaga elastisitas kulit." },
  { name: "Pure Skin Daily Fresh Sunscreen", category: "sunscreen", skins: ["normal", "dry"], price: 72000, rating: "4.8", image: "daily fresh sunscreen.jpeg", ingredients: "UV Filter, Hyaluronic Acid, Aloe Vera, Vitamin E", benefits: "Melindungi kulit dari sinar UV dan tetap terasa ringan untuk pemakaian harian.", description: "Sunscreen ringan untuk pemakaian harian pada kulit normal dan kering." },
  { name: "Pure Skin Acne Guard Sunscreen", category: "sunscreen", skins: ["acne"], price: 65000, rating: "4.7", image: "acne guard sunscreen.jpeg", ingredients: "UV Filter, Tea Tree, Centella Asiatica, Zinc PCA", benefits: "Memberi perlindungan UV ringan dan nyaman untuk kulit acne-prone.", description: "Proteksi UV ringan untuk kulit acne-prone." },
  { name: "Pure Skin Glow Shield Sunscreen", category: "sunscreen", skins: ["brightening"], price: 70000, rating: "4.8", image: "glow shield sunscreen.jpeg", ingredients: "UV Filter, Niacinamide, Vitamin E, Aloe Vera", benefits: "Melindungi dari sinar UV sekaligus memberi efek cerah alami.", description: "Sunscreen dengan efek cerah alami untuk pemakaian harian." },
  { name: "Pure Skin Age Defense Sunscreen", category: "sunscreen", skins: ["anti-aging"], price: 92000, rating: "4.8", image: "age defense sunscreen.jpeg", ingredients: "UV Filter, Peptide, Vitamin E, Hyaluronic Acid", benefits: "Membantu melindungi kulit dari paparan UV dan mendukung perawatan anti-aging.", description: "Sunscreen anti-aging untuk membantu melindungi kulit dari paparan UV." }
];

const defaultReviews = [
  { name: "Maya", skin: "dry", category: "lip", rating: "5", comment: "Clear Dew nyaman untuk bibir kering dan hasilnya natural." },
  { name: "Nadya", skin: "acne", category: "toner", rating: "4", comment: "Toner acne terasa ringan dan tidak membuat kulit makin kering." }
];
const reviewStorageKey = "pureSkinReviews";
let reviews = loadSavedReviews();
const filterState = { category: "all", skin: "all", price: "all" };
const orderStorageKey = "pureSkinOrder";
const invoiceStorageKey = "pureSkinInvoice";
const invoiceHistoryStorageKey = "pureSkinInvoiceHistory";
const cartStorageKey = "pureSkinCart";
const maxQuantity = 99;
// Daftar metode pembayaran
const paymentMethods = {
  bca: {
    label: "Transfer Bank - BCA",
    group: "Transfer Bank",
    instruction: "Nomor rekening resmi BCA belum diatur pada prototype. Hubungi admin Pure Skin untuk memperoleh detail pembayaran."
  },

  mandiri: {
    label: "Transfer Bank - Bank Mandiri",
    group: "Transfer Bank",
    instruction: "Nomor rekening resmi Bank Mandiri belum diatur pada prototype. Hubungi admin Pure Skin untuk memperoleh detail pembayaran."
  },

  bni: {
    label: "Transfer Bank - BNI",
    group: "Transfer Bank",
    instruction: "Nomor rekening resmi BNI belum diatur pada prototype. Hubungi admin Pure Skin untuk memperoleh detail pembayaran."
  },

  gopay: {
    label: "Dompet Digital - GoPay",
    group: "Dompet Digital",
    instruction: "Nomor akun resmi GoPay belum diatur pada prototype. Hubungi admin Pure Skin untuk memperoleh detail pembayaran."
  },

  ovo: {
    label: "Dompet Digital - OVO",
    group: "Dompet Digital",
    instruction: "Nomor akun resmi OVO belum diatur pada prototype. Hubungi admin Pure Skin untuk memperoleh detail pembayaran."
  },

  dana: {
    label: "Dompet Digital - DANA",
    group: "Dompet Digital",
    instruction: "Nomor akun resmi DANA belum diatur pada prototype. Hubungi admin Pure Skin untuk memperoleh detail pembayaran."
  },

  cod: {
    label: "COD (Bayar di Tempat)",
    group: "Metode Lain",
    instruction: "Pembayaran dilakukan kepada kurir saat pesanan diterima."
  }
};


// Daftar voucher promo
const promoRules = {
  PURE10: {
    type: "percent",
    value: 10,
    minimum: 100000,
    maximumDiscount: 30000,
    description: "Diskon 10% (maksimal Rp30.000)"
  },

  HEMAT20: {
    type: "fixed",
    value: 20000,
    minimum: 150000,
    description: "Potongan Rp20.000"
  }
};
const quantityState = {};

function clampQuantity(value) {
  const number = parseInt(value, 10);
  if (isNaN(number) || number < 1) return 1;
  return number > maxQuantity ? maxQuantity : number;
}
function loadOrder() {
  try {
    const order = JSON.parse(localStorage.getItem(orderStorageKey));
    if (!order || !Array.isArray(order.items)) return null;
    const items = order.items.filter(function (item) { return products[item.index]; });
    return items.length ? { items: items } : null;
  } catch (error) {
    return null;
  }
}
function saveOrder(order) { localStorage.setItem(orderStorageKey, JSON.stringify(order)); }

function loadCart() {
  try {
    const cart = JSON.parse(localStorage.getItem(cartStorageKey));
    if (!cart || !Array.isArray(cart.items)) return { items: [] };
    return { items: cart.items.filter(function (item) { return products[item.index]; }) };
  } catch (error) {
    return { items: [] };
  }
}
function saveCart(cart) { localStorage.setItem(cartStorageKey, JSON.stringify(cart)); }
function addToCart(index, qty) {
  const cart = loadCart();
  const existing = cart.items.find(function (item) { return item.index === index; });
  if (existing) {
    existing.qty = clampQuantity(existing.qty + qty);
  } else {
    cart.items.push({ index: index, qty: clampQuantity(qty) });
  }
  saveCart(cart);
  updateCartBadge();
  return cart;
}
function getCartCount() {
  return loadCart().items.reduce(function (sum, item) { return sum + item.qty; }, 0);
}
function updateCartBadge() {
  const count = getCartCount();
  document.querySelectorAll("[data-cart-count]").forEach(function (badge) {
    badge.textContent = count;
    badge.classList.toggle("hidden", count === 0);
  });
}
function loadInvoice() {
  try { return JSON.parse(localStorage.getItem(invoiceStorageKey)); } catch (error) { return null; }
}
function formatDateTime(isoString) {
  return new Date(isoString).toLocaleString("id-ID", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
}
function generateTransactionId() {
  const now = new Date();

  const pad = function (number) {
    return String(number).padStart(2, "0");
  };

  const datePart =
    now.getFullYear() +
    pad(now.getMonth() + 1) +
    pad(now.getDate());

  const timePart =
    pad(now.getHours()) +
    pad(now.getMinutes()) +
    pad(now.getSeconds());

  let history = [];

  try {
    const saved = JSON.parse(
      localStorage.getItem(invoiceHistoryStorageKey) || "[]"
    );

    if (Array.isArray(saved)) history = saved;

  } catch (error) {
    history = [];
  }

  const knownIds = history.map(function (item) {
    return item.orderId || item.number;
  });

  const currentInvoice = loadInvoice();

  if (currentInvoice) {
    knownIds.push(currentInvoice.orderId || currentInvoice.number);
  }

  let transactionId;

  do {
    transactionId =
      "PS-" +
      datePart +
      "-" +
      timePart +
      "-" +
      String(Math.floor(100000 + Math.random() * 900000));

  } while (knownIds.includes(transactionId));

  return transactionId;
}

function loadSavedReviews() {
  const savedReviews = localStorage.getItem(reviewStorageKey);
  if (!savedReviews) return defaultReviews.slice();
  try {
    const parsedReviews = JSON.parse(savedReviews);
    return Array.isArray(parsedReviews) ? parsedReviews : defaultReviews.slice();
  } catch (error) {
    return defaultReviews.slice();
  }
}
function saveReviewsToStorage() { localStorage.setItem(reviewStorageKey, JSON.stringify(reviews)); }
function formatRupiah(value) { return "Rp" + Number(value).toLocaleString("id-ID"); }
function formatLabel(value) {
  const labels = { moisturizer: "Moisturizer", sunscreen: "Sunscreen", serum: "Serum", toner: "Toner", lip: "Lip Care", acne: "Acne", normal: "Normal", dry: "Dry", brightening: "Brightening", "anti-aging": "Anti-aging", all: "Semua" };
  return labels[value] || value;
}
function safeText(value) {
  return String(value).replace(/[&<>"]/g, function (char) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[char]; });
}
function getProductSkins(product) { return Array.isArray(product.skins) ? product.skins : [product.skin || "all"]; }
function getProductId() { return Number(new URLSearchParams(window.location.search).get("id")); }

function initCatalogPage() {
  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");
  const resetFilter = document.getElementById("resetFilter");
  const resultCount = document.getElementById("resultCount");
  const productGrid = document.getElementById("productGrid");

  const categoryFilter = document.getElementById("categoryFilter");
  const skinFilter = document.getElementById("skinFilter");
  const priceFilter = document.getElementById("priceFilter");

  if (!productGrid) return;

  function updateFilterSummaries() {
    const categoryText = categoryFilter.options[categoryFilter.selectedIndex].text;
    const skinText = skinFilter.options[skinFilter.selectedIndex].text;
    const priceText = priceFilter.options[priceFilter.selectedIndex].text;

    document.getElementById("categoryFilterSummary").textContent =
      categoryFilter.value === "all" ? "Semua kategori" : categoryText;

    document.getElementById("skinFilterSummary").textContent =
      skinFilter.value === "all" ? "Semua kondisi kulit" : skinText;

    document.getElementById("priceFilterSummary").textContent =
      priceFilter.value === "all" ? "Semua harga" : priceText;
  }

  [categoryFilter, skinFilter, priceFilter].forEach(function (select) {
    select.addEventListener("change", function () {
      filterState.category = categoryFilter.value;
      filterState.skin = skinFilter.value;
      filterState.price = priceFilter.value;

      updateFilterSummaries();
      renderCatalog();
    });
  });

  updateFilterSummaries();

  function getFilteredProducts() {
    const keyword = searchInput.value.toLowerCase().trim();

    let filteredProducts = products.filter(function (product) {
      const productSkins = getProductSkins(product);

      const skinText = productSkins.map(function (skin) {
        return formatLabel(skin) + " " + skin;
      }).join(" ").toLowerCase();

      const searchMatch =
        product.name.toLowerCase().includes(keyword) ||
        product.description.toLowerCase().includes(keyword) ||
        formatLabel(product.category).toLowerCase().includes(keyword) ||
        product.category.toLowerCase().includes(keyword) ||
        skinText.includes(keyword);

      const categoryMatch =
        filterState.category === "all" ||
        product.category === filterState.category;

      const skinMatch =
        filterState.skin === "all" ||
        productSkins.includes(filterState.skin);

      let priceMatch = true;

      if (filterState.price === "under-50000")
        priceMatch = product.price < 50000;

      if (filterState.price === "50000-100000")
        priceMatch = product.price >= 50000 && product.price <= 100000;

      if (filterState.price === "100000-200000")
        priceMatch = product.price > 100000 && product.price <= 200000;

      if (filterState.price === "over-200000")
        priceMatch = product.price > 200000;

      return searchMatch && categoryMatch && skinMatch && priceMatch;
    });

    if (sortSelect.value === "az")
      filteredProducts.sort((a, b) => a.name.localeCompare(b.name));

    if (sortSelect.value === "za")
      filteredProducts.sort((a, b) => b.name.localeCompare(a.name));

    if (sortSelect.value === "low")
      filteredProducts.sort((a, b) => a.price - b.price);

    if (sortSelect.value === "high")
      filteredProducts.sort((a, b) => b.price - a.price);

    return filteredProducts;
  }

  function renderCatalog() {
    const filteredProducts = getFilteredProducts();

    resultCount.textContent = filteredProducts.length;

    if (filteredProducts.length === 0) {
      productGrid.innerHTML =
        '<p class="col-span-full rounded-2xl border border-[#dfd2c7] bg-white/70 p-8 text-center text-taupe">Produk tidak ditemukan. Coba kata kunci atau filter lain.</p>';
      return;
    }

    productGrid.innerHTML = filteredProducts.map(function (product) {
      const productIndex = products.indexOf(product);

      const tags = getProductSkins(product).map(function (skin) {
        return '<span class="rounded-full bg-blush px-3 py-1 text-sm font-bold text-espresso">' +
          formatLabel(skin) + '</span>';
      }).join("");

      return '<article class="overflow-hidden rounded-3xl border border-[#dfd2c7] bg-white/75 shadow-xl shadow-[#563a2b]/10">' +
        '<img src="' + safeText(product.image) + '" alt="' + safeText(product.name) + '" class="h-64 w-full object-cover">' +
        '<div class="p-5">' +
        '<p class="text-xs font-bold uppercase tracking-[.18em] text-terracotta">' + formatLabel(product.category) + '</p>' +
        '<h3 class="mt-2 text-xl font-bold">' + safeText(product.name) + '</h3>' +
        '<p class="mt-3 leading-7 text-taupe">' + safeText(product.description) + '</p>' +
        '<p class="mt-4 text-lg font-bold text-espresso">' + formatRupiah(product.price) + '</p>' +
        '<p class="mt-1 font-bold text-terracotta">Penilaian ' + product.rating + '/5</p>' +
        '<div class="mt-4 flex flex-wrap gap-2">' + tags + '</div>' +

        '<div class="mt-5 flex items-center gap-3">' +
        '<div class="flex items-center rounded-full border border-[#dfd2c7] bg-white">' +
        '<button type="button" data-qty-action="minus" data-index="' + productIndex + '" class="h-11 w-11 rounded-full text-xl font-bold text-taupe transition hover:text-terracotta" aria-label="Kurangi jumlah">&minus;</button>' +
        '<input type="number" id="qty-' + productIndex + '" data-qty-input data-index="' + productIndex + '" value="' + (quantityState[productIndex] || 1) + '" min="1" max="' + maxQuantity + '" class="qty-input w-10 bg-transparent text-center font-bold outline-none" aria-label="Jumlah produk">' +
        '<button type="button" data-qty-action="plus" data-index="' + productIndex + '" class="h-11 w-11 rounded-full text-xl font-bold text-taupe transition hover:text-terracotta" aria-label="Tambah jumlah">+</button>' +
        '</div>' +
        '<button type="button" data-buy data-index="' + productIndex + '" class="flex-1 rounded-full bg-terracotta px-5 py-3 font-bold text-white transition hover:bg-espresso">Beli</button>' +
        '</div>' +

        '<button type="button" data-add-cart data-index="' + productIndex + '" class="mt-3 w-full rounded-full border-2 border-terracotta px-5 py-3 font-bold text-terracotta transition hover:bg-terracotta hover:text-white">+ Tambah ke Keranjang</button>' +
        '<a href="detail.html?id=' + productIndex + '" class="mt-3 inline-flex w-full justify-center rounded-full bg-blush px-5 py-3 font-bold text-cocoa transition hover:bg-terracotta hover:text-white">Klik Detail</a>' +
        '</div></article>';
    }).join("");
  }

  productGrid.addEventListener("click", function (event) {
    const button = event.target.closest("[data-qty-action], [data-buy], [data-add-cart]");

    if (!button) return;

    const index = Number(button.dataset.index);
    const qtyInput = document.getElementById("qty-" + index);

    if (button.dataset.qtyAction) {
      const change = button.dataset.qtyAction === "plus" ? 1 : -1;
      qtyInput.value = quantityState[index] =
        clampQuantity(Number(qtyInput.value) + change);
      return;
    }

    if (button.dataset.addCart !== undefined) {
      addToCart(index, clampQuantity(qtyInput.value));

      const originalLabel = button.textContent;
      button.textContent = "✓ Ditambahkan ke Keranjang";
      button.disabled = true;

      setTimeout(function () {
        button.textContent = originalLabel;
        button.disabled = false;
      }, 1200);

      return;
    }

    saveOrder({
      items: [{
        index: index,
        qty: clampQuantity(qtyInput.value)
      }]
    });

    window.location.href = "checkout.html";
  });

  productGrid.addEventListener("change", function (event) {
    if (!event.target.matches("[data-qty-input]")) return;

    const index = Number(event.target.dataset.index);

    event.target.value = quantityState[index] =
      clampQuantity(event.target.value);
  });

  searchInput.addEventListener("input", renderCatalog);
  sortSelect.addEventListener("change", renderCatalog);

  resetFilter.addEventListener("click", function () {
    searchInput.value = "";
    sortSelect.value = "default";

    filterState.category = "all";
    filterState.skin = "all";
    filterState.price = "all";

    categoryFilter.value = "all";
    skinFilter.value = "all";
    priceFilter.value = "all";

    updateFilterSummaries();
    renderCatalog();
  });

  renderCatalog();
}

  function getFilteredProducts() {
    const keyword = searchInput.value.toLowerCase().trim();
    let filteredProducts = products.filter(function (product) {
      const productSkins = getProductSkins(product);
      const skinText = productSkins.map(formatLabel).join(" ").toLowerCase();
      const searchMatch = product.name.toLowerCase().includes(keyword) || product.description.toLowerCase().includes(keyword) || formatLabel(product.category).toLowerCase().includes(keyword) || skinText.includes(keyword);
      const categoryMatch = filterState.category === "all" || product.category === filterState.category;
      const skinMatch = filterState.skin === "all" || productSkins.includes(filterState.skin);
      let priceMatch = true;
      if (filterState.price === "under-50000") priceMatch = product.price < 50000;
      if (filterState.price === "50000-100000") priceMatch = product.price >= 50000 && product.price <= 100000;
      if (filterState.price === "100000-200000") priceMatch = product.price > 100000 && product.price <= 200000;
      if (filterState.price === "over-200000") priceMatch = product.price > 200000;
      return searchMatch && categoryMatch && skinMatch && priceMatch;
    });
    if (sortSelect.value === "az") filteredProducts.sort(function (a, b) { return a.name.localeCompare(b.name); });
    if (sortSelect.value === "za") filteredProducts.sort(function (a, b) { return b.name.localeCompare(a.name); });
    if (sortSelect.value === "low") filteredProducts.sort(function (a, b) { return a.price - b.price; });
    if (sortSelect.value === "high") filteredProducts.sort(function (a, b) { return b.price - a.price; });
    return filteredProducts;
  }
  function renderCatalog() {
    const filteredProducts = getFilteredProducts();
    resultCount.textContent = filteredProducts.length;
    if (filteredProducts.length === 0) {
      productGrid.innerHTML = '<p class="col-span-full rounded-2xl border border-[#dfd2c7] bg-white/70 p-8 text-center text-taupe">Produk tidak ditemukan. Coba kata kunci atau filter lain.</p>';
      return;
    }
    productGrid.innerHTML = filteredProducts.map(function (product) {
      const productIndex = products.indexOf(product);
      const tags = getProductSkins(product).map(function (skin) { return '<span class="rounded-full bg-blush px-3 py-1 text-sm font-bold text-espresso">' + formatLabel(skin) + '</span>'; }).join("");
      return '<article class="overflow-hidden rounded-3xl border border-[#dfd2c7] bg-white/75 shadow-xl shadow-[#563a2b]/10">' +
        '<img src="' + safeText(product.image) + '" alt="' + safeText(product.name) + '" class="h-64 w-full object-cover">' +
        '<div class="p-5"><p class="text-xs font-bold uppercase tracking-[.18em] text-terracotta">' + formatLabel(product.category) + '</p><h3 class="mt-2 text-xl font-bold">' + safeText(product.name) + '</h3><p class="mt-3 leading-7 text-taupe">' + safeText(product.description) + '</p><p class="mt-4 text-lg font-bold text-espresso">' + formatRupiah(product.price) + '</p><p class="mt-1 font-bold text-terracotta">Rating ' + product.rating + '/5</p><div class="mt-4 flex flex-wrap gap-2">' + tags + '</div>' +
        '<div class="mt-5 flex items-center gap-3">' +
          '<div class="flex items-center rounded-full border border-[#dfd2c7] bg-white">' +
            '<button type="button" data-qty-action="minus" data-index="' + productIndex + '" class="h-11 w-11 rounded-full text-xl font-bold text-taupe transition hover:text-terracotta" aria-label="Kurangi jumlah">&minus;</button>' +
            '<input type="number" id="qty-' + productIndex + '" data-qty-input data-index="' + productIndex + '" value="' + (quantityState[productIndex] || 1) + '" min="1" max="' + maxQuantity + '" class="qty-input w-10 bg-transparent text-center font-bold outline-none" aria-label="Jumlah produk">' +
            '<button type="button" data-qty-action="plus" data-index="' + productIndex + '" class="h-11 w-11 rounded-full text-xl font-bold text-taupe transition hover:text-terracotta" aria-label="Tambah jumlah">+</button>' +
          '</div>' +
          '<button type="button" data-buy data-index="' + productIndex + '" class="flex-1 rounded-full bg-terracotta px-5 py-3 font-bold text-white transition hover:bg-espresso">Beli</button>' +
        '</div>' +
        '<button type="button" data-add-cart data-index="' + productIndex + '" class="mt-3 w-full rounded-full border-2 border-terracotta px-5 py-3 font-bold text-terracotta transition hover:bg-terracotta hover:text-white">+ Tambah ke Keranjang</button>' +
        '<a href="detail.html?id=' + productIndex + '" class="mt-3 inline-flex w-full justify-center rounded-full bg-blush px-5 py-3 font-bold text-cocoa transition hover:bg-terracotta hover:text-white">Klik Detail</a></div></article>';
    }).join("");
  }
  productGrid.addEventListener("click", function (event) {
    const button = event.target.closest("[data-qty-action], [data-buy], [data-add-cart]");
    if (!button) return;
    const index = Number(button.dataset.index);
    const qtyInput = document.getElementById("qty-" + index);
    if (button.dataset.qtyAction) {
      const change = button.dataset.qtyAction === "plus" ? 1 : -1;
      qtyInput.value = quantityState[index] = clampQuantity(Number(qtyInput.value) + change);
      return;
    }
    if (button.dataset.addCart !== undefined) {
      addToCart(index, clampQuantity(qtyInput.value));
      const originalLabel = button.textContent;
      button.textContent = "✓ Ditambahkan ke Keranjang";
      button.disabled = true;
      setTimeout(function () { button.textContent = originalLabel; button.disabled = false; }, 1200);
      return;
    }
    saveOrder({ items: [{ index: index, qty: clampQuantity(qtyInput.value) }] });
    window.location.href = "checkout.html";
  });
  productGrid.addEventListener("change", function (event) {
    if (!event.target.matches("[data-qty-input]")) return;
    const index = Number(event.target.dataset.index);
    event.target.value = quantityState[index] = clampQuantity(event.target.value);
  });
  searchInput.addEventListener("input", renderCatalog);
  sortSelect.addEventListener("change", renderCatalog);
  resetFilter.addEventListener("click", function () {
    searchInput.value = "";
    sortSelect.value = "default";
    filterState.category = "all";
    filterState.skin = "all";
    filterState.price = "all";
    updateActiveButtons();
    renderCatalog();
  });
  renderCatalog();
}
function renderFilterButtons(targetId, group, options) {
  const wrapper = document.getElementById(targetId);
  if (!wrapper) return;
  wrapper.innerHTML = options.map(function (option) {
    return '<button type="button" class="filter-btn rounded-full border border-[#dfd2c7] px-4 py-2 font-bold transition" data-filter-group="' + group + '" data-filter-value="' + option.value + '">' + option.label + '</button>';
  }).join("");
  wrapper.querySelectorAll(".filter-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      filterState[group] = button.dataset.filterValue;
      updateActiveButtons();
      document.getElementById("searchInput").dispatchEvent(new Event("input"));
    });
  });
  updateActiveButtons();
}
function updateActiveButtons() {
  document.querySelectorAll(".filter-btn").forEach(function (button) {
    const active = filterState[button.dataset.filterGroup] === button.dataset.filterValue;
    button.className = active ? "filter-btn rounded-full border border-terracotta bg-terracotta px-4 py-2 font-bold text-white transition" : "filter-btn rounded-full border border-[#dfd2c7] bg-white px-4 py-2 font-bold text-taupe transition hover:border-terracotta hover:text-terracotta";
  });
}

function initDetailPage() {
  const detailContent = document.getElementById("detailContent");
  if (!detailContent) return;
  const product = products[getProductId()];
  if (!product) {
    detailContent.innerHTML = '<div class="rounded-3xl border border-[#dfd2c7] bg-white/75 p-8 text-center"><h2 class="font-serif text-4xl">Produk tidak ditemukan.</h2><a href="catalog.html" class="mt-6 inline-flex rounded-full bg-terracotta px-5 py-3 font-bold text-white">Kembali ke katalog</a></div>';
    return;
  }
  const productId = getProductId();
  detailContent.innerHTML = '<div class="grid gap-8 lg:grid-cols-[.95fr_1.05fr] lg:items-start">' +
    '<div class="overflow-hidden rounded-3xl border border-[#dfd2c7] bg-white/75 shadow-xl shadow-[#563a2b]/10"><img src="' + safeText(product.image) + '" alt="' + safeText(product.name) + '" class="max-h-[620px] w-full object-cover"></div>' +
    '<div class="rounded-3xl border border-[#dfd2c7] bg-white/75 p-6 shadow-xl shadow-[#563a2b]/10"><p class="text-xs font-bold uppercase tracking-[.22em] text-terracotta">Detail Produk &mdash; untuk apa produk ini?</p><h2 class="mt-3 font-serif text-5xl leading-tight">' + safeText(product.name) + '</h2><p class="mt-4 text-taupe leading-8">' + safeText(product.description) + '</p><div class="mt-6 grid gap-3 sm:grid-cols-2"><div class="rounded-2xl bg-cream p-4"><p class="text-sm font-bold text-taupe">Harga</p><p class="text-2xl font-bold text-espresso">' + formatRupiah(product.price) + '</p></div><div class="rounded-2xl bg-cream p-4"><p class="text-sm font-bold text-taupe">Rating</p><p class="text-2xl font-bold text-terracotta">' + product.rating + '/5</p></div></div><div class="mt-6 rounded-2xl bg-cream p-5"><h3 class="text-xl font-bold">Kandungan (Ingredients)</h3><p class="mt-2 leading-7 text-taupe">' + safeText(product.ingredients) + '</p></div><div class="mt-4 rounded-2xl bg-cream p-5"><h3 class="text-xl font-bold">Manfaat &amp; Kegunaan</h3><p class="mt-2 leading-7 text-taupe">' + safeText(product.benefits) + '</p></div><div class="mt-4 rounded-2xl bg-cream p-5"><h3 class="text-xl font-bold">Cocok untuk kondisi kulit</h3><div class="mt-2 flex flex-wrap gap-2">' + getProductSkins(product).map(function (skin) { return '<span class="rounded-full bg-blush px-3 py-1 text-sm font-bold text-espresso">' + formatLabel(skin) + '</span>'; }).join("") + '</div></div>' +
    '<div class="mt-6 flex items-center gap-3"><div class="flex items-center rounded-full border border-[#dfd2c7] bg-white"><button type="button" data-detail-qty="minus" class="h-11 w-11 rounded-full text-xl font-bold text-taupe transition hover:text-terracotta" aria-label="Kurangi jumlah">&minus;</button><input type="number" id="detailQty" value="' + (quantityState[productId] || 1) + '" min="1" max="' + maxQuantity + '" class="qty-input w-10 bg-transparent text-center font-bold outline-none" aria-label="Jumlah produk"><button type="button" data-detail-qty="plus" class="h-11 w-11 rounded-full text-xl font-bold text-taupe transition hover:text-terracotta" aria-label="Tambah jumlah">+</button></div></div>' +
    '<div class="mt-4 flex flex-col gap-3 sm:flex-row"><button type="button" id="detailAddCart" class="flex-1 rounded-full border-2 border-terracotta px-6 py-3 font-bold text-terracotta transition hover:bg-terracotta hover:text-white">+ Tambah ke Keranjang</button><button type="button" id="detailBuyNow" class="flex-1 rounded-full bg-terracotta px-6 py-3 font-bold text-white transition hover:bg-espresso">Beli Sekarang</button></div>' +
    '<a href="catalog.html" class="mt-6 inline-flex rounded-full bg-blush px-6 py-3 font-bold text-cocoa transition hover:bg-terracotta hover:text-white">Kembali ke katalog</a></div></div>';

  const detailQtyInput = document.getElementById("detailQty");
  detailContent.querySelectorAll("[data-detail-qty]").forEach(function (button) {
    button.addEventListener("click", function () {
      const change = button.dataset.detailQty === "plus" ? 1 : -1;
      detailQtyInput.value = quantityState[productId] = clampQuantity(Number(detailQtyInput.value) + change);
    });
  });
  detailQtyInput.addEventListener("change", function () {
    detailQtyInput.value = quantityState[productId] = clampQuantity(detailQtyInput.value);
  });
  document.getElementById("detailAddCart").addEventListener("click", function (event) {
    addToCart(productId, clampQuantity(detailQtyInput.value));
    const button = event.currentTarget;
    const originalLabel = button.textContent;
    button.textContent = "✓ Ditambahkan ke Keranjang";
    setTimeout(function () { button.textContent = originalLabel; }, 1200);
  });
  document.getElementById("detailBuyNow").addEventListener("click", function () {
    saveOrder({ items: [{ index: productId, qty: clampQuantity(detailQtyInput.value) }] });
    window.location.href = "checkout.html";
  });
}

function initReviewPage() {
  const reviewForm = document.getElementById("reviewForm");
  const reviewTableBody = document.getElementById("reviewTableBody");
  if (!reviewForm || !reviewTableBody) return;
  const customerName = document.getElementById("customerName");
  const customerSkin = document.getElementById("customerSkin");
  const customerCategory = document.getElementById("customerCategory");
  const customerRating = document.getElementById("customerRating");
  const customerComment = document.getElementById("customerComment");

  function renderReviews() {
    reviewTableBody.innerHTML = reviews.map(function (review, index) {
      return '<tr class="border-b border-[#dfd2c7]"><td class="p-4">' + (index + 1) + '</td><td class="p-4 font-bold">' + safeText(review.name) + '</td><td class="p-4">' + formatLabel(review.skin) + '</td><td class="p-4">' + formatLabel(review.category) + '</td><td class="p-4 font-bold text-terracotta">' + review.rating + '/5</td><td class="p-4 text-taupe">' + safeText(review.comment) + '</td></tr>';
    }).join("");
  }
  function clearReviewReminders() {
    customerSkin.setCustomValidity("");
    customerCategory.setCustomValidity("");
  }
  function checkReviewChoices() {
    customerSkin.setCustomValidity(customerSkin.value ? "" : "Kondisi kulit wajib dipilih terlebih dahulu.");
    customerCategory.setCustomValidity(customerCategory.value ? "" : "Produk yang dicari wajib dipilih terlebih dahulu.");
    return customerSkin.value && customerCategory.value;
  }
  reviewForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!checkReviewChoices()) {
      reviewForm.reportValidity();
      return;
    }
    const reviewData = { name: customerName.value.trim(), skin: customerSkin.value, category: customerCategory.value, rating: customerRating.value, comment: customerComment.value.trim() };
    reviews.push(reviewData);
    saveReviewsToStorage();
    reviewForm.reset();
    clearReviewReminders();
    renderReviews();
    window.location.href = "catalog.html";
  });
  customerSkin.addEventListener("change", checkReviewChoices);
  customerCategory.addEventListener("change", checkReviewChoices);
  renderReviews();
}

function initCartPage() {
  const cartItems = document.getElementById("cartItems");
  const cartContent = document.getElementById("cartContent");
  const cartEmpty = document.getElementById("cartEmpty");
  const cartTotal = document.getElementById("cartTotal");
  const cartCheckout = document.getElementById("cartCheckout");
  if (!cartItems) return;

  function render() {
    const cart = loadCart();
    if (!cart.items.length) {
      cartContent.classList.add("hidden");
      cartEmpty.classList.remove("hidden");
      return;
    }
    cartContent.classList.remove("hidden");
    cartEmpty.classList.add("hidden");
    let total = 0;
    cartItems.innerHTML = cart.items.map(function (item, position) {
      const product = products[item.index];
      const subtotal = product.price * item.qty;
      total += subtotal;
      return '<div class="flex flex-col gap-4 border-b border-[#dfd2c7] py-5 last:border-0 sm:flex-row sm:items-center">' +
        '<a href="detail.html?id=' + item.index + '" class="shrink-0"><img src="' + safeText(product.image) + '" alt="' + safeText(product.name) + '" class="h-24 w-24 rounded-2xl object-cover"></a>' +
        '<div class="flex-1"><a href="detail.html?id=' + item.index + '" class="font-bold hover:text-terracotta">' + safeText(product.name) + '</a><p class="text-taupe">' + formatRupiah(product.price) + '</p>' +
        '<div class="mt-2 flex items-center gap-3"><div class="flex items-center rounded-full border border-[#dfd2c7] bg-white"><button type="button" data-cart-action="minus" data-position="' + position + '" class="h-9 w-9 rounded-full text-lg font-bold text-taupe hover:text-terracotta" aria-label="Kurangi jumlah">&minus;</button><span class="w-8 text-center font-bold">' + item.qty + '</span><button type="button" data-cart-action="plus" data-position="' + position + '" class="h-9 w-9 rounded-full text-lg font-bold text-taupe hover:text-terracotta" aria-label="Tambah jumlah">+</button></div>' +
        '<button type="button" data-cart-action="remove" data-position="' + position + '" class="font-bold text-taupe hover:text-terracotta">Hapus</button></div></div>' +
        '<p class="text-right font-bold text-espresso sm:w-32">' + formatRupiah(subtotal) + '</p></div>';
    }).join("");
    cartTotal.textContent = formatRupiah(total);
    updateCartBadge();
  }

  cartItems.addEventListener("click", function (event) {
    const button = event.target.closest("[data-cart-action]");
    if (!button) return;
    const cart = loadCart();
    const position = Number(button.dataset.position);
    const item = cart.items[position];
    if (!item) return;
    if (button.dataset.cartAction === "remove") {
      cart.items.splice(position, 1);
    } else {
      item.qty = clampQuantity(item.qty + (button.dataset.cartAction === "plus" ? 1 : -1));
    }
    saveCart(cart);
    render();
  });

  cartCheckout.addEventListener("click", function () {
    const cart = loadCart();
    if (!cart.items.length) return;
    saveOrder({ items: cart.items });
    saveCart({ items: [] });
    updateCartBadge();
    window.location.href = "checkout.html";
  });

  render();
}

function initCheckoutPage() {
  const checkoutForm = document.getElementById("checkoutForm");
  const orderSummary = document.getElementById("orderSummary");
  const checkoutContent = document.getElementById("checkoutContent");
  const checkoutEmpty = document.getElementById("checkoutEmpty");

  if (!checkoutForm || !orderSummary) return;

  const paymentMethodSelect = document.getElementById("paymentMethod");
  const paymentMethodInfo = document.getElementById("paymentMethodInfo");
  const promoInput = document.getElementById("promoCode");
  const applyPromoButton = document.getElementById("applyPromo");
  const promoMessage = document.getElementById("promoMessage");

  let appliedPromoCode = "";

  const order = loadOrder();

  if (!order) {
    checkoutContent.classList.add("hidden");
    checkoutEmpty.classList.remove("hidden");
    return;
  }

  function getOrderSubtotal() {
    return order.items.reduce(function (sum, item) {
      return sum + products[item.index].price * item.qty;
    }, 0);
  }

  function calculatePromoDiscount(subtotal, code) {
    const rule = promoRules[code];

    if (!rule || subtotal < rule.minimum) return 0;

    if (rule.type === "percent") {
      const discount = Math.round(subtotal * rule.value / 100);

      return Math.min(discount, rule.maximumDiscount || discount);
    }

    return rule.value;
  }

  function showPromoMessage(message, isSuccess) {
    promoMessage.textContent = message;

    promoMessage.className =
      "mt-2 text-sm " +
      (isSuccess ? "text-green-700" : "text-red-700");
  }

  function updatePaymentInfo() {
    const method = paymentMethods[paymentMethodSelect.value];

    if (!method) {
      paymentMethodInfo.textContent =
        "Pilih metode pembayaran untuk melihat informasi pembayaran.";
      return;
    }

    paymentMethodInfo.innerHTML =
      '<p class="font-bold text-cocoa">' +
      safeText(method.label) +
      '</p>' +
      '<p class="mt-1">' +
      safeText(method.instruction) +
      '</p>';
  }

  function renderSummary() {
    let subtotal = 0;

    const rows = order.items.map(function (item, position) {
      const product = products[item.index];
      const itemSubtotal = product.price * item.qty;

      subtotal += itemSubtotal;

      return '<div class="flex gap-4 border-b border-[#dfd2c7] py-4 last:border-0">' +
        '<img src="' + safeText(product.image) + '" alt="' + safeText(product.name) + '" class="h-20 w-20 rounded-2xl object-cover">' +
        '<div class="flex-1">' +
        '<p class="font-bold">' + safeText(product.name) + '</p>' +
        '<p class="text-taupe">' + formatRupiah(product.price) + '</p>' +
        '<div class="mt-2 flex items-center gap-3">' +
        '<div class="flex items-center rounded-full border border-[#dfd2c7] bg-white">' +
        '<button type="button" data-summary-action="minus" data-position="' + position + '" class="h-9 w-9 rounded-full text-lg font-bold text-taupe hover:text-terracotta">&minus;</button>' +
        '<span class="w-8 text-center font-bold">' + item.qty + '</span>' +
        '<button type="button" data-summary-action="plus" data-position="' + position + '" class="h-9 w-9 rounded-full text-lg font-bold text-taupe hover:text-terracotta">+</button>' +
        '</div>' +
        '<p class="ml-auto font-bold text-espresso">' + formatRupiah(itemSubtotal) + '</p>' +
        '</div></div></div>';
    }).join("");

    let discount = calculatePromoDiscount(subtotal, appliedPromoCode);

    if (appliedPromoCode && discount === 0) {
      const expiredCode = appliedPromoCode;

      appliedPromoCode = "";

      showPromoMessage(
        "Kode " + expiredCode +
        " tidak lagi memenuhi minimum pembelian. Potongan harga dibatalkan.",
        false
      );
    }

    const total = subtotal - discount;

    orderSummary.innerHTML = rows +
      '<div class="mt-4 grid gap-2 rounded-2xl bg-cream p-4">' +
      '<div class="flex items-center justify-between text-taupe">' +
      '<p class="font-bold">Subtotal</p>' +
      '<p class="font-bold">' + formatRupiah(subtotal) + '</p></div>' +

      (discount > 0 ?
        '<div class="flex items-center justify-between text-green-700">' +
        '<p class="font-bold">Diskon Promo (' + safeText(appliedPromoCode) + ')</p>' +
        '<p class="font-bold">- ' + formatRupiah(discount) + '</p></div>'
        : '') +

      '<div class="flex items-center justify-between border-t border-[#dfd2c7] pt-3">' +
      '<p class="font-bold text-taupe">Total Pembayaran</p>' +
      '<p class="text-2xl font-bold text-espresso">' + formatRupiah(total) + '</p>' +
      '</div></div>';
  }

  orderSummary.addEventListener("click", function (event) {
    const button = event.target.closest("[data-summary-action]");

    if (!button) return;

    const item = order.items[Number(button.dataset.position)];

    item.qty = clampQuantity(
      item.qty +
      (button.dataset.summaryAction === "plus" ? 1 : -1)
    );

    saveOrder(order);
    renderSummary();
  });

  applyPromoButton.addEventListener("click", function () {
    const code = promoInput.value.trim().toUpperCase();

    if (!code) {
      appliedPromoCode = "";
      showPromoMessage("Masukkan kode promo terlebih dahulu.", false);
      renderSummary();
      return;
    }

    const rule = promoRules[code];

    if (!rule) {
      appliedPromoCode = "";
      showPromoMessage("Kode promo tidak ditemukan atau sudah tidak berlaku.", false);
      renderSummary();
      return;
    }

    const subtotal = getOrderSubtotal();

    if (subtotal < rule.minimum) {
      appliedPromoCode = "";

      showPromoMessage(
        "Minimum pembelian untuk kode " + code +
        " adalah " + formatRupiah(rule.minimum) + ".",
        false
      );

      renderSummary();
      return;
    }

    appliedPromoCode = code;

    showPromoMessage(
      "Kode " + code + " berhasil digunakan: " + rule.description + ".",
      true
    );

    renderSummary();
  });

  paymentMethodSelect.addEventListener("change", updatePaymentInfo);

  checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!checkoutForm.checkValidity()) {
      checkoutForm.reportValidity();
      return;
    }

    const selectedPayment = paymentMethodSelect.value;
    const selectedMethod = paymentMethods[selectedPayment];

    if (!selectedMethod) {
      paymentMethodSelect.focus();
      return;
    }

    const now = new Date();

    const items = order.items.map(function (item) {
      const product = products[item.index];

      return {
        name: product.name,
        image: product.image,
        price: product.price,
        qty: item.qty
      };
    });

    const subtotal = items.reduce(function (sum, item) {
      return sum + item.price * item.qty;
    }, 0);

    const discount = calculatePromoDiscount(subtotal, appliedPromoCode);
    const transactionId = generateTransactionId();

    const invoice = {
      orderId: transactionId,
      number: transactionId,
      date: now.toISOString(),

      customer: {
        name: document.getElementById("buyerName").value.trim(),
        email: document.getElementById("buyerEmail").value.trim(),
        address: document.getElementById("buyerAddress").value.trim(),
        phone: document.getElementById("buyerPhone").value.trim()
      },

      payment: selectedPayment,
      paymentLabel: selectedMethod.label,
      items: items,
      subtotal: subtotal,
      promoCode: appliedPromoCode,
      discount: discount,
      total: subtotal - discount
    };

    localStorage.setItem(invoiceStorageKey, JSON.stringify(invoice));

    let invoiceHistory = [];

    try {
      const savedHistory = JSON.parse(
        localStorage.getItem(invoiceHistoryStorageKey) || "[]"
      );

      if (Array.isArray(savedHistory)) invoiceHistory = savedHistory;

    } catch (error) {
      invoiceHistory = [];
    }

    invoiceHistory.push(invoice);

    localStorage.setItem(
      invoiceHistoryStorageKey,
      JSON.stringify(invoiceHistory)
    );

    localStorage.removeItem(orderStorageKey);

    window.location.href = "invoice.html";
  });

  renderSummary();
  updatePaymentInfo();
}

function initInvoicePage() {
  const invoiceContent = document.getElementById("invoiceContent");
  const invoiceEmpty = document.getElementById("invoiceEmpty");

  if (!invoiceContent) return;

  const invoice = loadInvoice();

  if (!invoice || !Array.isArray(invoice.items)) {
    invoiceContent.classList.add("hidden");
    invoiceEmpty.classList.remove("hidden");
    return;
  }

  const rows = invoice.items.map(function (item, index) {
    return '<tr class="border-b border-[#dfd2c7]">' +
      '<td class="p-4">' + (index + 1) + '</td>' +
      '<td class="p-4 font-bold">' + safeText(item.name) + '</td>' +
      '<td class="p-4 text-right">' + formatRupiah(item.price) + '</td>' +
      '<td class="p-4 text-center">' + item.qty + '</td>' +
      '<td class="p-4 text-right font-bold">' +
      formatRupiah(item.price * item.qty) + '</td>' +
      '</tr>';
  }).join("");

  const totalQty = invoice.items.reduce(function (sum, item) {
    return sum + item.qty;
  }, 0);

  const subtotal = typeof invoice.subtotal === "number"
    ? invoice.subtotal
    : invoice.items.reduce(function (sum, item) {
        return sum + item.price * item.qty;
      }, 0);

  const discount = Number(invoice.discount || 0);

  const transactionId = invoice.orderId || invoice.number || "ID tidak tersedia";

  const selectedMethod = paymentMethods[invoice.payment];

  const paymentLabel = selectedMethod
    ? selectedMethod.label
    : (invoice.paymentLabel || invoice.payment || "Belum dipilih");

  const paymentInstruction = selectedMethod
    ? selectedMethod.instruction
    : "Silakan hubungi admin Pure Skin untuk informasi pembayaran.";

  document.getElementById("invoiceNumber").textContent = transactionId;

  document.getElementById("invoiceDate").textContent =
    formatDateTime(invoice.date);

  document.getElementById("invoiceStatus").textContent =
    invoice.payment === "cod"
      ? "Menunggu Pengiriman"
      : "Menunggu Pembayaran";

  document.getElementById("invoiceCustomer").innerHTML =
    '<p class="text-lg font-bold">' +
    safeText(invoice.customer.name) + '</p>' +
    '<p class="text-taupe">' +
    safeText(invoice.customer.email) + '</p>' +
    '<p class="text-taupe">' +
    safeText(invoice.customer.phone) + '</p>' +
    '<p class="mt-1 text-taupe">' +
    safeText(invoice.customer.address) + '</p>';

  document.getElementById("invoicePayment").innerHTML =
    '<p class="text-lg font-bold">' +
    safeText(paymentLabel) + '</p>' +
    '<p class="mt-1 text-taupe">' +
    safeText(paymentInstruction) + '</p>';

  document.getElementById("invoiceItems").innerHTML = rows;

  document.getElementById("invoiceTotalQty").textContent =
    totalQty + " item";

  document.getElementById("invoiceSubtotal").textContent =
    formatRupiah(subtotal);

  document.getElementById("invoiceDiscount").textContent =
    "- " + formatRupiah(discount);

  document.getElementById("invoicePromoRow").classList.toggle(
    "hidden",
    discount <= 0
  );

  document.getElementById("invoiceTotal").textContent =
    formatRupiah(
      typeof invoice.total === "number"
        ? invoice.total
        : subtotal - discount
    );

  document.getElementById("printInvoice").addEventListener("click", function () {
    window.print();
  });
}

initCatalogPage();
initDetailPage();
initReviewPage();
initCartPage();
initCheckoutPage();
initInvoicePage();
updateCartBadge();
