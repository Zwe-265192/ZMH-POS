// Bilingual Dictionary
const i18n = {
  my: {
    appTitle: "ZMH Smart POS",
    tabPos: "အရောင်း (POS)",
    tabInventory: "ပစ္စည်းနှင့်လက်ကျန်",
    tabSales: "အရောင်းမှတ်တမ်း",
    tabShift: "ဆိုင်ဖွင့်/ပိတ်",
    catAll: "အားလုံး",
    catDrink: "အအေး",
    catFood: "အစားအစာ",
    catHousehold: "လူသုံးကုန်",
    catService: "ဝန်ဆောင်မှု",
    searchPlaceholder: "ပစ္စည်းရှာရန်...",
    cartTitle: "လက်ရှိအမှာစာ",
    clearCart: "အားလုံးဖျက်",
    emptyCart: "ပစ္စည်းမရွေးရသေးပါ",
    subtotal: "ကျသင့်ငွေ",
    discount: "လျှော့ဈေး (%)",
    tax: "အခွန် (5%)",
    grandTotal: "စုစုပေါင်း",
    paymentMethod: "ငွေပေးချေမှုနည်းလမ်း",
    payCash: "ငွေသား",
    checkout: "ငွေရှင်းမည် / ဘောင်ချာထုတ်မည်",
    addProductTitle: "ပစ္စည်းအသစ်ထည့်ရန် / ပြင်ဆင်ရန်",
    saveProduct: "သိမ်းဆည်းမည်",
    resetForm: "ဖျက်မည်",
    stockListTitle: "ပစ္စည်းလက်ကျန်စာရင်း",
    colName: "ပစ္စည်းအမည်",
    colCat: "အမျိုးအစား",
    colPrice: "ဈေးနှုန်း",
    colStock: "လက်ကျန်",
    colAction: "လုပ်ဆောင်ချက်",
    totalOrders: "စုစုပေါင်းဘောင်ချာ",
    totalRevenue: "စုစုပေါင်းရောင်းရငွေ",
    todayRevenue: "ယနေ့ရောင်းရငွေ",
    salesHistoryTitle: "အရောင်းမှတ်တမ်းများ",
    clearHistory: "မှတ်တမ်းရှင်း",
    colDate: "ရက်စွဲ / အချိန်",
    colItems: "ပစ္စည်းများ",
    colPay: "ငွေပေးချေမှု",
    colTotal: "စုစုပေါင်း",
    shiftControlTitle: "ဆိုင်ဖွင့် / ဆိုင်ပိတ် စီမံခန့်ခွဲမှု",
    openingCashLabel: "ဆိုင်ဖွင့် လက်ကျန်ငွေ (MMK)",
    openShiftBtn: "ဆိုင်ဖွင့်မည် (Open Shift)",
    closingCashLabel: "လက်တွေ့ရှိသော ငွေသား (MMK)",
    closeShiftBtn: "ဆိုင်ပိတ်မည် (Close Shift)",
    shiftLogTitle: "ဆိုင်ဖွင့်/ပိတ် မှတ်တမ်း",
    thankYou: "ဝယ်ယူအားပေးမှုကို ကျေးဇူးတင်ပါသည်",
    printReceipt: "Print ထုတ်မည်",
    close: "ပိတ်မည်"
  },
  en: {
    appTitle: "ZMH Smart POS",
    tabPos: "POS",
    tabInventory: "Inventory / Stock",
    tabSales: "Sales History",
    tabShift: "Shift Open/Close",
    catAll: "All",
    catDrink: "Drinks",
    catFood: "Food",
    catHousehold: "Household",
    catService: "Services",
    searchPlaceholder: "Search products...",
    cartTitle: "Current Order",
    clearCart: "Clear All",
    emptyCart: "No items selected",
    subtotal: "Subtotal",
    discount: "Discount (%)",
    tax: "Tax (5%)",
    grandTotal: "Grand Total",
    paymentMethod: "Payment Method",
    payCash: "Cash",
    checkout: "Checkout / Receipt",
    addProductTitle: "Add / Edit Product",
    saveProduct: "Save Product",
    resetForm: "Reset",
    stockListTitle: "Inventory Stock List",
    colName: "Product Name",
    colCat: "Category",
    colPrice: "Price",
    colStock: "Stock",
    colAction: "Action",
    totalOrders: "Total Orders",
    totalRevenue: "Total Revenue",
    todayRevenue: "Today's Revenue",
    salesHistoryTitle: "Sales History",
    clearHistory: "Clear History",
    colDate: "Date / Time",
    colItems: "Items",
    colPay: "Payment",
    colTotal: "Total",
    shiftControlTitle: "Shift Management",
    openingCashLabel: "Opening Cash (MMK)",
    openShiftBtn: "Open Shift",
    closingCashLabel: "Actual Closing Cash (MMK)",
    closeShiftBtn: "Close Shift",
    shiftLogTitle: "Shift Logs",
    thankYou: "Thank you for your purchase!",
    printReceipt: "Print Receipt",
    close: "Close"
  }
};

// Default Myanmar Market Products (အအေး၊ အစားအစာ၊ လူသုံးကုန်၊ ဝန်ဆောင်မှု)
const defaultProducts = [
  // Drinks
  { id: 1, category: "drink", icon: "💧", price: 500, stock: 100, name: { my: "ရေသန့် (1L)", en: "Purified Water 1L" } },
  { id: 2, category: "drink", icon: "🥤", price: 1500, stock: 48, name: { my: "ကိုကာကိုလာ (ဗူး)", en: "Coca-Cola Can" } },
  { id: 3, category: "drink", icon: "⚡", price: 1800, stock: 36, name: { my: "ရှာ့ခ် အားဖြည့်အချိုရည်", en: "Shark Energy Drink" } },
  { id: 4, category: "drink", icon: "☕", price: 2500, stock: 60, name: { my: "ရွှေပုစွန် ကော်ဖီအေး", en: "Iced Coffee" } },
  { id: 5, category: "drink", icon: "🧃", price: 1200, stock: 30, name: { my: "Sunkist လိမ္မော်ရည်", en: "Sunkist Orange" } },
  { id: 6, category: "drink", icon: "🧋", price: 1000, stock: 50, name: { my: "နို့အေး / ဒိန်ချဉ်", en: "Sweet Milk / Yogurt" } },

  // Food
  { id: 7, category: "food", icon: "🍜", price: 1200, stock: 80, name: { my: "မာမား ခေါက်ဆွဲခြောက်", en: "Mama Instant Noodles" } },
  { id: 8, category: "food", icon: "🍛", price: 1500, stock: 40, name: { my: "ယမ်ယမ် ခေါက်ဆွဲထုပ်", en: "YumYum Noodles" } },
  { id: 9, category: "food", icon: "🍚", price: 4500, stock: 25, name: { my: "ထမင်းကြော်", en: "Fried Rice" } },
  { id: 10, category: "food", icon: "🥣", price: 3500, stock: 30, name: { my: "ရွှေတောင်ခေါက်ဆွဲ", en: "Shwe Taung Khauk Swe" } },
  { id: 11, category: "food", icon: "🥟", price: 2500, stock: 35, name: { my: "မုန့်ဟင်းခါး", en: "Mohinga" } },
  { id: 12, category: "food", icon: "🍪", price: 1000, stock: 45, name: { my: "ဘီစကွတ် / ကိတ်မုန့်", en: "Biscuit / Cake" } },
  { id: 13, category: "food", icon: "🥚", price: 4000, stock: 20, name: { my: "ကြက်ဥ (၁၀ လုံး)", en: "Eggs (10 pcs)" } },

  // Household (လူသုံးကုန်)
  { id: 14, category: "household", icon: "🧼", price: 1500, stock: 40, name: { my: "လက်ဆေးဆပ်ပြာခဲ", en: "Bath Soap Bar" } },
  { id: 15, category: "household", icon: "🧴", price: 4500, stock: 18, name: { my: "ခေါင်းလျှော်ရည် (Clear)", en: "Clear Shampoo" } },
  { id: 16, category: "household", icon: "🦷", price: 2800, stock: 24, name: { my: "သွားတိုက်ဆေး (Colgate)", en: "Colgate Toothpaste" } },
  { id: 17, category: "household", icon: "🧹", price: 3000, stock: 30, name: { my: "အဝတ်လျှော်ဆပ်ပြာမှုန့်", en: "Detergent Powder" } },
  { id: 18, category: "household", icon: "🧻", price: 2000, stock: 50, name: { my: "တစ်ရှူးလိပ်", en: "Tissue Roll" } },
  { id: 19, category: "household", icon: "🦟", price: 1800, stock: 22, name: { my: "ခြင်ဆေးခွေ", en: "Mosquito Coil" } },
  { id: 20, category: "household", icon: "🕯️", price: 1200, stock: 40, name: { my: "ဖယောင်းတိုင်ထုပ်", en: "Candle Pack" } },

  // Services
  { id: 21, category: "service", icon: "🎨", price: 25000, stock: 99, name: { my: "လိုဂို ဒီဇိုင်း", en: "Logo Design" } },
  { id: 22, category: "service", icon: "📇", price: 15000, stock: 99, name: { my: "လိပ်စာကတ် ဒီဇိုင်း", en: "Business Card Design" } }
];

// State
let currentLang = localStorage.getItem("zmh_pos_lang") || "my";
let products = JSON.parse(localStorage.getItem("zmh_pos_products")) || defaultProducts;
let salesHistory = JSON.parse(localStorage.getItem("zmh_pos_sales")) || [];
let shiftState = JSON.parse(localStorage.getItem("zmh_pos_shift")) || { isOpen: false, openedAt: null, openingCash: 0 };
let shiftLogs = JSON.parse(localStorage.getItem("zmh_pos_shift_logs")) || [];

let currentCategory = "all";
let searchQuery = "";
let paymentMethod = "cash";
let cart = [];

function saveProducts() { localStorage.setItem("zmh_pos_products", JSON.stringify(products)); }
function saveSales() { localStorage.setItem("zmh_pos_sales", JSON.stringify(salesHistory)); }
function saveShift() {
  localStorage.setItem("zmh_pos_shift", JSON.stringify(shiftState));
  localStorage.setItem("zmh_pos_shift_logs", JSON.stringify(shiftLogs));
}
function formatMMK(num) { return Math.round(num).toLocaleString("en-US") + " MMK"; }

// Navigation Tabs
document.querySelectorAll(".nav-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
    if (btn.dataset.tab === "inventoryTab") renderInventory();
    if (btn.dataset.tab === "salesTab") renderSales();
    if (btn.dataset.tab === "shiftTab") renderShift();
  });
});

// Language
function applyLanguage() {
  document.documentElement.lang = currentLang;
  document.getElementById("langLabel").textContent = currentLang === "my" ? "EN" : "မြန်မာ";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if (i18n[currentLang][k]) el.textContent = i18n[currentLang][k];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const k = el.getAttribute("data-i18n-placeholder");
    if (i18n[currentLang][k]) el.placeholder = i18n[currentLang][k];
  });
  renderProducts();
  renderCart();
  renderInventory();
  renderSales();
  renderShift();
}

document.getElementById("langToggle").addEventListener("click", () => {
  currentLang = currentLang === "my" ? "en" : "my";
  localStorage.setItem("zmh_pos_lang", currentLang);
  applyLanguage();
});

// POS Products & Cart
function renderProducts() {
  const grid = document.getElementById("productGrid");
  const filtered = products.filter(p => {
    const matchCat = currentCategory === "all" || p.category === currentCategory;
    const q = searchQuery.toLowerCase();
    const matchQ = p.name.my.toLowerCase().includes(q) || p.name.en.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  grid.innerHTML = filtered.map(p => `
    <div class="product-card ${p.stock <= 0 ? 'out-of-stock' : ''}" onclick="addToCart(${p.id})">
      <div class="product-top">
        <span class="product-icon">${p.icon}</span>
        <span class="stock-pill ${p.stock <= 5 ? 'low' : ''}">${p.stock}</span>
      </div>
      <div class="product-name">${p.name[currentLang]}</div>
      <div class="product-price">${formatMMK(p.price)}</div>
    </div>
  `).join("");
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product || product.stock <= 0) return;
  const existing = cart.find(i => i.id === id);
  if (existing) {
    if (existing.qty >= product.stock) return alert("လက်ကျန်ပစ္စည်း မလုံလောက်ပါ!");
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
  }
  renderCart();
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  const product = products.find(p => p.id === id);
  if (!item) return;
  if (delta > 0 && item.qty >= product.stock) return alert("လက်ကျန်ပစ္စည်း မလုံလောက်ပါ!");
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  renderCart();
}

function calculateTotals() {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discountPct = Math.min(100, Math.max(0, Number(document.getElementById("discountInput").value) || 0));
  const discountAmt = subtotal * (discountPct / 100);
  const tax = (subtotal - discountAmt) * 0.05;
  const grandTotal = subtotal - discountAmt + tax;
  return { subtotal, discountPct, discountAmt, tax, grandTotal };
}

function renderCart() {
  const el = document.getElementById("cartItems");
  if (cart.length === 0) {
    el.innerHTML = `<div class="empty-cart">${i18n[currentLang].emptyCart}</div>`;
  } else {
    el.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div>
          <div class="cart-item-name">${item.name[currentLang]}</div>
          <div class="cart-item-price">${formatMMK(item.price)} × ${item.qty}</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `).join("");
  }
  const t = calculateTotals();
  document.getElementById("subtotalAmount").textContent = formatMMK(t.subtotal);
  document.getElementById("taxAmount").textContent = formatMMK(t.tax);
  document.getElementById("grandTotalAmount").textContent = formatMMK(t.grandTotal);
}

// Filters & Controls
document.querySelectorAll(".cat-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.category;
    renderProducts();
  });
});

document.getElementById("searchInput").addEventListener("input", e => {
  searchQuery = e.target.value.trim();
  renderProducts();
});
document.getElementById("discountInput").addEventListener("input", renderCart);
document.getElementById("clearCartBtn").addEventListener("click", () => { cart = []; renderCart(); });

document.querySelectorAll(".pay-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".pay-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    paymentMethod = btn.dataset.method;
  });
});

// Checkout
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) return alert("ကျေးဇူးပြု၍ ပစ္စည်းအနည်းဆုံး တစ်မျိုးရွေးပါ။");

  // Deduct Stock
  cart.forEach(ci => {
    const p = products.find(prod => prod.id === ci.id);
    if (p) p.stock = Math.max(0, p.stock - ci.qty);
  });
  saveProducts();

  const totals = calculateTotals();
  const orderId = "ZMH-" + Date.now().toString().slice(-6);
  const now = new Date();
  const dateStr = now.toLocaleString();
  const isoDate = now.toISOString().slice(0, 10);

  salesHistory.unshift({ orderId, dateStr, isoDate, paymentMethod, items: [...cart], totals });
  saveSales();

  // Receipt Modal
  document.getElementById("receiptDate").textContent = dateStr;
  document.getElementById("receiptId").textContent = `Order #: ${orderId}`;
  document.getElementById("receiptItems").innerHTML = cart.map(i => `
    <div class="receipt-row"><span>${i.name[currentLang]} x${i.qty}</span><span>${formatMMK(i.price * i.qty)}</span></div>
  `).join("");
  document.getElementById("receiptTotals").innerHTML = `
    <div class="receipt-row"><span>${i18n[currentLang].subtotal}</span><span>${formatMMK(totals.subtotal)}</span></div>
    <div class="receipt-row"><span>${i18n[currentLang].discount}</span><span>-${formatMMK(totals.discountAmt)}</span></div>
    <div class="receipt-row"><span>${i18n[currentLang].tax}</span><span>${formatMMK(totals.tax)}</span></div>
    <div class="receipt-row" style="font-weight:700;font-size:15px;"><span>${i18n[currentLang].grandTotal}</span><span>${formatMMK(totals.grandTotal)}</span></div>
    <div class="receipt-row"><span>${i18n[currentLang].paymentMethod}</span><span>${paymentMethod.toUpperCase()}</span></div>
  `;
  document.getElementById("receiptModal").classList.add("active");
});

document.getElementById("printReceiptBtn").addEventListener("click", () => window.print());
document.getElementById("closeModalBtn").addEventListener("click", () => {
  document.getElementById("receiptModal").classList.remove("active");
  cart = [];
  document.getElementById("discountInput").value = 0;
  renderProducts();
  renderCart();
});

// Inventory / Admin CRUD
function renderInventory() {
  const tbody = document.getElementById("inventoryTableBody");
  const lowCount = products.filter(p => p.stock <= 5).length;
  document.getElementById("lowStockAlert").textContent = lowCount > 0 ? `⚠️ လက်ကျန်နည်းပစ္စည်း: ${lowCount}` : "";

  tbody.innerHTML = products.map(p => `
    <tr>
      <td>${p.icon}</td>
      <td>${p.name.my}<br><small style="color:#94a3b8">${p.name.en}</small></td>
      <td>${p.category}</td>
      <td>${formatMMK(p.price)}</td>
      <td style="color:${p.stock <= 5 ? '#fbbf24' : '#34d399'};font-weight:700;">${p.stock}</td>
      <td>
        <button class="btn-outline" style="padding:4px 8px;font-size:12px;" onclick="editProduct(${p.id})">Edit</button>
        <button class="btn-danger-outline" style="padding:4px 8px;font-size:12px;" onclick="deleteProduct(${p.id})">Del</button>
      </td>
    </tr>
  `).join("");
}

document.getElementById("productForm").addEventListener("submit", e => {
  e.preventDefault();
  const editId = document.getElementById("editProductId").value;
  const obj = {
    id: editId ? Number(editId) : Date.now(),
    name: {
      my: document.getElementById("prodNameMy").value.trim(),
      en: document.getElementById("prodNameEn").value.trim()
    },
    category: document.getElementById("prodCategory").value,
    price: Number(document.getElementById("prodPrice").value),
    stock: Number(document.getElementById("prodStock").value),
    icon: document.getElementById("prodIcon").value.trim() || "📦"
  };

  if (editId) {
    const idx = products.findIndex(p => p.id === Number(editId));
    if (idx !== -1) products[idx] = obj;
  } else {
    products.unshift(obj);
  }
  saveProducts();
  e.target.reset();
  document.getElementById("editProductId").value = "";
  renderInventory();
  renderProducts();
});

document.getElementById("resetFormBtn").addEventListener("click", () => {
  document.getElementById("productForm").reset();
  document.getElementById("editProductId").value = "";
});

function editProduct(id) {
  const p = products.find(i => i.id === id);
  if (!p) return;
  document.getElementById("editProductId").value = p.id;
  document.getElementById("prodNameMy").value = p.name.my;
  document.getElementById("prodNameEn").value = p.name.en;
  document.getElementById("prodCategory").value = p.category;
  document.getElementById("prodPrice").value = p.price;
  document.getElementById("prodStock").value = p.stock;
  document.getElementById("prodIcon").value = p.icon;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteProduct(id) {
  if (!confirm("ဤပစ္စည်းကို ဖျက်မှာ သေချာပါသလား?")) return;
  products = products.filter(p => p.id !== id);
  saveProducts();
  renderInventory();
  renderProducts();
}

// Sales History & CSV Export
function renderSales() {
  const todayIso = new Date().toISOString().slice(0, 10);
  const totalRev = salesHistory.reduce((s, o) => s + o.totals.grandTotal, 0);
  const todayRev = salesHistory.filter(o => o.isoDate === todayIso).reduce((s, o) => s + o.totals.grandTotal, 0);

  document.getElementById("statOrders").textContent = salesHistory.length;
  document.getElementById("statRevenue").textContent = formatMMK(totalRev);
  document.getElementById("statToday").textContent = formatMMK(todayRev);

  document.getElementById("salesTableBody").innerHTML = salesHistory.map(o => `
    <tr>
      <td><strong>${o.orderId}</strong></td>
      <td>${o.dateStr}</td>
      <td>${o.items.map(i => `${i.name[currentLang]} (x${i.qty})`).join(", ")}</td>
      <td>${o.paymentMethod.toUpperCase()}</td>
      <td style="color:#00d4ff;font-weight:700;">${formatMMK(o.totals.grandTotal)}</td>
    </tr>
  `).join("");
}

document.getElementById("exportCsvBtn").addEventListener("click", () => {
  if (salesHistory.length === 0) return alert("ထုတ်ယူရန် အရောင်းမှတ်တမ်း မရှိသေးပါ။");
  let csv = "\uFEFFOrder ID,Date,Items,Payment Method,Subtotal,Discount,Tax,Grand Total\n";
  salesHistory.forEach(o => {
    const itemsStr = o.items.map(i => `${i.name.en} x${i.qty}`).join(" | ");
    csv += `"${o.orderId}","${o.dateStr}","${itemsStr}","${o.paymentMethod.toUpperCase()}",${o.totals.subtotal},${o.totals.discountAmt},${o.totals.tax},${o.totals.grandTotal}\n`;
  });
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `ZMH_POS_Sales_${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
});

document.getElementById("clearSalesBtn").addEventListener("click", () => {
  if (!confirm("အရောင်းမှတ်တမ်း အားလုံးကို ရှင်းလင်းမှာ သေချာပါသလား?")) return;
  salesHistory = [];
  saveSales();
  renderSales();
});

// Shift Open / Close
function renderShift() {
  const badge = document.getElementById("shiftBadge");
  const statusBox = document.getElementById("shiftStatusBox");
  const openForm = document.getElementById("openShiftForm");
  const closeForm = document.getElementById("closeShiftForm");

  if (shiftState.isOpen) {
    badge.className = "status-badge open";
    badge.textContent = currentLang === "my" ? "ဆိုင်ဖွင့်ထားသည်" : "SHIFT OPEN";
    statusBox.innerHTML = `
      <div><strong>Status:</strong> <span style="color:#34d399;">OPEN</span></div>
      <div><strong>Opened At:</strong> ${shiftState.openedAt}</div>
      <div><strong>Opening Cash:</strong> ${formatMMK(shiftState.openingCash)}</div>
    `;
    openForm.style.display = "none";
    closeForm.style.display = "flex";
  } else {
    badge.className = "status-badge closed";
    badge.textContent = currentLang === "my" ? "ဆိုင်ပိတ်ထားသည်" : "SHIFT CLOSED";
    statusBox.innerHTML = `<div><strong>Status:</strong> <span style="color:#fb7185;">CLOSED</span></div>`;
    openForm.style.display = "flex";
    closeForm.style.display = "none";
  }

  document.getElementById("shiftLogBody").innerHTML = shiftLogs.map(l => `
    <tr>
      <td>${l.time}</td>
      <td style="color:${l.type === 'OPEN' ? '#34d399' : '#fb7185'};font-weight:700;">${l.type}</td>
      <td>${formatMMK(l.openingCash)}</td>
      <td>${l.closingCash !== null ? formatMMK(l.closingCash) : "-"}</td>
    </tr>
  `).join("");
}

document.getElementById("openShiftBtn").addEventListener("click", () => {
  const openingCash = Number(document.getElementById("openingCashInput").value) || 0;
  const nowStr = new Date().toLocaleString();
  shiftState = { isOpen: true, openedAt: nowStr, openingCash };
  shiftLogs.unshift({ time: nowStr, type: "OPEN", openingCash, closingCash: null });
  saveShift();
  renderShift();
});

document.getElementById("closeShiftBtn").addEventListener("click", () => {
  const closingCash = Number(document.getElementById("closingCashInput").value) || 0;
  const nowStr = new Date().toLocaleString();
  shiftLogs.unshift({ time: nowStr, type: "CLOSE", openingCash: shiftState.openingCash, closingCash });
  shiftState = { isOpen: false, openedAt: null, openingCash: 0 };
  saveShift();
  renderShift();
});

// Initialize
applyLanguage();
