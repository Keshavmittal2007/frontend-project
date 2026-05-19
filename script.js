// -----------------------------
// Products (MORE pictures + prices + discount)
// -----------------------------
const products = [
  { id:"p1",  name:"Urban Runner", category:"running", price:2999, mrp:3499, rating:4.7, tag:"Bestseller", discount:14,
    image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1400&q=70", featured:true },

  { id:"p2",  name:"Classic White Sneaker", category:"sneakers", price:2199, mrp:2699, rating:4.5, tag:"Classic", discount:19,
    image:"https://images.unsplash.com/photo-1528701800489-20be3c1ea4c9?auto=format&fit=crop&w=1400&q=70", featured:true },

  { id:"p3",  name:"Street High-Top", category:"sneakers", price:3499, mrp:3999, rating:4.6, tag:"New", discount:12,
    image:"https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1400&q=70", featured:true },

  { id:"p4",  name:"Daily Comfort Slip-on", category:"casual", price:1799, mrp:2299, rating:4.3, tag:"Comfort", discount:22,
    image:"https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&w=1400&q=70", featured:false },

  { id:"p5",  name:"Pro Mesh Runner", category:"running", price:3899, mrp:4599, rating:4.8, tag:"Top Rated", discount:15,
    image:"https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=1400&q=70", featured:true },

  { id:"p6",  name:"Minimal Formal Derby", category:"formal", price:3299, mrp:3999, rating:4.4, tag:"Formal", discount:18,
    image:"https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=1400&q=70", featured:false },

  { id:"p7",  name:"Canvas Casual Low", category:"casual", price:1599, mrp:1999, rating:4.2, tag:"Everyday", discount:20,
    image:"https://images.unsplash.com/photo-1520256862855-398228c41684?auto=format&fit=crop&w=1400&q=70", featured:false },

  { id:"p8",  name:"Sport Knit Trainer", category:"running", price:2699, mrp:3199, rating:4.5, tag:"Lightweight", discount:16,
    image:"https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1400&q=70", featured:false },

  { id:"p9",  name:"Grey Street Sneaker", category:"sneakers", price:3799, mrp:4499, rating:4.7, tag:"Premium", discount:15,
    image:"https://images.unsplash.com/photo-1518002171953-a080ee817e1f?auto=format&fit=crop&w=1400&q=70", featured:true },

  { id:"p10", name:"Leather Oxford Pro", category:"formal", price:4999, mrp:5999, rating:4.8, tag:"Luxury", discount:16,
    image:"https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1400&q=70", featured:true },

  { id:"p11", name:"Red Sprint Runner", category:"running", price:2899, mrp:3399, rating:4.4, tag:"Runner", discount:15,
    image:"https://images.unsplash.com/photo-1584735175097-719d848f8449?auto=format&fit=crop&w=1400&q=70", featured:false },

  { id:"p12", name:"White Minimal Sneaker", category:"sneakers", price:2599, mrp:2999, rating:4.4, tag:"Clean", discount:13,
    image:"https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1400&q=70", featured:false },

  { id:"p13", name:"Blue Casual Flex", category:"casual", price:1899, mrp:2399, rating:4.3, tag:"Soft", discount:21,
    image:"https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1400&q=70", featured:false },

  { id:"p14", name:"Trail Runner Grip", category:"running", price:4199, mrp:4999, rating:4.6, tag:"Outdoor", discount:16,
    image:"https://images.unsplash.com/photo-1603808033192-082d6919d3e1?auto=format&fit=crop&w=1400&q=70", featured:true },

  { id:"p15", name:"Black Formal Classic", category:"formal", price:3599, mrp:4299, rating:4.5, tag:"Office", discount:16,
    image:"https://images.unsplash.com/photo-1521093470119-a3acdc43374a?auto=format&fit=crop&w=1400&q=70", featured:false },
];

// -----------------------------
// Helpers
// -----------------------------
const money = (n) => `₹${n.toLocaleString("en-IN")}`;

function toast(msg){
  const el = document.getElementById("toast");
  if(!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(()=> el.classList.remove("show"), 1600);
}

function getCart(){
  try { return JSON.parse(localStorage.getItem("shoeshop_cart") || "{}"); }
  catch { return {}; }
}
function setCart(cart){
  localStorage.setItem("shoeshop_cart", JSON.stringify(cart));
}
function cartCount(cart){
  return Object.values(cart).reduce((a,b)=>a+b,0);
}
function setCartCountUI(){
  const el = document.getElementById("cartCount");
  if(!el) return;
  el.textContent = cartCount(getCart());
}

// -----------------------------
// Rendering
// -----------------------------
function productCard(p){
  return `
  <article class="card">
    <div class="card-img">
      <img src="${p.image}" alt="${p.name}" loading="lazy"/>
      <div class="badges">
        <span class="badge">${p.tag}</span>
        <span class="badge discount">${p.discount}% OFF</span>
      </div>
    </div>
    <div class="card-body">
      <div class="card-top">
        <h3 class="card-title">${p.name}</h3>
        <div class="rating">★ ${p.rating.toFixed(1)}</div>
      </div>
      <div class="card-sub muted small">${p.category.toUpperCase()}</div>

      <div class="card-row">
        <div class="price">
          ${money(p.price)}
          <span class="strike">${money(p.mrp)}</span>
        </div>
      </div>

      <div class="card-actions">
        <a class="btn" href="product.html?id=${p.id}">View</a>
        <button class="btn primary" data-add="${p.id}">Add</button>
      </div>
    </div>
  </article>`;
}

function featuredCard(p){
  return `
  <article class="featured-card">
    <img src="${p.image}" alt="${p.name}" loading="lazy"/>
    <div class="featured-body">
      <div>
        <strong>${p.name}</strong>
        <div class="muted small">★ ${p.rating.toFixed(1)} • ${money(p.price)}</div>
      </div>
      <a class="btn small-btn" href="product.html?id=${p.id}">Open</a>
    </div>
  </article>`;
}

function applyHomeFilters(){
  const q = (document.getElementById("searchInput")?.value || "").trim().toLowerCase();
  const cat = document.getElementById("categorySelect")?.value || "all";
  const sort = document.getElementById("sortSelect")?.value || "featured";

  let list = [...products];

  if(q){
    list = list.filter(p => (p.name + " " + p.tag + " " + p.category).toLowerCase().includes(q));
  }
  if(cat !== "all"){
    list = list.filter(p => p.category === cat);
  }

  if(sort === "priceLow") list.sort((a,b)=>a.price-b.price);
  if(sort === "priceHigh") list.sort((a,b)=>b.price-a.price);
  if(sort === "ratingHigh") list.sort((a,b)=>b.rating-a.rating);
  if(sort === "featured") list.sort((a,b)=>Number(b.featured)-Number(a.featured));

  const grid = document.getElementById("productGrid");
  if(grid) grid.innerHTML = list.map(productCard).join("");
}

function renderFeatured(){
  const list = [...products]
    .filter(p=>p.featured)
    .sort((a,b)=>b.rating-a.rating)
    .slice(0,4);

  const box = document.getElementById("featuredGrid");
  if(box) box.innerHTML = list.map(featuredCard).join("");
}

// -----------------------------
// Cart actions
// -----------------------------
function addToCart(id){
  const cart = getCart();
  cart[id] = (cart[id] || 0) + 1;
  setCart(cart);
  setCartCountUI();
  toast("Added to cart ✅");
}

function changeQty(id, delta){
  const cart = getCart();
  const next = (cart[id] || 0) + delta;
  if(next <= 0) delete cart[id];
  else cart[id] = next;
  setCart(cart);
  setCartCountUI();
  renderCartPageUI();
}

function removeItem(id){
  const cart = getCart();
  delete cart[id];
  setCart(cart);
  setCartCountUI();
  renderCartPageUI();
}

// -----------------------------
// Home init
// -----------------------------
function initHomePage(){
  setCartCountUI();
  renderFeatured();
  applyHomeFilters();

  // mobile menu
  const menuBtn = document.getElementById("menuBtn");
  const mobileNav = document.getElementById("mobileNav");
  if(menuBtn && mobileNav){
    menuBtn.addEventListener("click", ()=> mobileNav.classList.toggle("show"));
  }

  // category chips
  document.querySelectorAll(".cat").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const cat = btn.dataset.cat;
      const sel = document.getElementById("categorySelect");
      if(sel) sel.value = cat;
      applyHomeFilters();
      document.getElementById("shop")?.scrollIntoView({behavior:"smooth"});
    });
  });

  // filters
  document.getElementById("categorySelect")?.addEventListener("change", applyHomeFilters);
  document.getElementById("sortSelect")?.addEventListener("change", applyHomeFilters);
  document.getElementById("searchInput")?.addEventListener("input", applyHomeFilters);
  document.getElementById("searchBtn")?.addEventListener("click", applyHomeFilters);
  document.getElementById("clearBtn")?.addEventListener("click", ()=>{
    const s = document.getElementById("searchInput");
    const c = document.getElementById("categorySelect");
    const so = document.getElementById("sortSelect");
    if(s) s.value="";
    if(c) c.value="all";
    if(so) so.value="featured";
    applyHomeFilters();
    toast("Cleared ✅");
  });

  // delegate add to cart
  document.addEventListener("click", (e)=>{
    const id = e.target?.dataset?.add;
    if(id) addToCart(id);
  });
}

// -----------------------------
// Product page init
// -----------------------------
function initProductPage(){
  setCartCountUI();

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const p = products.find(x=>x.id===id);

  const box = document.getElementById("productDetails");
  if(!box) return;

  if(!p){
    box.innerHTML = `<p class="muted">Product not found. <a href="index.html#shop">Go back</a></p>`;
    return;
  }

  box.innerHTML = `
    <img src="${p.image}" alt="${p.name}" />
    <div>
      <div class="p-pill">${p.category.toUpperCase()} • ${p.discount}% OFF</div>
      <h1 class="p-title">${p.name}</h1>

      <div class="p-info muted">Rating: ★ ${p.rating.toFixed(1)}</div>
      <div class="p-info">
        <span style="font-weight:950; font-size:1.5rem;">${money(p.price)}</span>
        <span class="strike">${money(p.mrp)}</span>
      </div>

      <p class="muted">
        Premium build quality, cushioned comfort, and modern design.
        (Demo description — replace with your real shoe details.)
      </p>

      <div class="p-actions">
        <button class="btn primary" id="addBtn">Add to Cart</button>
        <a class="btn" href="cart.html">Go to Cart</a>
        <a class="btn ghost" href="index.html#shop">Back</a>
      </div>
    </div>
  `;

  document.getElementById("addBtn")?.addEventListener("click", ()=>{
    addToCart(p.id);
  });
}

// -----------------------------
// Cart page init + render
// -----------------------------
function renderCartPageUI(){
  const itemsBox = document.getElementById("cartItems");
  if(!itemsBox) return;

  const cart = getCart();
  const ids = Object.keys(cart);

  if(ids.length === 0){
    itemsBox.innerHTML = `<div class="muted">Your cart is empty. <a href="index.html#shop">Shop now</a></div>`;
    document.getElementById("subTotal").textContent = money(0);
    document.getElementById("ship").textContent = money(0);
    document.getElementById("grandTotal").textContent = money(0);
    return;
  }

  let subtotal = 0;
  itemsBox.innerHTML = ids.map(id=>{
    const p = products.find(x=>x.id===id);
    const qty = cart[id];
    const line = p.price * qty;
    subtotal += line;

    return `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.name}" />
        <div>
          <div class="cart-top">
            <div>
              <p class="cart-name">${p.name}</p>
              <div class="muted small">${p.category.toUpperCase()} • ${money(p.price)}</div>
            </div>
            <button class="trash" data-remove="${p.id}">🗑️</button>
          </div>

          <div class="qty">
            <button data-dec="${p.id}">−</button>
            <span>${qty}</span>
            <button data-inc="${p.id}">+</button>
            <div style="margin-left:auto; font-weight:950;">${money(line)}</div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  const shipping = subtotal >= 2500 ? 0 : 99;
  const total = subtotal + shipping;

  document.getElementById("subTotal").textContent = money(subtotal);
  document.getElementById("ship").textContent = money(shipping);
  document.getElementById("grandTotal").textContent = money(total);
}

function initCartPage(){
  setCartCountUI();
  renderCartPageUI();

  document.addEventListener("click", (e)=>{
    const inc = e.target?.dataset?.inc;
    const dec = e.target?.dataset?.dec;
    const rem = e.target?.dataset?.remove;
    if(inc) changeQty(inc, +1);
    if(dec) changeQty(dec, -1);
    if(rem) removeItem(rem);
  });

  document.getElementById("clearCartBtn")?.addEventListener("click", ()=>{
    setCart({});
    setCartCountUI();
    renderCartPageUI();
    toast("Cart cleared ✅");
  });

  document.getElementById("checkoutBtn")?.addEventListener("click", ()=>{
    const cart = getCart();
    if(Object.keys(cart).length === 0){
      toast("Cart empty");
      return;
    }
    setCart({});
    setCartCountUI();
    renderCartPageUI();
    document.getElementById("orderMsg").textContent = "✅ Order placed successfully! (Demo checkout)";
    toast("Order placed ✅");
  });
}
document.getElementById("clearCartBtn")?.addEventListener("click", ()=>{
  setCart({});
  setCartCountUI();
  renderCartPageUI();
  toast("Cart cleared ✅");
});

// Export to window for html to call
window.initHomePage = initHomePage;
window.initProductPage = initProductPage;
window.initCartPage = initCartPage;