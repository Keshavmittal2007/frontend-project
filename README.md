# frontend-project
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>ShoeSpot • Premium Shoes</title>
  <link rel="stylesheet" href="style.css"/>
</head>
<body>
  <!-- Header -->
  <header class="header">
    <div class="container header-inner">
      <a class="logo" href="index.html">
        <span class="logo-dot"></span>
        <span>ShoeSpot</span>
      </a>

      <nav class="nav">
        <a href="#shop">Shop</a>
        <a href="#categories">Categories</a>
        <a href="#featured">Featured</a>
      </nav>

      <div class="header-actions">
        <div class="search">
          <input id="searchInput" type="text" placeholder="Search shoes (runner, leather, classic)..." />
          <button id="searchBtn" class="icon-btn" aria-label="Search">🔎</button>
        </div>
        <a class="cart-pill" href="cart.html" aria-label="Go to cart">
          🛒 Cart <span id="cartCount" class="count">0</span>
        </a>
      </div>

      <button class="menu-btn" id="menuBtn">☰</button>
    </div>

    <div class="mobile-nav" id="mobileNav">
      <a href="#shop">Shop</a>
      <a href="#categories">Categories</a>
      <a href="#featured">Featured</a>
      <a href="cart.html">Cart</a>
    </div>
  </header>

  <!-- Hero -->
  <section class="hero">
    <div class="container hero-inner">
      <div class="hero-left">
        <div class="hero-tag">🔥 New Collection • 2026</div>
        <h1>Premium shoes that feel as good as they look.</h1>
        <p class="muted">
          Sneakers, running, casual, formal — all in one modern store layout.
          Add to cart, open product page, and checkout (demo).
        </p>

        <div class="hero-cta">
          <a class="btn primary" href="#shop">Shop Now</a>
          <a class="btn ghost" href="#featured">See Featured</a>
          <a class="btn" href="cart.html">Go to Cart</a>
        </div>

        <div class="hero-stats">
          <div class="stat">
            <div class="stat-num">4.8★</div>
            <div class="stat-text muted">Avg rating</div>
          </div>
          <div class="stat">
            <div class="stat-num">12K+</div>
            <div class="stat-text muted">Happy buyers</div>
          </div>
          <div class="stat">
            <div class="stat-num">7 Days</div>
            <div class="stat-text muted">Easy return</div>
          </div>
        </div>
      </div>

      <div class="hero-right">
        <div class="hero-card">
          <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1400&q=70" alt="Shoes"/>
          <div class="hero-card-bottom">
            <div>
              <div class="hero-title">Urban Runner</div>
              <div class="muted small">Best seller</div>
            </div>
            <div class="hero-price">₹2,999</div>
          </div>
        </div>

        <div class="mini-strip">
          <img src="https://images.unsplash.com/photo-1528701800489-20be3c1ea4c9?auto=format&fit=crop&w=700&q=70" alt="shoe"/>
          <img src="https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=700&q=70" alt="shoe"/>
          <img src="https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&w=700&q=70" alt="shoe"/>
        </div>
      </div>
    </div>
  </section>

  <!-- Categories -->
  <section class="section" id="categories">
    <div class="container">
      <div class="section-head">
        <h2>Shop by Category</h2>
        <p class="muted">Click any category to filter products instantly.</p>
      </div>

      <div class="cats">
        <button class="cat" data-cat="all">
          <span class="cat-emoji">🧺</span>
          <div>
            <div class="cat-title">All</div>
            <div class="muted small">Everything</div>
          </div>
        </button>

        <button class="cat" data-cat="sneakers">
          <span class="cat-emoji">👟</span>
          <div>
            <div class="cat-title">Sneakers</div>
            <div class="muted small">Street style</div>
          </div>
        </button>

        <button class="cat" data-cat="running">
          <span class="cat-emoji">🏃</span>
          <div>
            <div class="cat-title">Running</div>
            <div class="muted small">Lightweight</div>
          </div>
        </button>

        <button class="cat" data-cat="casual">
          <span class="cat-emoji">🙂</span>
          <div>
            <div class="cat-title">Casual</div>
            <div class="muted small">Daily wear</div>
          </div>
        </button>

        <button class="cat" data-cat="formal">
          <span class="cat-emoji">🕴️</span>
          <div>
            <div class="cat-title">Formal</div>
            <div class="muted small">Office ready</div>
          </div>
        </button>
      </div>
    </div>
  </section>

  <!-- Featured -->
  <section class="section" id="featured">
    <div class="container">
      <div class="section-head">
        <h2>Featured Picks</h2>
        <p class="muted">Top rated shoes this week.</p>
      </div>

      <div class="featured-grid" id="featuredGrid"></div>
    </div>
  </section>

  <!-- Shop -->
  <section class="section" id="shop">
    <div class="container">
      <div class="section-head">
        <h2>All Products</h2>
        <p class="muted">More pictures + better design + product pages.</p>
      </div>

      <div class="filters">
        <select id="categorySelect">
          <option value="all">All categories</option>
          <option value="sneakers">Sneakers</option>
          <option value="running">Running</option>
          <option value="casual">Casual</option>
          <option value="formal">Formal</option>
        </select>

        <select id="sortSelect">
          <option value="featured">Sort: Featured</option>
          <option value="priceLow">Price: Low to High</option>
          <option value="priceHigh">Price: High to Low</option>
          <option value="ratingHigh">Rating: High to Low</option>
        </select>

        <button id="clearBtn" class="btn small-btn">Clear</button>
      </div>

      <div class="grid" id="productGrid"></div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="footer">
    <div class="container footer-inner">
      <div>
        <div class="logo small-logo">
          <span class="logo-dot"></span>
          <span>ShoeSpot</span>
        </div>
        <p class="muted small">Demo store UI • HTML • CSS • JS</p>
      </div>
      <p class="muted small">© <span id="year"></span> ShoeSpot</p>
    </div>
  </footer>

  <div class="toast" id="toast"></div>

  <script src="script.js"></script>
  <script>
    document.getElementById("year").textContent = new Date().getFullYear();
    initHomePage();
  </script>

  <section class="section" id="contact">
  <div class="container">
    <div class="section-head">
      <h2>Contact Us</h2>
      <p class="muted">Need help? Call / WhatsApp / Email us anytime.</p>
    </div>

    <div class="contact-grid">
      <div class="contact-card">
        <h3>Store Details</h3>
        <p class="muted">📍 Address: Factory road,Kotkapura</p>
        <p class="muted">🕒 Hours: Mon–Sat 10:00 AM – 8:00 PM</p>
        <p class="muted">🔁 Returns: 7 days easy return</p>
      </div>

      <div class="contact-card">
        <h3>Call / WhatsApp</h3>
        <p class="muted">📞 Phone: +91-9815599890</p>
        <p class="muted">💬 WhatsApp: +91-9815599890</p>

        <!-- WhatsApp button -->
        <a class="btn primary full"
           href="https://wa.me/919815599890?text=Hello%20ShoeSpot%2C%20I%20want%20to%20buy%20shoes."
           target="_blank">
          Message on WhatsApp
        </a>
      </div>

      <div class="contact-card">
        <h3>Email</h3>
        <p class="muted">📧 Email: keshavmittal.kkp@gmail.com</p>
        <p class="muted small">Tip: Replace this email with your real shop email.</p>

        <a class="btn full" href="mailto:yourshop@email.com?subject=Shoe%20Inquiry&body=Hello%20ShoeSpot%2C%20I%20need%20help%20with...">
          Send Email
        </a>
      </div>
    </div>
  </div>
</section>
</body>
</html>

<img width="1366" height="646" alt="Screenshot (84)" src="https://github.com/user-attachments/assets/a7dd5c7c-19d6-456f-bb5a-650a6b698847" />
<img width="1366" height="424" alt="Screenshot (83)" src="https://github.com/user-attachments/assets/38d4b4e4-80cb-418e-b742-95f118563d46" />
<img width="1366" height="643" alt="Screenshot (81)" src="https://github.com/user-attachments/assets/e58ef505-4525-4e94-aae8-d0b5853ed087" />
<img width="1366" height="646" alt="Screenshot (79)" src="https://github.com/user-attachments/assets/0fb403cd-3a8d-40a9-89bd-42c0641dc275" />

