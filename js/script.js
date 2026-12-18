
const products = [
  // ---------- Dell ----------
  { brand: "Dell", name: "Dell Inspiron 15", color: "gray",  cpu: "Intel Core i5", ram: "8 GB",  storage: "512 GB SSD", screen: "15.6 بوصة", price: 680000,  image: "images/dell_laptop.jpg" },
  { brand: "Dell", name: "Dell Inspiron 15", color: "white", cpu: "Intel Core i5", ram: "8 GB",  storage: "512 GB SSD", screen: "15.6 بوصة", price: 700000,  image: "images/dell_laptop,jpg.jpg" },
  { brand: "Dell", name: "Dell Inspiron 15", color: "black", cpu: "Intel Core i5", ram: "8 GB",  storage: "512 GB SSD", screen: "15.6 بوصة", price: 680000,  image: "images/dell_ui.jpg" },
  { brand: "Dell", name: "Dell XPS 13",      color: "gray",  cpu: "Intel Core i7", ram: "16 GB", storage: "1 TB SSD",   screen: "13.4 بوصة", price: 1500000, image: "images/dell_laptop,jpg.jpg" },
  { brand: "Dell", name: "Dell XPS 13",      color: "white", cpu: "Intel Core i7", ram: "16 GB", storage: "1 TB SSD",   screen: "13.4 بوصة", price: 1550000, image: "images/hp_laptop.jpg" },
  { brand: "Dell", name: "Dell XPS 13",      color: "black", cpu: "Intel Core i7", ram: "16 GB", storage: "1 TB SSD",   screen: "13.4 بوصة", price: 1500000, image: "images/dell_laptop.jpg" },

  // ---------- HP ----------
  { brand: "HP", name: "HP Pavilion 14", color: "gray",  cpu: "AMD Ryzen 5",   ram: "8 GB",  storage: "512 GB SSD", screen: "14 بوصة",   price: 630000,  image: "images/hp_laptopp..jpg" },
  { brand: "HP", name: "HP Pavilion 14", color: "white", cpu: "AMD Ryzen 5",   ram: "8 GB",  storage: "512 GB SSD", screen: "14 بوصة",   price: 650000,  image: "images/hp_dell_laptopppppp.jpg" },
  { brand: "HP", name: "HP Pavilion 14", color: "black", cpu: "AMD Ryzen 5",   ram: "8 GB",  storage: "512 GB SSD", screen: "14 بوصة",   price: 630000,  image: "images/hp_dell_laptopppp.jpg" },
  { brand: "HP", name: "HP Envy 15",     color: "gray",  cpu: "Intel Core i7", ram: "16 GB", storage: "1 TB SSD",   screen: "15.6 بوصة", price: 1280000, image: "images/hpdell_laptoppppp.jpg" },
  { brand: "HP", name: "HP Envy 15",     color: "white", cpu: "Intel Core i7", ram: "16 GB", storage: "1 TB SSD",   screen: "15.6 بوصة", price: 1310000, image: "images/hp_laptopp..jpg" },
  { brand: "HP", name: "HP Envy 15",     color: "black", cpu: "Intel Core i7", ram: "16 GB", storage: "1 TB SSD",   screen: "15.6 بوصة", price: 1280000, image: "images/hp_dell_laptoppp.jpg" },

  // ---------- Lenovo ----------
  { brand: "Lenovo", name: "Lenovo IdeaPad 3",    color: "gray",  cpu: "Intel Core i3", ram: "8 GB",  storage: "256 GB SSD", screen: "15.6 بوصة", price: 510000,  image: "images/lenovodell_laptoppp.jpg" },
  { brand: "Lenovo", name: "Lenovo IdeaPad 3",    color: "white", cpu: "Intel Core i3", ram: "8 GB",  storage: "256 GB SSD", screen: "15.6 بوصة", price: 525000,  image: "images/lenovodell_laptop.jpg" },
  { brand: "Lenovo", name: "Lenovo IdeaPad 3",    color: "black", cpu: "Intel Core i3", ram: "8 GB",  storage: "256 GB SSD", screen: "15.6 بوصة", price: 510000,  image: "images/lenovodell_laptopp.jpg" },
  { brand: "Lenovo", name: "Lenovo ThinkPad E14", color: "gray",  cpu: "Intel Core i5", ram: "16 GB", storage: "512 GB SSD", screen: "14 بوصة",   price: 1075000, image: "images/lenovodell_laptoppppp.jpg" },
  { brand: "Lenovo", name: "Lenovo ThinkPad E14", color: "white", cpu: "Intel Core i5", ram: "16 GB", storage: "512 GB SSD", screen: "14 بوصة",   price: 1100000, image: "images/lenovo_laptop.jpg" },
  { brand: "Lenovo", name: "Lenovo ThinkPad E14", color: "black", cpu: "Intel Core i5", ram: "16 GB", storage: "512 GB SSD", screen: "14 بوصة",   price: 1075000, image: "images/lenovodell_laptopppp.jpg" }
];


const colorNames = { gray: "رصاصي", white: "أبيض", black: "أسود" };


const palette = {
  gray:  { body: "#9aa3ad", edge: "#7b848e", key: "#6f7882" },
  white: { body: "#f4f5f7", edge: "#cfd3d9", key: "#c3c8cf" },
  black: { body: "#2a2b30", edge: "#16171a", key: "#3b3d44" }
};


let selectedBrand = "all";
let selectedColor = "all";


const productsEl = document.getElementById("products");
const countEl = document.getElementById("count");
const heroEl = document.getElementById("heroLaptop");


function laptopImage(color) {
  const c = palette[color];
  const svg = `<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
    <rect x="40" y="14" width="160" height="104" rx="8" fill="${c.body}" stroke="${c.edge}" stroke-width="3"/>
    <rect x="50" y="24" width="140" height="84" rx="3" fill="#0f2238"/>
    <path d="M50 24 H190 L120 108 H50 Z" fill="#4aa3ff" opacity=".25"/>
    <path d="M14 126 H226 L214 146 Q212 150 206 150 H34 Q28 150 26 146 Z" fill="${c.body}" stroke="${c.edge}" stroke-width="3"/>
    <rect x="96" y="132" width="48" height="8" rx="3" fill="${c.key}"/>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}


function formatPrice(n) {
  return n.toLocaleString("en-US") + " د.ع";
}


function cardHTML(p) {
  const src = p.image ? p.image : laptopImage(p.color);
  const orderLink = "contact.html?product=" + encodeURIComponent(p.name + " - " + colorNames[p.color]);
  return `
  <article class="card ${p.brand.toLowerCase()}">
    <div class="pic">
      <span class="tag">${p.brand}</span>
      <img src="${src}" alt="${p.name} باللون ${colorNames[p.color]}" onerror="this.onerror=null;this.src='${laptopImage(p.color)}';">
    </div>
    <div class="info">
      <h3 class="name">${p.name}</h3>
      <ul class="specs">
        <li><small>المعالج</small>${p.cpu}</li>
        <li><small>الذاكرة</small>${p.ram}</li>
        <li><small>التخزين</small>${p.storage}</li>
        <li><small>الشاشة</small>${p.screen}</li>
      </ul>
      <div class="color-line"><i class="sw ${p.color}"></i>اللون: ${colorNames[p.color]}</div>
      <div class="buy-row">
        <div class="price">${formatPrice(p.price)}</div>
        <a class="buy" href="${orderLink}">اطلب الآن</a>
      </div>
    </div>
  </article>`;
}


function render() {
  const list = products.filter(p =>
    (selectedBrand === "all" || p.brand === selectedBrand) &&
    (selectedColor === "all" || p.color === selectedColor)
  );
  heroEl.src = laptopImage(selectedColor === "all" ? "gray" : selectedColor);
  countEl.textContent = "عدد الحاسبات المعروضة: " + list.length;
  productsEl.innerHTML = list.length
    ? list.map(cardHTML).join("")
    : '<p class="empty">لا توجد حاسبات بهذه المواصفات. جرّب شركة أو لونا آخر.</p>';
}


function setupGroup(containerId, dataKey, onChange) {
  const box = document.getElementById(containerId);
  box.addEventListener("click", function (e) {
    const btn = e.target.closest("button");
    if (!btn) return;
    box.querySelectorAll("button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    onChange(btn.dataset[dataKey]);
    render();
  });
}

setupGroup("brandOptions", "brand", v => (selectedBrand = v));
setupGroup("colorOptions", "color", v => (selectedColor = v));
render();

