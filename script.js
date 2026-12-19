// Bilingual Dictionary (Burmese / English)
const i18n = {
  my: {
    appTitle: "ZMH Smart POS",
    appSubtitle: "ကိုယ်ပိုင် အရောင်းစနစ်",
    searchPlaceholder: "ပစ္စည်းရှာရန်...",
    catAll: "အားလုံး",
    catDrink: "အအေး / ကော်ဖီ",
    catFood: "အစားအစာ",
    catService: "ဝန်ဆောင်မှု",
    cartTitle: "လက်ရှိအမှာစာ",
    clearCart: "အားလုံးဖျက်",
    emptyCart: "ပစ္စည်းမရွေးရသေးပါ",
    subtotal: "ကျသင့်ငွေ",
    discount: "လျှော့ဈေး (%)",
    tax: "အခွန် (5%)",
    grandTotal: "စုစုပေါင်း",
    paymentMethod: "ငွေပေးချေမှုနည်းလမ်း",
    payCash: "ငွေသား",
    payKpay: "KBZPay",
    payWave: "WavePay",
    checkout: "ငွေရှင်းမည် / ဘောင်ချာထုတ်မည်",
    thankYou: "ဝယ်ယူအားပေးမှုကို ကျေးဇူးတင်ပါသည်",
    printReceipt: "Print ထုတ်မည်",
    close: "ပိတ်မည်",
    emptyAlert: "ကျေးဇူးပြု၍ ပစ္စည်းအနည်းဆုံး တစ်မျိုးရွေးပါ။"
  },
  en: {
    appTitle: "ZMH Smart POS",
    appSubtitle: "Professional Point of Sale",
    searchPlaceholder: "Search products...",
    catAll: "All",
    catDrink: "Drinks / Coffee",
    catFood: "Food",
    catService: "Services",
    cartTitle: "Current Order",
    clearCart: "Clear All",
    emptyCart: "No items selected",
    subtotal: "Subtotal",
    discount: "Discount (%)",
    tax: "Tax (5%)",
    grandTotal: "Grand Total",
    paymentMethod: "Payment Method",
    payCash: "Cash",
    payKpay: "KBZPay",
    payWave: "WavePay",
    checkout: "Checkout / Receipt",
    thankYou: "Thank you for your purchase!",
    printReceipt: "Print Receipt",
    close: "Close",
    emptyAlert: "Please add at least one item to the order."
  }
};

// Sample Products (သင့်ဆိုင်၏ ပစ္စည်းများအတိုင်း ပြင်ဆင်နိုင်ပါသည်)
const products = [
  { id: 1, category: "drink", icon: "☕", price: 3500, name: { my: "အမေရိကန်နို (အအေး)", en: "Iced Americano" } },
  { id: 2, category: "drink", icon: "🧋", price: 4500, name: { my: "ကော်ဖီလတ်တေး", en: "Caffe Latte" } },
  { id: 3, category: "drink", icon: "🍵", price: 4000, name: { my: "မတ်ချာလတ်တေး", en: "Matcha Latte" } },
  { id: 4, category: "food", icon: "🍜", price: 5500, name: { my: "ရွှေတောင်ခေါက်ဆွဲ", en: "Shwe Taung Khauk Swe" } },
  { id: 5, category: "food", icon: "🥪", price: 3000, name: { my: "ကလပ်ဆင်းဒဝစ်ချ်", en: "Club Sandwich" } },
  { id: 6, category: "food", icon: "🍟", price: 2500, name: { my: "အာလူးချောင်းကြော်", en: "French Fries" } },
  { id: 7, category: "service", icon: "🎨", price: 25000, name: { my: "လိုဂို ဒီဇိုင်း", en: "Logo Design" } },
  { id: 8, category: "service", icon: "📇", price: 15000, name: { my: "လိပ်စာကတ် ဒီဇိုင်း", en: "Business Card Design" } }
];

// State
let currentLang = localStorage.getItem("zmh_pos_lang") || "my";
let currentCategory = "all";
let searchQuery = "";
let paymentMethod = "cash";
let cart = [];

// DOM Elements
const productGrid = document.getElementById("productGrid");
const cartItemsEl = document.getElementById("cartItems");
const subtotalEl = document.getElementById("subtotalAmount");
const taxEl = document.getElementById("taxAmount");
const grandTotalEl = document.getElementById("grandTotalAmount");
const discountInput = document.getElementById("discountInput");
const searchInput = document.getElementById("searchInput");
const langToggle = document.getElementById("langToggle");
const langLabel = document.getElementById("langLabel");
const receiptModal = document.getElementById("receiptModal");

function formatMMK(num) {
  return Math.round(num).toLocaleString("en-US") + " MMK";
}

// Language Update
function applyLanguage() {
  document.documentElement.lang = currentLang;
  langLabel.textContent = currentLang === "my" ? "EN" : "မြန်မာ";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (i18n[currentLang][key]) {
      el.textContent = i18n[currentLang][key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (i18n[currentLang][key]) {
      el.placeholder = i18n[currentLang][key];
    }
  });

  renderProducts();
  renderCart();
}

// Render Products
function renderProducts() {
  const filtered = products.filter(p => {
    const matchCat = currentCategory === "all" || p.category === currentCategory;
    const matchSearch =
      p.name.my.toLowerCase().includes(searchQuery) ||
      p.name.en.toLowerCase().includes(searchQuery);
    return matchCat && matchSearch;
  });

  productGrid.innerHTML = filtered
    .map(
      p => `
      <div class="product-card" onclick="addToCart(${p.id})">
        <div>
          <div class="product-badge">${p.icon}</div>
          <div class="product-name">${p.name[currentLang]}</div>
        </div>
        <div class="product-price">${formatMMK(p.price)}</div>
      </div>
    `
    )
    .join("");
}

// Cart Operations
function addToCart(productId) {
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    const product = products.find(p => p.id === productId);
    cart.push({ ...product, qty: 1 });
  }
  renderCart();
}

function updateQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== productId);
  }
  renderCart();
}

function calculateTotals() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discountPct = Math.min(100, Math.max(0, Number(discountInput.value) || 0));
  const discountAmt = subtotal * (discountPct / 100);
  const afterDiscount = subtotal - discountAmt;
  const tax = afterDiscount * 0.05;
  const grandTotal = afterDiscount + tax;
  return { subtotal, discountPct, discountAmt, tax, grandTotal };
}

function renderCart() {
  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<div class="empty-cart">${i18n[currentLang].emptyCart}</div>`;
  } else {
    cartItemsEl.innerHTML = cart
      .map(
        item => `
        <div class="cart-item">
          <div class="cart-item-info">
            <div class="cart-item-name">${item.name[currentLang]}</div>
            <div class="cart-item-price">${formatMMK(item.price)} × ${item.qty}</div>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
          </div>
        </div>
      `
      )
      .join("");
  }

  const totals = calculateTotals();
  subtotalEl.textContent = formatMMK(totals.subtotal);
  taxEl.textContent = formatMMK(totals.tax);
  grandTotalEl.textContent = formatMMK(totals.grandTotal);
}

// Event Listeners
langToggle.addEventListener("click", () => {
  currentLang = currentLang === "my" ? "en" : "my";
  localStorage.setItem("zmh_pos_lang", currentLang);
  applyLanguage();
});

document.querySelectorAll(".cat-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.getAttribute("data-category");
    renderProducts();
  });
});

searchInput.addEventListener("input", e => {
  searchQuery = e.target.value.trim().toLowerCase();
  renderProducts();
});

discountInput.addEventListener("input", renderCart);

document.getElementById("clearCartBtn").addEventListener("click", () => {
  cart = [];
  renderCart();
});

document.querySelectorAll(".pay-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".pay-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    paymentMethod = btn.getAttribute("data-method");
  });
});

// Checkout & Receipt
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert(i18n[currentLang].emptyAlert);
    return;
  }

  const totals = calculateTotals();
  const orderId = "ZMH-" + Date.now().toString().slice(-6);
  const dateStr = new Date().toLocaleString();

  document.getElementById("receiptDate").textContent = dateStr;
  document.getElementById("receiptId").textContent = `Order #: ${orderId}`;

  document.getElementById("receiptItems").innerHTML = cart
    .map(
      item => `
      <div class="receipt-row">
        <span>${item.name[currentLang]} x${item.qty}</span>
        <span>${formatMMK(item.price * item.qty)}</span>
      </div>
    `
    )
    .join("");

  document.getElementById("receiptTotals").innerHTML = `
    <div class="receipt-row"><span>${i18n[currentLang].subtotal}</span><span>${formatMMK(totals.subtotal)}</span></div>
    <div class="receipt-row"><span>${i18n[currentLang].discount}</span><span>-${formatMMK(totals.discountAmt)}</span></div>
    <div class="receipt-row"><span>${i18n[currentLang].tax}</span><span>${formatMMK(totals.tax)}</span></div>
    <div class="receipt-row" style="font-weight:700;font-size:15px;margin-top:6px;">
      <span>${i18n[currentLang].grandTotal}</span><span>${formatMMK(totals.grandTotal)}</span>
    </div>
    <div class="receipt-row" style="margin-top:6px;color:#64748b;">
      <span>${i18n[currentLang].paymentMethod}</span><span>${paymentMethod.toUpperCase()}</span>
    </div>
  `;

  // Save to localStorage sales history
  const history = JSON.parse(localStorage.getItem("zmh_pos_sales") || "[]");
  history.push({ orderId, dateStr, paymentMethod, items: cart, totals });
  localStorage.setItem("zmh_pos_sales", JSON.stringify(history));

  receiptModal.classList.add("active");
});

document.getElementById("printReceiptBtn").addEventListener("click", () => {
  window.print();
});

document.getElementById("closeModalBtn").addEventListener("click", () => {
  receiptModal.classList.remove("active");
  cart = [];
  discountInput.value = 0;
  renderCart();
});

// Initialize
applyLanguage();
