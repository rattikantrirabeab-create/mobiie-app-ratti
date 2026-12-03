/**
 * app.js
 * แอปพลิเคชันหลักระบบแค็ตตาล็อกสินค้าชุมชน (Vanilla JavaScript)
 * จัดการ Router, การแสดงผล 10 หน้าจอตาม Wireframe ใน DESIGN.md,
 * State การจัดการข้อมูลจำลอง และการโต้ตอบของผู้ใช้งาน
 */

// Application State
const AppState = {
  currentUser: {
    role: "member", // 'guest', 'member', 'producer', 'admin'
    profile: MOCK_DATA.demoUsers.member
  },
  products: JSON.parse(JSON.stringify(MOCK_DATA.products)), // In-memory copy
  categories: JSON.parse(JSON.stringify(MOCK_DATA.categories)),
  analytics: JSON.parse(JSON.stringify(MOCK_DATA.analytics)),
  selectedTimeframe: "7d",
  searchQuery: "",
  selectedCategory: "all",
  sortBy: "default",
  productViewMode: "list", // 'list' หรือ 'grid' (ตามภาพ Mockup เริ่มต้นด้วย List View)
  currentEditingProductId: null,
  cart: [
    {
      productId: "prod-sample",
      quantity: 1,
      selected: true
    }
  ],
  historyStack: []
};

// SVG Icon Helper
const Icons = {
  home: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>`,
  category: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"></rect><rect width="7" height="7" x="14" y="3" rx="1"></rect><rect width="7" height="7" x="14" y="14" rx="1"></rect><rect width="7" height="7" x="3" y="14" rx="1"></rect></svg>`,
  search: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg>`,
  user: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`,
  arrowLeft: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path></svg>`,
  filter: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>`,
  eye: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>`,
  plus: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>`,
  edit: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"></path><path d="m15 5 4 4"></path></svg>`,
  trash: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path><line x1="10" x2="10" y1="11" y2="17"></line><line x1="14" x2="14" y1="11" y2="17"></line></svg>`,
  chart: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"></path><path d="m19 9-5 5-4-4-3 3"></path></svg>`,
  phone: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`,
  shield: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`,
  check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
  info: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="16" y2="12"></line><line x1="12" x2="12.01" y1="8" y2="8"></line></svg>`
};

// Router Helper
const Router = {
  navigate(route) {
    window.location.hash = route;
  },

  getCurrentRoute() {
    const hash = window.location.hash.slice(1) || "/home";
    const [path, queryString] = hash.split("?");
    const params = new URLSearchParams(queryString || "");
    return { path, params };
  },

  handleRoute() {
    const { path, params } = this.getCurrentRoute();
    const appContainer = document.getElementById("app-content");
    window.scrollTo({ top: 0, behavior: "smooth" });

    // ควบคุมการแสดงผลของ Header และ Bottom Nav ให้ตรงตามภาพ Mockup ของแต่ละหน้า
    const headerEl = document.querySelector(".app-header");
    const bottomNavEl = document.querySelector(".bottom-nav");
    const shellEl = document.querySelector(".mobile-app-shell");

    // หน้าจอที่มี Header เฉพาะตัว (หน้าเริ่มต้น, หน้าเข้าสู่ระบบ, หน้าบัญชีผู้ใช้, หน้าหมวดหมู่, หน้ารายการสินค้า, หน้ารายละเอียดสินค้า, และหน้าตะกร้าสินค้า)
    const hasCustomHeader = path === "/welcome" || path === "/login" || path === "/account" || path === "/profile" || path === "/categories" || path === "/search" || path.startsWith("/product/") || path === "/cart";
    if (headerEl) {
      headerEl.style.display = hasCustomHeader ? "none" : "flex";
    }

    // หน้าจอที่ซ่อนแถบเมนูด้านล่าง (หน้าเริ่มต้น, หน้าเข้าสู่ระบบ, หน้ารายละเอียดสินค้า, และหน้าตะกร้าสินค้า ตามภาพ Mockup)
    const hideBottomNav = path === "/welcome" || path === "/login" || path.startsWith("/product/") || path === "/cart";
    if (bottomNavEl) {
      bottomNavEl.style.display = hideBottomNav ? "none" : "flex";
    }

    if (shellEl) {
      if (hideBottomNav) {
        shellEl.classList.add("no-bottom-nav");
      } else {
        shellEl.classList.remove("no-bottom-nav");
      }
    }

    // Update Bottom Nav active indicator
    this.updateBottomNav(path);

    // Dynamic screen rendering
    if (path === "/home" || path === "/" || path === "") {
      ScreenViews.renderHome(appContainer);
    } else if (path === "/categories") {
      ScreenViews.renderCategories(appContainer);
    } else if (path === "/search") {
      ScreenViews.renderSearch(appContainer, params);
    } else if (path.startsWith("/product/")) {
      const prodId = path.split("/")[2];
      ScreenViews.renderProductDetail(appContainer, prodId);
    } else if (path === "/cart") {
      ScreenViews.renderCart(appContainer);
    } else if (path === "/welcome") {
      ScreenViews.renderWelcome(appContainer);
    } else if (path === "/login") {
      ScreenViews.renderLogin(appContainer);
    } else if (path === "/register") {
      ScreenViews.renderRegister(appContainer);
    } else if (path === "/account" || path === "/profile") {
      ScreenViews.renderAccount(appContainer);
    } else if (path === "/producer") {
      ScreenViews.renderProducerDashboard(appContainer);
    } else if (path === "/product-new") {
      ScreenViews.renderProductForm(appContainer, null);
    } else if (path.startsWith("/product-edit/")) {
      const prodId = path.split("/")[2];
      ScreenViews.renderProductForm(appContainer, prodId);
    } else if (path === "/analytics") {
      ScreenViews.renderAnalytics(appContainer);
    } else if (path === "/admin") {
      ScreenViews.renderAdmin(appContainer);
    } else {
      ScreenViews.renderHome(appContainer);
    }
  },

  updateBottomNav(path) {
    const navItems = document.querySelectorAll(".bottom-nav .nav-item");
    navItems.forEach((item) => {
      const target = item.getAttribute("data-route");
      if (
        (target === "home" && (path === "/home" || path === "/" || path === "")) ||
        (target === "categories" && path === "/categories") ||
        (target === "cart" && path === "/cart") ||
        (target === "account" && ["/account", "/profile", "/login", "/welcome", "/register", "/producer", "/admin", "/analytics"].includes(path))
      ) {
        item.classList.add("active");
      } else {
        item.classList.remove("active");
      }
    });

    // Update account button label based on role
    const accountLabel = document.getElementById("nav-account-label");
    if (accountLabel) {
      if (AppState.currentUser.role === "producer") {
        accountLabel.textContent = "ร้านของฉัน";
      } else if (AppState.currentUser.role === "admin") {
        accountLabel.textContent = "ดูแลระบบ";
      } else {
        accountLabel.textContent = "บัญชี";
      }
    }
  }
};

// Screen Views Module (10 Screens according to DESIGN.md)
const ScreenViews = {
  /**
   * หน้าจอที่ 1: หน้าหลัก (Home) / หน้าที่สองของการแสดงสินค้า
   * ออกแบบตรงตามภาพจำลอง Wireframe & Mockup จากผู้ใช้งาน
   * (แบนเนอร์โค้งมน, 4 เมนูสี่เหลี่ยมมน, สินค้าแนะนำ พร้อมราคา ฿199 และปุ่มตะกร้ากลมสีดำ)
   */
  renderHome(container) {
    const featuredProducts = AppState.products.filter(p => p.isFeatured && p.status === "published");
    const bestSellerProducts = AppState.products.filter(p => p.status === "published").slice(0, 4);

    container.innerHTML = `
      <section class="screen-view screen-home home-v2-container">

        <!-- ช่องค้นหาแบบเลื่อนเปิด-ปิด เมื่อกดไอคอนแว่นขยายที่ Header -->
        <div id="home-search-bar-toggle" class="home-search-bar-toggle">
          <form id="home-search-form" class="search-input-wrap-v2">
            <span style="color: #E66820; display: flex; align-items: center; margin-right: 0.5rem;">${Icons.search}</span>
            <input type="text" id="home-search-input" placeholder="พิมพ์ชื่อสินค้า เช่น ผ้าย้อมคราม, ชา, กระเป๋ากระจูด..." autocomplete="off">
            <button type="submit" class="btn-search-v2">ค้นหา</button>
          </form>
        </div>

        <!-- 1. แบนเนอร์ภาพโปรโมทโค้งมนขนาดใหญ่ (Large Rounded Promotional Banner) -->
        <div class="home-promo-banner" onclick="window.location.hash='#/search'" title="เปิดดูแค็ตตาล็อกสินค้าชุมชน">
          <svg class="promo-banner-svg" viewBox="0 0 380 165" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
            <rect width="380" height="165" rx="20" fill="url(#bannerBgGrad)"/>
            <defs>
              <linearGradient id="bannerBgGrad" x1="0" y1="0" x2="380" y2="165">
                <stop offset="0%" stop-color="#F8DEC5"/>
                <stop offset="100%" stop-color="#F5D3AC"/>
              </linearGradient>
            </defs>

            <!-- ดวงอาทิตย์สีทองอบอุ่น -->
            <circle cx="240" cy="52" r="24" fill="#D99E60" opacity="0.55"/>

            <!-- ภูเขาธรรมชาติสองยอด (จำลองสไตล์ภาพใน Mockup) -->
            <polygon points="120,135 178,55 240,135" fill="#DEAB72" opacity="0.85"/>
            <polygon points="185,135 245,68 305,135" fill="#CD9455" opacity="0.75"/>
            <path d="M0 145 Q190 120 380 145 L380 165 L0 165 Z" fill="#E8B983" opacity="0.4"/>

            <!-- กล่องข้อความสัญลักษณ์ชุมชนบนแบนเนอร์ -->
            <g transform="translate(20, 38)">
              <rect x="0" y="0" width="130" height="26" rx="13" fill="#FFFFFF" opacity="0.9"/>
              <text x="12" y="17" fill="#8C4212" font-size="11.5" font-weight="700" font-family="'Prompt', sans-serif">🌿 สินค้าชุมชนไทย</text>
              <text x="2" y="46" fill="#4A2411" font-size="17" font-weight="800" font-family="'Prompt', sans-serif">ของดี 77 จังหวัด</text>
              <text x="2" y="68" fill="#7D4925" font-size="11.5" font-weight="600" font-family="'Prompt', sans-serif">คัดสรรหัตถศิลป์สู่มือคุณ</text>
            </g>
          </svg>
        </div>

        <!-- 2. เมนูลัด 4 ปุ่มสี่เหลี่ยมมน (หมวดหมู่ | สินค้าแนะนำ | สินค้าขายดี | โปรโมชั่น) -->
        <div class="quick-nav-row">
          <!-- ปุ่มที่ 1: หมวดหมู่ (กล่องของขวัญ 🎁 ส้ม) -->
          <a href="#/categories" class="quick-nav-item">
            <div class="squircle-icon-box bg-gift">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 12 20 22 4 22 4 12"></polyline>
                <rect width="20" height="5" x="2" y="7" rx="1"></rect>
                <line x1="12" y1="22" x2="12" y2="7"></line>
                <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path>
                <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path>
              </svg>
            </div>
            <span class="quick-nav-label">หมวดหมู่</span>
          </a>

          <!-- ปุ่มที่ 2: สินค้าแนะนำ (ดาว ⭐ ทอง) -->
          <a href="#/search?tag=featured" class="quick-nav-item">
            <div class="squircle-icon-box bg-star">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
            </div>
            <span class="quick-nav-label">สินค้าแนะนำ</span>
          </a>

          <!-- ปุ่มที่ 3: สินค้าขายดี (เปลวไฟ 🔥 ส้ม) -->
          <a href="#/search?sort=views" class="quick-nav-item">
            <div class="squircle-icon-box bg-fire">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2c.5 2 1.5 3.5 3 4.5 2 1.5 3 3.5 3 6 0 4-3.5 7.5-7.5 7.5S3 16.5 3 12.5C3 8 7 5 8 3c0 2 1.5 3 2.5 4 1-2 1-3.5 1.5-5z"></path>
              </svg>
            </div>
            <span class="quick-nav-label">สินค้าขายดี</span>
          </a>

          <!-- ปุ่มที่ 4: โปรโมชั่น (หัวใจ ❤️ อิฐ) -->
          <a href="#/search?tag=promo" class="quick-nav-item">
            <div class="squircle-icon-box bg-heart">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
              </svg>
            </div>
            <span class="quick-nav-label">โปรโมชั่น</span>
          </a>
        </div>

        <!-- 3. แถวหัวข้อ: สินค้าแนะนำ (ซ้าย) | ดูทั้งหมด > (ขวา ส้ม) -->
        <div class="section-header-v2">
          <h2 class="section-v2-title">สินค้าแนะนำ</h2>
          <a href="#/search" class="section-v2-link">
            <span>ดูทั้งหมด</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"></path></svg>
          </a>
        </div>

        <!-- 4. ตารางการ์ดสินค้า 2 คอลัมน์ (ดีไซน์ขอบมน, ราคา ฿199 ส้ม, ปุ่มตะกร้าดำ) -->
        <div class="product-grid-v2">
          ${featuredProducts.map(prod => UIComponents.renderHomeProductCard(prod)).join("")}
        </div>

        <!-- ส่วนเพิ่มเติม: สินค้าขายดียอดนิยม -->
        <div class="section-header-v2" style="margin-top: 1.75rem;">
          <h2 class="section-v2-title">สินค้าขายดีประจำชุมชน</h2>
          <a href="#/search?sort=views" class="section-v2-link">
            <span>ดูทั้งหมด</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"></path></svg>
          </a>
        </div>

        <div class="product-grid-v2">
          ${bestSellerProducts.map(prod => UIComponents.renderHomeProductCard(prod)).join("")}
        </div>

      </section>
    `;

    // ผูกเหตุการณ์ช่องค้นหาในหน้าแรก
    const searchForm = document.getElementById("home-search-form");
    if (searchForm) {
      searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const query = document.getElementById("home-search-input").value.trim();
        Router.navigate(`/search?q=${encodeURIComponent(query)}`);
      });
    }
  },

  /**
   * หน้าจอที่ 2: หน้ารวมหมวดหมู่สินค้า (Categories) / หน้าที่สามของการแสดงประเภทสินค้าต่าง ๆ
   * ออกแบบตรงตามภาพจำลอง Wireframe & Mockup จากผู้ใช้งาน
   * (Header: < หมวดหมู่สินค้า 🔍, ตาราง 2 คอลัมน์ x 3 แถว กล่องมนลึกสีครีมส้มอ่อน ไอคอน 6 หมวดชัดเจน)
   */
  renderCategories(container) {
    container.innerHTML = `
      <section class="screen-view screen-categories screen-categories-v2">
        
        <!-- แถบส่วนหัว: ปุ่มย้อนกลับ < | หมวดหมู่สินค้า | ค้นหา 🔍 -->
        <div class="categories-header-v2">
          <button type="button" class="btn-cat-back" onclick="window.history.back()" aria-label="ย้อนกลับ">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4A2411" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="m15 18-6-6 6-6"/>
            </svg>
          </button>
          
          <h1 class="categories-header-title">หมวดหมู่สินค้า</h1>

          <button type="button" class="btn-cat-search" onclick="window.location.hash='#/search'" aria-label="ค้นหาสินค้า">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4A2411" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.3-4.3"/>
            </svg>
          </button>
        </div>

        <!-- ตารางแสดงหมวดหมู่สินค้า 6 กล่อง (2 คอลัมน์ x 3 แถว ตามภาพ Mockup) -->
        <div class="categories-grid-v2">
          
          <!-- 1. ของกิน (ไอคอนตะกร้าช้อปปิ้งสีส้มอิฐ) -->
          <a href="#/search?cat=food" class="category-card-v2" title="ดูสินค้าหมวดของกิน">
            <div class="category-icon-box">
              <svg viewBox="0 0 80 80" width="68" height="68" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M26 38 L34 16 C36 12 44 12 46 16 L54 38" stroke="#DE6820" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
                <rect x="12" y="36" width="56" height="8" rx="4" fill="#DE6820"/>
                <path d="M16 42 L23 68 C24 71 27 73 30 73 H50 C53 73 56 71 57 68 L64 42 Z" fill="#DE6820"/>
                <rect x="29" y="49" width="5" height="15" rx="2.5" fill="#F8DEC5"/>
                <rect x="38" y="49" width="5" height="15" rx="2.5" fill="#F8DEC5"/>
                <rect x="47" y="49" width="5" height="15" rx="2.5" fill="#F8DEC5"/>
              </svg>
            </div>
            <span class="category-title-v2">ของกิน</span>
          </a>

          <!-- 2. ของใช้ในบ้าน (ไอคอนถุงช้อปปิ้งสีส้มอิฐ) -->
          <a href="#/search?cat=home" class="category-card-v2" title="ดูสินค้าหมวดของใช้ในบ้าน">
            <div class="category-icon-box">
              <svg viewBox="0 0 80 80" width="68" height="68" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 32 V20 C30 14 34 11 40 11 C46 11 50 14 50 20 V32" stroke="#DE6820" stroke-width="4.5" stroke-linecap="round"/>
                <path d="M20 30 L26 73 C26.5 75 28.5 76 30.5 76 H49.5 C51.5 76 53.5 75 54 73 L60 30 Z" fill="#DE6820"/>
                <path d="M48 30 L45 76 H49.5 C51.5 76 53.5 75 54 73 L60 30 Z" fill="#C85814" opacity="0.4"/>
              </svg>
            </div>
            <span class="category-title-v2">ของใช้ในบ้าน</span>
          </a>

          <!-- 3. เกษตรกร (ไอคอนต้นกล้าอ่อนสีเขียวบนผืนดิน) -->
          <a href="#/search?cat=agriculture" class="category-card-v2" title="ดูสินค้าหมวดเกษตรกร">
            <div class="category-icon-box">
              <svg viewBox="0 0 80 80" width="68" height="68" fill="none" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="40" cy="65" rx="26" ry="9" fill="#8C552D"/>
                <ellipse cx="40" cy="63" rx="22" ry="7" fill="#A46638"/>
                <path d="M40 62 V38" stroke="#8C552D" stroke-width="4" stroke-linecap="round"/>
                <path d="M40 44 C26 44 20 32 20 28 C30 26 38 34 40 44 Z" fill="#88C834"/>
                <path d="M40 44 C28 42 24 33 22 29" stroke="#68A420" stroke-width="1.8" stroke-linecap="round"/>
                <path d="M40 40 C48 30 60 28 64 30 C62 38 52 44 40 40 Z" fill="#78B82A"/>
                <path d="M40 40 C49 34 56 32 60 31" stroke="#5E961E" stroke-width="1.8" stroke-linecap="round"/>
              </svg>
            </div>
            <span class="category-title-v2">เกษตรกร</span>
          </a>

          <!-- 4. ผ้าและเครื่องแต่งกาย (ไอคอนผ้าทอพับเบาะรองนั่งสีธรรมชาติ) -->
          <a href="#/search?cat=textiles" class="category-card-v2" title="ดูสินค้าหมวดผ้าและเครื่องแต่งกาย">
            <div class="category-icon-box">
              <svg viewBox="0 0 80 80" width="68" height="68" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g transform="translate(14, 18)">
                  <path d="M26 46 L4 34 L26 22 L48 34 Z" fill="#C29E74"/>
                  <path d="M4 34 L4 40 L26 52 L26 46 Z" fill="#A88258"/>
                  <path d="M26 46 L26 52 L48 40 L48 34 Z" fill="#8E6A44"/>
                  <path d="M26 38 L6 27 C5 26.5 5 25.5 6 25 L24 15 C25.5 14 26.5 14 28 15 L46 25 C47 25.5 47 26.5 46 27 Z" fill="#E8D5BF"/>
                  <path d="M6 27 L6 33 C6 34.5 7 35.5 8 36 L26 44 L26 38 Z" fill="#D2BC9F"/>
                  <path d="M26 38 L26 44 L44 36 C45 35.5 46 34.5 46 33 L46 27 Z" fill="#BCA282"/>
                </g>
              </svg>
            </div>
            <span class="category-title-v2">ผ้าและเครื่องแต่งกาย</span>
          </a>

          <!-- 5. ผลิตภัณฑ์ชุมชน (ไอคอนขวดโหลแก้วฝาผ้าลายสก็อต) -->
          <a href="#/search?cat=community" class="category-card-v2" title="ดูสินค้าหมวดผลิตภัณฑ์ชุมชน">
            <div class="category-icon-box">
              <svg viewBox="0 0 80 80" width="68" height="68" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="checkPatCat" width="6" height="6" patternUnits="userSpaceOnUse">
                    <rect width="3" height="3" fill="#D63A2F"/>
                    <rect x="3" width="3" height="3" fill="#FFFFFF"/>
                    <rect y="3" width="3" height="3" fill="#FFFFFF"/>
                    <rect x="3" y="3" width="3" height="3" fill="#D63A2F"/>
                  </pattern>
                </defs>
                <rect x="22" y="34" width="36" height="34" rx="8" fill="#F8DEB8" stroke="#E2AA60" stroke-width="2.5"/>
                <rect x="25" y="42" width="30" height="23" rx="5" fill="#EAA728"/>
                <ellipse cx="40" cy="42" rx="15" ry="3" fill="#F5BC45"/>
                <rect x="30" y="47" width="20" height="13" rx="2" fill="#FFFFFF" opacity="0.8"/>
                <line x1="33" y1="52" x2="47" y2="52" stroke="#DE6820" stroke-width="1.5"/>
                <line x1="35" y1="56" x2="45" y2="56" stroke="#DE6820" stroke-width="1.2"/>
                <path d="M22 26 C22 22 26 18 40 18 C54 18 58 22 58 26 L62 33 C62 34 60 36 58 35 L54 36 L50 35 L46 36 L40 35 L34 36 L30 35 L26 36 L22 35 C20 36 18 34 18 33 Z" fill="url(#checkPatCat)"/>
                <rect x="22" y="30" width="36" height="3" rx="1.5" fill="#C0281D"/>
                <path d="M40 31 L36 37 M40 31 L44 37" stroke="#C0281D" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <span class="category-title-v2">ผลิตภัณฑ์ชุมชน</span>
          </a>

          <!-- 6. อื่นๆ (ไอคอนกล่องของขวัญผูกโบว์สีส้มอิฐ) -->
          <a href="#/search?cat=others" class="category-card-v2" title="ดูสินค้าหมวดอื่นๆ">
            <div class="category-icon-box">
              <svg viewBox="0 0 80 80" width="68" height="68" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="18" y="34" width="44" height="38" rx="5" fill="#DE6820"/>
                <rect x="14" y="27" width="52" height="10" rx="3" fill="#C85814"/>
                <rect x="36" y="34" width="8" height="38" fill="#F8DEC5"/>
                <rect x="36" y="27" width="8" height="10" fill="#F8DEC5"/>
                <path d="M40 27 C34 23 26 16 32 12 C38 8 40 22 40 27 Z" fill="#F8DEC5"/>
                <path d="M40 27 C46 23 54 16 48 12 C42 8 40 22 40 27 Z" fill="#F8DEC5"/>
                <circle cx="40" cy="27" r="3" fill="#DE6820"/>
              </svg>
            </div>
            <span class="category-title-v2">อื่นๆ</span>
          </a>

        </div>

      </section>
    `;
  },

  /**
   * หน้าจอที่ 3: หน้ารายการสินค้าทั้งหมด (Search & Filter / All Products List)
   * ออกแบบตรงตามภาพจำลอง Wireframe & Mockup จากผู้ใช้งาน
   * (Header: < สินค้าทั้งหมด ▦ ☰, การ์ดแนวนอนแยกฝั่งซ้ายภาพ-ขวาข้อมูล, ราคา ฿199 ส้ม, ปุ่มตะกร้าส้ม)
   */
  renderSearch(container, params) {
    const query = params.get("q") || "";
    const category = params.get("cat") || "all";
    const sort = params.get("sort") || "default";
    const tag = params.get("tag") || "";
    const viewMode = AppState.productViewMode || "list";

    // Filtering
    let filtered = AppState.products.filter(p => p.status === "published");

    if (tag === "featured") {
      filtered = filtered.filter(p => p.isFeatured);
    } else if (tag === "promo") {
      filtered = filtered.filter(p => p.price <= 250 || p.isFeatured);
    }

    if (query) {
      const q = query.toLowerCase();
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.communityName.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q)
      );
    }

    if (category && category !== "all") {
      filtered = filtered.filter(p => p.categoryId === category);
    }

    // Sorting
    if (sort === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sort === "views") {
      filtered.sort((a, b) => b.views - a.views);
    }

    // Current category object
    const selectedCatObj = AppState.categories.find(c => c.id === category);
    const headerTitleText = (category && category !== "all" && selectedCatObj) 
      ? `สินค้า: ${selectedCatObj.name}` 
      : "สินค้าทั้งหมด";

    container.innerHTML = `
      <section class="screen-view screen-search screen-catalog-v2">
        
        <!-- แถบส่วนหัว: ปุ่มย้อนกลับ < | สินค้าทั้งหมด | ตัวสลับมุมมอง ▦ ☰ -->
        <div class="catalog-header-v2">
          <button type="button" class="btn-catalog-back" onclick="window.history.back()" aria-label="ย้อนกลับ">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4A2411" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="m15 18-6-6 6-6"/>
            </svg>
          </button>
          
          <h1 class="catalog-header-title">${headerTitleText}</h1>

          <div class="catalog-view-toggles">
            <!-- ปุ่มสลับมุมมองแบบตาราง 2 คอลัมน์ (▦) -->
            <button type="button" class="btn-view-toggle ${viewMode === 'grid' ? 'active' : ''}" onclick="AppEvents.setProductViewMode('grid')" aria-label="แสดงแบบตาราง" title="มุมมองตาราง">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <rect width="8" height="8" x="3" y="3" rx="1.5"/>
                <rect width="8" height="8" x="13" y="3" rx="1.5"/>
                <rect width="8" height="8" x="3" y="13" rx="1.5"/>
                <rect width="8" height="8" x="13" y="13" rx="1.5"/>
              </svg>
            </button>

            <!-- ปุ่มสลับมุมมองแบบรายการแนวนอน (☰) -->
            <button type="button" class="btn-view-toggle ${viewMode === 'list' ? 'active' : ''}" onclick="AppEvents.setProductViewMode('list')" aria-label="แสดงแบบรายการ" title="มุมมองรายการ">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>

        <!-- แถบเลื่อนชิปหมวดหมู่สินค้า 6 หมวดหลัก (Category Chips Filter Bar) -->
        <div class="catalog-chips-bar">
          <a href="#/search?cat=all" class="catalog-filter-chip ${category === 'all' ? 'active' : ''}">
            ทั้งหมด (${AppState.products.filter(p => p.status === 'published').length})
          </a>
          ${AppState.categories.map(c => `
            <a href="#/search?cat=${c.id}" class="catalog-filter-chip ${category === c.id ? 'active' : ''}">
              ${c.name}
            </a>
          `).join("")}
        </div>

        <!-- เนื้อหารายการสินค้า -->
        <div class="catalog-list-content">
          ${filtered.length === 0 ? `
            <div class="empty-state">
              <div class="empty-icon">🔍</div>
              <h3>ไม่พบสินค้าในหมวดหมู่นี้</h3>
              <p>ลองเลือกหมวดหมู่อื่น หรือพิมพ์คำค้นหาใหม่</p>
              <a href="#/search?cat=all" class="btn btn-outline-primary btn-sm">ดูสินค้าทั้งหมด</a>
            </div>
          ` : (viewMode === 'list' ? `
            <!-- มุมมองแบบรายการแนวนอน (ตรงตามภาพ Mockup) -->
            <div class="product-list-v2">
              ${filtered.map(prod => UIComponents.renderProductRowV2(prod)).join("")}
            </div>
          ` : `
            <!-- มุมมองแบบตาราง 2 คอลัมน์ -->
            <div class="product-grid-v2">
              ${filtered.map(prod => UIComponents.renderHomeProductCard(prod)).join("")}
            </div>
          `)}
        </div>

      </section>
    `;
  },

  /**
   * หน้าจอที่ 5: หน้ารายละเอียดสินค้า (Product Detail Screen V2)
   * ออกแบบตรงตามภาพจำลอง Wireframe & Mockup จากผู้ใช้งาน (media_1795067790977_34e2da3c.png)
   * (Top nav: < 📤, กล่องภาพมนลึก + ปุ่มหัวใจลอย 🤎, ชื่อสินค้า,
   *  ⭐ 4.8 (รีวิว 120 รายการ), ฿ 199 ฿250 ลด 20%, 
   *  รายละเอียดสินค้าโดยย่อ + ปุ่ม Stepper [- 1 +],
   *  ปุ่มเต็มความกว้าง: [🛒 หยิบใส่ตะกร้า] และ [ซื้อเลย],
   *  พร้อมข้อมูลกลุ่มผู้ผลิตชุมชนและเงื่อนไข No-Backend Prototype ด้านล่าง)
   */
  renderProductDetail(container, productId) {
    AppState.detailQuantity = 1;
    let product = AppState.products.find(p => p.id === productId);

    // If ID is sample or not found, fallback gracefully
    if (!product && (productId === "sample" || productId === "prod-sample")) {
      product = AppState.products.find(p => p.id === "prod-sample") || AppState.products[0];
    } else if (!product && AppState.products.length > 0) {
      product = AppState.products[0];
    }

    if (!product) {
      container.innerHTML = `
        <div class="screen-view">
          <div class="empty-state">
            <h3>ไม่พบข้อมูลสินค้านี้</h3>
            <p>สินค้าอาจถูกลบหรือยังไม่เปิดเผยแพร่</p>
            <a href="#/home" class="btn btn-primary">กลับหน้าหลัก</a>
          </div>
        </div>
      `;
      return;
    }

    // Increment view count in memory
    product.views = (product.views || 0) + 1;

    // Derived fields to match the exact mockup
    const rating = product.rating || "4.8";
    const reviewsCount = product.reviewsCount || 120;
    const originalPrice = product.originalPrice || Math.round(product.price * 1.25);
    const discountPercent = product.discountPercent || (product.originalPrice ? Math.round((product.originalPrice - product.price) / product.originalPrice * 100) : 20);
    const isFavorite = AppState.favorites ? AppState.favorites.has(product.id) : false;

    container.innerHTML = `
      <section class="screen-view screen-detail-v2">
        
        <!-- 1. ส่วนหัวนำทางด้านบน (< 📤) -->
        <div class="detail-v2-nav">
          <button type="button" class="btn-detail-v2-nav" onclick="window.history.back()" aria-label="ย้อนกลับ" title="ย้อนกลับ">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3D2214" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
          
          <button type="button" class="btn-detail-v2-nav" onclick="AppEvents.shareProduct('${product.id}')" aria-label="แชร์สินค้านี้" title="แชร์สินค้านี้">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3D2214" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
              <polyline points="16 6 12 2 8 6"></polyline>
              <line x1="12" y1="2" x2="12" y2="15"></line>
            </svg>
          </button>
        </div>

        <!-- 2. กรอบภาพสินค้าขนาดใหญ่ ทรงสี่เหลี่ยมมนลึก พร้อมปุ่มหัวใจลอย -->
        <div class="detail-v2-hero">
          <div class="detail-v2-image-wrap" style="background-image: url('${product.image}');">
            <svg class="detail-v2-placeholder-svg" viewBox="0 0 160 120" fill="none">
              <polygon points="35,95 75,45 115,95" fill="#4A2411"/>
              <circle cx="112" cy="40" r="14" fill="#4A2411"/>
            </svg>
            <!-- Floating Heart Wishlist Button -->
            <button type="button" class="detail-v2-fav-btn ${isFavorite ? 'active' : ''}" onclick="AppEvents.toggleFavorite('${product.id}', this)" aria-label="บันทึกรายการโปรด" title="บันทึกรายการโปรด">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="${isFavorite ? '#DE6820' : '#4A2411'}" stroke="${isFavorite ? '#DE6820' : '#4A2411'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>
          </div>
        </div>

        <!-- 3. ชื่อสินค้า -->
        <h1 class="detail-v2-title">${product.title}</h1>

        <!-- 4. แถวคะแนนรีวิว (⭐ 4.8 (รีวิว 120 รายการ)) -->
        <div class="detail-v2-rating-row">
          <span class="detail-v2-star">⭐</span>
          <span class="detail-v2-rating-score">${rating}</span>
          <span class="detail-v2-reviews-count">(รีวิว ${reviewsCount} รายการ)</span>
        </div>

        <!-- 5. แถวราคาและส่วนลด (฿ 199 ฿250 ลด 20%) -->
        <div class="detail-v2-price-row">
          <span class="detail-v2-price">฿ ${product.price.toLocaleString()}</span>
          <span class="detail-v2-original-price">฿${originalPrice.toLocaleString()}</span>
          <span class="detail-v2-discount-badge">ลด ${discountPercent}%</span>
        </div>

        <!-- 6. แถวรายละเอียดโดยย่อ และปุ่มปรับจำนวน [- 1 +] -->
        <div class="detail-v2-desc-stepper-row">
          <div class="detail-v2-short-desc">
            ${product.shortDescription || "รายละเอียดสินค้าโดยย่อ<br>คุณภาพดี คุ้มค่า"}
          </div>
          <div class="detail-v2-stepper">
            <button type="button" class="stepper-btn" onclick="AppEvents.stepProductQty(-1)" aria-label="ลดจำนวน">−</button>
            <span class="stepper-count" id="product-qty-count">1</span>
            <button type="button" class="stepper-btn" onclick="AppEvents.stepProductQty(1)" aria-label="เพิ่มจำนวน">+</button>
          </div>
        </div>

        <!-- 7. ปุ่มดำเนินการหลัก (🛒 หยิบใส่ตะกร้า & ซื้อเลย) -->
        <div class="detail-v2-actions">
          <button type="button" class="btn-detail-v2-primary" onclick="AppEvents.handleAddToCart('${product.id}')">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            <span>หยิบใส่ตะกร้า</span>
          </button>

          <button type="button" class="btn-detail-v2-secondary" onclick="AppEvents.handleBuyNow('${product.id}')">
            ซื้อเลย
          </button>
        </div>

        <!-- 8. ข้อมูลกลุ่มผู้ผลิตชุมชนและรายละเอียดเพิ่มเติม (ตามข้อกำหนดแค็ตตาล็อกสินค้าชุมชน) -->
        <div class="detail-v2-extended">
          <!-- Prototype Notice Disclaimer Banner -->
          <div class="notice-disclaimer">
            <span class="disclaimer-icon">ℹ️</span>
            <div class="disclaimer-text">
              <strong>ระบบแค็ตตาล็อกประชาสัมพันธ์:</strong> ระบบนี้ไม่มีการชำระเงินออนไลน์ หากสนใจสั่งซื้อสินค้า สามารถติดต่อกลุ่มผู้ผลิตชุมชนได้โดยตรงผ่านช่องทางด้านล่าง
            </div>
          </div>

          <!-- Producer & Community Information -->
          <div class="detail-v2-producer-box">
            <div class="producer-box-header">
              <div class="producer-avatar-circle">🏡</div>
              <div>
                <h3 class="producer-name">${product.producerName}</h3>
                <p class="community-name">${product.communityName}</p>
              </div>
            </div>
            
            <div class="contact-actions-grid">
              <a href="tel:${product.phone.replace(/[^0-9]/g, '')}" class="btn btn-contact btn-phone">
                ${Icons.phone} โทร: ${product.phone}
              </a>
              ${product.lineId ? `
                <a href="https://line.me" target="_blank" rel="noopener" class="btn btn-contact btn-line">
                  💬 LINE: ${product.lineId}
                </a>
              ` : ""}
              ${product.facebook ? `
                <a href="https://facebook.com" target="_blank" rel="noopener" class="btn btn-contact btn-facebook">
                  🌐 FB: ${product.facebook}
                </a>
              ` : ""}
            </div>
          </div>

          <!-- Product Full Story & Highlights -->
          <div class="detail-v2-story-box">
            <h3 class="story-box-title">เรื่องราวและรายละเอียดเพิ่มเติม</h3>
            <p class="story-box-text">${product.description}</p>
            ${product.highlights && product.highlights.length > 0 ? `
              <ul class="highlights-list" style="margin-top: 0.85rem;">
                ${product.highlights.map(item => `<li><span class="check-icon">✓</span> ${item}</li>`).join("")}
              </ul>
            ` : ""}
            ${product.materials ? `
              <p style="margin-top: 0.75rem; font-size: 0.85rem; color: #7A6658;">
                <strong>วัสดุ / ส่วนประกอบ:</strong> ${product.materials}
              </p>
            ` : ""}
          </div>
        </div>

      </section>
    `;
  },

  /**
   * หน้าจอที่ 6: หน้าตะกร้าสินค้า (Cart Screen V2)
   * ออกแบบตรงตามภาพจำลอง Wireframe & Mockup จากผู้ใช้งาน (media_1795489438066_d197363e.png)
   * (Top: < ตะกร้าสินค้า 🗑️,
   *  การ์ดขาวมน + Checkbox วงกลมส้ม ✓ + รูปภาพสินค้า + ชื่อสินค้า + ราคา ฿ 199 + Stepper [- 1 +],
   *  แถวสรุป: รวมทั้งหมด ฿ 199,
   *  ปุ่มแคปซูลส้ม: [ สั่งซื้อสินค้า ]
   *  พร้อมปฏิบัติตามข้อกำหนดสำคัญ: ไม่มี Backend / ไม่มีตัดเงินออนไลน์ เชื่อมต่อผู้ผลิตชุมชนโดยตรง)
   */
  renderCart(container) {
    if (!AppState.cart || !Array.isArray(AppState.cart)) {
      AppState.cart = [
        { productId: "prod-sample", quantity: 1, selected: true }
      ];
    }

    const cartItems = AppState.cart.map(item => {
      let product = AppState.products.find(p => p.id === item.productId);
      if (!product) {
        product = {
          id: item.productId,
          title: "ชื่อสินค้า",
          price: 199,
          image: "https://images.unsplash.com/photo-1590736969955-71cc94801759?w=800&auto=format&fit=crop&q=80",
          producerName: "กลุ่มวิสาหกิจชุมชนหัตถกรรมพื้นบ้าน",
          communityName: "ศูนย์เรียนรู้และภูมิปัญญาท้องถิ่น",
          phone: "081-234-5678",
          lineId: "@community_shop",
          facebook: "สินค้าชุมชนของดีท้องถิ่น"
        };
      }
      return { ...item, product };
    });

    const selectedItems = cartItems.filter(item => item.selected);
    const totalSelectedPrice = selectedItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

    if (cartItems.length === 0) {
      container.innerHTML = `
        <section class="screen-view screen-cart-v2">
          <!-- 1. ส่วนหัวนำทางด้านบน (< ตะกร้าสินค้า) -->
          <div class="cart-v2-nav">
            <button type="button" class="btn-cart-nav" onclick="window.history.back()" aria-label="ย้อนกลับ" title="ย้อนกลับ">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3D2214" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            <h1 class="cart-v2-nav-title">ตะกร้าสินค้า</h1>
            <div style="width: 42px;"></div>
          </div>

          <!-- สถานะไม่มีสินค้าในตะกร้า -->
          <div class="cart-v2-empty">
            <div class="cart-v2-empty-icon">🧺</div>
            <h2 class="cart-v2-empty-title">ยังไม่มีสินค้าในตะกร้า</h2>
            <p class="cart-v2-empty-desc">เลือกชมสินค้าชุมชนคุณภาพดีจากช่างฝีมือท้องถิ่น แล้วเพิ่มลงในตะกร้าได้เลยครับ</p>
            <a href="#/search" class="btn btn-primary" style="background: linear-gradient(180deg, #E66820 0%, #DE6820 100%); border-radius: 999px; padding: 0.65rem 1.75rem; text-decoration: none; display: inline-block;">
              เลือกดูสินค้าชุมชน
            </a>
          </div>
        </section>
      `;
      return;
    }

    container.innerHTML = `
      <section class="screen-view screen-cart-v2">
        
        <!-- 1. ส่วนหัวนำทางด้านบน: < ตะกร้าสินค้า 🗑️ -->
        <div class="cart-v2-nav">
          <button type="button" class="btn-cart-nav" onclick="window.history.back()" aria-label="ย้อนกลับ" title="ย้อนกลับ">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3D2214" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
          
          <h1 class="cart-v2-nav-title">ตะกร้าสินค้า</h1>

          <button type="button" class="btn-cart-nav" onclick="AppEvents.confirmClearCart()" aria-label="ล้างตะกร้าสินค้า" title="ล้างตะกร้าสินค้า">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3D2214" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              <line x1="10" y1="11" x2="10" y2="17"></line>
              <line x1="14" y1="11" x2="14" y2="17"></line>
            </svg>
          </button>
        </div>

        <!-- 2. รายการการ์ดสินค้าในตะกร้า -->
        <div class="cart-v2-list">
          ${cartItems.map(item => `
            <div class="cart-item-card-v2" data-product-id="${item.productId}">
              <!-- Selection Checkbox วงกลมส้ม -->
              <button type="button" class="cart-v2-checkbox ${item.selected ? 'checked' : ''}" onclick="AppEvents.toggleCartItemSelection('${item.productId}')" aria-label="เลือกสินค้านี้" title="เลือกสินค้านี้">
                ${item.selected ? `
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                ` : ''}
              </button>

              <!-- Image Thumbnail กล่องภาพมนลึก -->
              <div class="cart-v2-thumb" style="background-image: url('${item.product.image}');" onclick="window.location.hash='#/product/${item.product.id}'" title="ดูรายละเอียดสินค้า">
                <svg class="cart-v2-placeholder-svg" viewBox="0 0 160 120" fill="none">
                  <polygon points="35,95 75,45 115,95" fill="#4A2411"/>
                  <circle cx="112" cy="40" r="14" fill="#4A2411"/>
                </svg>
              </div>

              <!-- ข้อมูลชื่อสินค้า ราคา และ Stepper -->
              <div class="cart-v2-info-col">
                <div class="cart-v2-info-top" onclick="window.location.hash='#/product/${item.product.id}'">
                  <h3 class="cart-v2-item-title">${item.product.title}</h3>
                  <div class="cart-v2-item-price">฿ ${item.product.price.toLocaleString()}</div>
                </div>

                <!-- Stepper [- 1 +] ทรงแคปซูลชิดขวาล่าง -->
                <div class="cart-v2-stepper">
                  <button type="button" class="stepper-btn" onclick="AppEvents.stepCartItemQty('${item.productId}', -1)" aria-label="ลดจำนวน">−</button>
                  <span class="stepper-count">${item.quantity}</span>
                  <button type="button" class="stepper-btn" onclick="AppEvents.stepCartItemQty('${item.productId}', 1)" aria-label="เพิ่มจำนวน">+</button>
                </div>
              </div>
            </div>
          `).join("")}
        </div>

        <!-- 3. ส่วนสรุปราคารวม และปุ่มสั่งซื้อสินค้า -->
        <div class="cart-v2-total-section">
          <div class="cart-v2-total-row">
            <span class="cart-v2-total-label">รวมทั้งหมด</span>
            <span class="cart-v2-total-value">฿ ${totalSelectedPrice.toLocaleString()}</span>
          </div>

          <button type="button" class="btn-cart-checkout-v2" onclick="AppEvents.handleCartCheckout()">
            สั่งซื้อสินค้า
          </button>
        </div>

      </section>
    `;
  },

  /**
   * หน้าจอที่ 5: หน้าสมัครสมาชิกผู้ผลิต (Producer Registration)
   */
  renderRegister(container) {
    container.innerHTML = `
      <section class="screen-view screen-form">
        <div class="view-header">
          <button class="btn-icon btn-back" onclick="window.history.back()">${Icons.arrowLeft}</button>
          <h1 class="view-title">สมัครสมาชิกผู้ผลิต</h1>
        </div>

        <div class="form-container">
          <div class="form-intro">
            <h2>เปิดร้านค้าชุมชนของคุณ</h2>
            <p>ร่วมเผยแพร่สินค้าและภูมิปัญญาท้องถิ่นสู่สายตาผู้คนทั่วประเทศ</p>
          </div>

          <form id="register-form" action="php/form-handler.php" method="POST" novalidate>
            <input type="hidden" name="form_type" value="register">
            <div class="form-group">
              <label for="reg-fullname" class="form-label">ชื่อ-นามสกุล <span class="required">*</span></label>
              <input type="text" id="reg-fullname" name="fullname" class="form-input" placeholder="เช่น คุณสมศรี ไชยเสนา">
            </div>

            <div class="form-group">
              <label for="reg-shopname" class="form-label">ชื่อร้าน / กลุ่มวิสาหกิจชุมชน <span class="required">*</span></label>
              <input type="text" id="reg-shopname" name="shopName" class="form-input" placeholder="เช่น วิสาหกิจชุมชนหัตถกรรมกระจูดทะเลน้อย">
            </div>

            <div class="form-group">
              <label for="reg-phone" class="form-label">เบอร์โทรศัพท์สำหรับติดต่อลูกค้า <span class="required">*</span></label>
              <input type="tel" id="reg-phone" name="phone" class="form-input" placeholder="เช่น 0812345678">
            </div>

            <div class="form-group">
              <label for="reg-email" class="form-label">อีเมล <span class="required">*</span></label>
              <input type="email" id="reg-email" name="email" class="form-input" placeholder="name@example.com">
            </div>

            <div class="form-group">
              <label for="reg-password" class="form-label">รหัสผ่าน (อย่างน้อย 6 ตัวอักษร) <span class="required">*</span></label>
              <input type="password" id="reg-password" name="password" class="form-input" placeholder="••••••••">
            </div>

            <div class="form-group">
              <label for="reg-confirm-password" class="form-label">ยืนยันรหัสผ่าน <span class="required">*</span></label>
              <input type="password" id="reg-confirm-password" name="confirmPassword" class="form-input" placeholder="••••••••">
            </div>

            <div class="form-group checkbox-group">
              <label class="checkbox-label">
                <input type="checkbox" id="reg-agree-terms" name="agreeTerms">
                <span>ข้าพเจ้ายอมรับข้อกำหนดและเงื่อนไขการเผยแพร่ข้อมูลสินค้าชุมชน</span>
              </label>
            </div>

            <button type="submit" class="btn btn-primary btn-block btn-lg">สมัครสมาชิกผู้ผลิต</button>

            <div class="form-footer-links">
              มีบัญชีผู้ผลิตอยู่แล้ว? <a href="#/login">เข้าสู่ระบบที่นี่</a>
            </div>
          </form>
        </div>
      </section>
    `;

    // Form Submit Event with Validation
    const form = document.getElementById("register-form");
    if (form) {
      // Realtime clear errors on input
      form.querySelectorAll("input").forEach(input => {
        input.addEventListener("input", () => Validator.clearFieldError(input));
      });

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        Validator.clearAllErrors(form);

        const formData = {
          fullname: document.getElementById("reg-fullname").value,
          shopName: document.getElementById("reg-shopname").value,
          phone: document.getElementById("reg-phone").value,
          email: document.getElementById("reg-email").value,
          password: document.getElementById("reg-password").value,
          confirmPassword: document.getElementById("reg-confirm-password").value,
          agreeTerms: document.getElementById("reg-agree-terms").checked
        };

        const result = Validator.validateRegister(formData);

        if (!result.isValid) {
          // Highlight errors
          if (result.errors.fullname) Validator.showFieldError(document.getElementById("reg-fullname"), result.errors.fullname);
          if (result.errors.shopName) Validator.showFieldError(document.getElementById("reg-shopname"), result.errors.shopName);
          if (result.errors.phone) Validator.showFieldError(document.getElementById("reg-phone"), result.errors.phone);
          if (result.errors.email) Validator.showFieldError(document.getElementById("reg-email"), result.errors.email);
          if (result.errors.password) Validator.showFieldError(document.getElementById("reg-password"), result.errors.password);
          if (result.errors.confirmPassword) Validator.showFieldError(document.getElementById("reg-confirm-password"), result.errors.confirmPassword);
          if (result.errors.agreeTerms) Validator.showFieldError(document.getElementById("reg-agree-terms"), result.errors.agreeTerms);
          return;
        }

        // ส่งข้อมูลไปยัง Vanilla PHP Form Handler เพื่อตรวจสอบฝั่ง Server และแสดงผลข้อมูล
        Validator.submitToPhpHandler(form);
      });
    }
  },

  /**
   * หน้าจอที่ 1: หน้าเริ่มต้น / หน้าแรกของระบบ (Welcome & Start Screen)
   * ออกแบบตรงตามภาพอ้างอิงจากผู้ใช้งาน (Logo หลังคาใบไม้, ภาพชุมชนไทย, ปุ่มเข้าสู่ระบบ และสมัครสมาชิก)
   */
  renderWelcome(container) {
    container.innerHTML = `
      <section class="screen-view screen-welcome">
        
        <!-- ส่วนหัว: โลโก้อัตลักษณ์สินค้าชุมชน -->
        <div class="welcome-logo-wrap">
          <svg class="welcome-logo-svg" viewBox="0 0 180 130" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- หลังคาจั่วไม้สีน้ำตาลเข้ม -->
            <path d="M20 78 L90 20 L160 78" stroke="#4A2411" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
            
            <!-- หน้าต่างโค้งสีส้มแบ่ง 4 ช่อง -->
            <path d="M72 44 C72 38 76 34 83 34 L83 49 L72 49 Z" fill="#E66820"/>
            <path d="M89 34 C96 34 100 38 100 44 L100 49 L89 49 Z" fill="#E66820"/>
            <rect x="72" y="55" width="11" height="13" rx="1.5" fill="#E66820"/>
            <rect x="89" y="55" width="11" height="13" rx="1.5" fill="#E66820"/>

            <!-- ยอดใบไม้สีเขียวธรรมชาติบนหลังคาด้านขวา -->
            <g transform="translate(118, 14)">
              <path d="M10 38 C7 20 20 5 36 0 C37 18 28 34 10 38 Z" fill="#78B82A"/>
              <path d="M12 34 Q 22 18 32 6" stroke="#5E961E" stroke-width="2" stroke-linecap="round" fill="none"/>
              <path d="M18 30 C28 28 38 18 42 10 C38 20 30 30 14 38 Z" fill="#88C834"/>
            </g>
          </svg>
          
          <h1 class="welcome-brand-title">สินค้าชุมชน</h1>
          <p class="welcome-brand-tagline">ของดีท้องถิ่น...สู่มือคุณ</p>
        </div>

        <!-- ภาพกราฟิกเวกเตอร์ชุมชนไทย (เจดีย์, บ้านเรือนชุมชน, ต้นมะพร้าว) -->
        <div class="welcome-illustration-wrap">
          <svg class="welcome-village-svg" viewBox="0 0 360 260" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="hillGrad1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#F4D3A7"/>
                <stop offset="100%" stop-color="#EABF8A"/>
              </linearGradient>
              <linearGradient id="hillGrad2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#EFC690"/>
                <stop offset="100%" stop-color="#E2B276"/>
              </linearGradient>
            </defs>

            <!-- ดวงอาทิตย์และแนวเนินเขาอบอุ่น -->
            <circle cx="180" cy="120" r="68" fill="#FFE7BE" opacity="0.4"/>
            <path d="M0 190 Q90 145 200 175 T360 165 L360 260 L0 260 Z" fill="url(#hillGrad1)" opacity="0.65"/>
            <path d="M0 205 Q120 165 240 195 T360 185 L360 260 L0 260 Z" fill="url(#hillGrad2)" opacity="0.85"/>

            <!-- ฝั่งซ้าย: เจดีย์ไทยโบราณสีทองอร่าม -->
            <g transform="translate(48, 108)">
              <rect x="25" y="65" width="46" height="12" rx="2" fill="#E2AC64"/>
              <rect x="30" y="55" width="36" height="10" rx="2" fill="#D99E52"/>
              <rect x="34" y="45" width="28" height="10" rx="2" fill="#CF9244"/>
              <path d="M38 45 C38 32 44 24 48 18 C52 24 58 32 58 45 Z" fill="#E2AC64"/>
              <rect x="44" y="14" width="8" height="4" rx="1" fill="#CF9244"/>
              <rect x="45" y="10" width="6" height="4" rx="1" fill="#D99E52"/>
              <rect x="46" y="6" width="4" height="4" rx="1" fill="#CF9244"/>
              <polygon points="48,0 46,6 50,6" fill="#BF8134"/>
            </g>

            <!-- ต้นมะพร้าวฉากหลังเจดีย์ -->
            <g transform="translate(32, 120)">
              <path d="M12 70 Q6 40 16 15" stroke="#C29153" stroke-width="2.5" stroke-linecap="round" fill="none"/>
              <path d="M16 15 Q4 8 0 16" stroke="#B8A048" stroke-width="2" stroke-linecap="round" fill="none"/>
              <path d="M16 15 Q14 2 10 0" stroke="#B8A048" stroke-width="2" stroke-linecap="round" fill="none"/>
              <path d="M16 15 Q26 6 30 14" stroke="#B8A048" stroke-width="2" stroke-linecap="round" fill="none"/>
              <path d="M16 15 Q24 20 28 28" stroke="#B8A048" stroke-width="2" stroke-linecap="round" fill="none"/>
            </g>

            <!-- ตรงกลาง: บ้านกระท่อมชุมชนหลังคาสีส้มอิฐ -->
            <g transform="translate(132, 142)">
              <rect x="10" y="32" width="48" height="32" rx="2" fill="#F4BE7E"/>
              <polygon points="34,8 2,34 66,34" fill="#DE6820"/>
              <polygon points="34,8 34,34 66,34" fill="#C85816"/>
              <rect x="26" y="44" width="16" height="20" rx="3" fill="#FFFFFF"/>
              <rect x="29" y="47" width="10" height="8" rx="1" fill="#DE6820" opacity="0.3"/>
            </g>

            <!-- ฝั่งขวา: เรือนชุมชนหลังใหญ่พร้อมหน้าต่าง -->
            <g transform="translate(196, 118)">
              <rect x="18" y="52" width="86" height="44" rx="2" fill="#ECAE6A"/>
              <polygon points="61,16 6,54 116,54" fill="#DE6820"/>
              <polygon points="61,16 61,54 116,54" fill="#C85816"/>
              <rect x="76" y="16" width="10" height="18" rx="1" fill="#ECAE6A"/>
              <rect x="32" y="64" width="14" height="14" rx="2" fill="#FFFFFF"/>
              <rect x="54" y="64" width="14" height="14" rx="2" fill="#FFFFFF"/>
              <rect x="76" y="64" width="14" height="14" rx="2" fill="#FFFFFF"/>
            </g>

            <!-- ทิวต้นมะพร้าวทางฝั่งขวา -->
            <g transform="translate(262, 85)">
              <path d="M48 110 Q58 55 35 18" stroke="#8E6332" stroke-width="4.5" stroke-linecap="round" fill="none"/>
              <path d="M35 18 Q10 8 0 22" stroke="#7A9438" stroke-width="3" stroke-linecap="round" fill="none"/>
              <path d="M35 18 Q20 -2 15 -14" stroke="#8CA83F" stroke-width="3" stroke-linecap="round" fill="none"/>
              <path d="M35 18 Q45 -8 62 -2" stroke="#7A9438" stroke-width="3" stroke-linecap="round" fill="none"/>
              <path d="M35 18 Q60 12 70 28" stroke="#8CA83F" stroke-width="3" stroke-linecap="round" fill="none"/>
              <path d="M35 18 Q48 35 52 50" stroke="#7A9438" stroke-width="2.5" stroke-linecap="round" fill="none"/>
              <path d="M58 110 Q66 70 55 45" stroke="#A47742" stroke-width="3" stroke-linecap="round" fill="none"/>
              <path d="M55 45 Q38 32 30 40" stroke="#92AB48" stroke-width="2.2" stroke-linecap="round" fill="none"/>
              <path d="M55 45 Q65 28 78 35" stroke="#92AB48" stroke-width="2.2" stroke-linecap="round" fill="none"/>
            </g>

            <!-- พุ่มไม้และพืชพรรณธรรมชาติฉากหน้า -->
            <g transform="translate(0, 195)">
              <circle cx="20" cy="35" r="22" fill="#9FB84C" opacity="0.9"/>
              <circle cx="48" cy="40" r="18" fill="#88A338" opacity="0.9"/>
              <circle cx="118" cy="42" r="16" fill="#9FB84C" opacity="0.85"/>
              <circle cx="185" cy="45" r="20" fill="#88A338" opacity="0.9"/>
              <circle cx="295" cy="38" r="24" fill="#9FB84C" opacity="0.9"/>
              <circle cx="330" cy="42" r="20" fill="#88A338" opacity="0.95"/>
              <rect x="0" y="45" width="360" height="20" fill="#E8B97C"/>
            </g>
          </svg>
        </div>

        <!-- ส่วนปุ่มกดหลักด้านล่าง (ตามภาพ Wireframe/Mockup) -->
        <div class="welcome-actions">
          <a href="#/login" class="btn btn-welcome-primary">
            เข้าสู่ระบบ
          </a>
          
          <a href="#/register" class="btn btn-welcome-secondary">
            สมัครสมาชิก
          </a>

          <div class="welcome-guest-link-wrap">
            <a href="#/home" class="welcome-guest-link">
              เข้าชมสินค้าโดยไม่เข้าสู่ระบบ (บุคคลทั่วไป) &rarr;
            </a>
          </div>
        </div>

      </section>
    `;
  },

  /**
   * หน้าจอที่ 7: หน้าเข้าสู่ระบบ (Login Screen V2)
   * ออกแบบตรงตามภาพจำลอง Wireframe & Mockup จากผู้ใช้งาน (media_1795489958886_e4d95600.png)
   * (Top: Logo บ้านหน้าจั่วใบไม้ + หัวข้อ เข้าสู่ระบบ, 
   *  Input แคปซูล [✉️ อีเมลหรือเบอร์โทรศัพท์], [🔒 รหัสผ่าน 👁️],
   *  ปุ่มส้มแคปซูล [เข้าสู่ระบบ], 
   *  Divider: ────── หรือเข้าสู่ระบบด้วย ──────, 
   *  3 ปุ่ม Social: Google, Facebook, LINE,
   *  Link: ยังไม่มีสมาชิก ? สมัครสมาชิก)
   */
  renderLogin(container) {
    container.innerHTML = `
      <section class="screen-view screen-login-v2">
        <div class="login-v2-container">
          
          <!-- 1. โลโก้บ้านหน้าจั่วอัตลักษณ์ชุมชน และหัวข้อ เข้าสู่ระบบ -->
          <div class="login-v2-logo-wrap">
            <svg class="login-v2-logo-svg" viewBox="0 0 180 130" fill="none" xmlns="http://www.w3.org/2000/svg">
              <!-- หลังคาจั่วไม้สีน้ำตาลเข้ม -->
              <path d="M20 78 L90 20 L160 78" stroke="#4A2411" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
              
              <!-- หน้าต่างโค้งสีส้มแบ่ง 4 ช่อง -->
              <path d="M72 44 C72 38 76 34 83 34 L83 49 L72 49 Z" fill="#E66820"/>
              <path d="M89 34 C96 34 100 38 100 44 L100 49 L89 49 Z" fill="#E66820"/>
              <rect x="72" y="55" width="11" height="13" rx="1.5" fill="#E66820"/>
              <rect x="89" y="55" width="11" height="13" rx="1.5" fill="#E66820"/>

              <!-- ยอดใบไม้สีเขียวธรรมชาติบนหลังคาด้านขวา -->
              <g transform="translate(118, 14)">
                <path d="M10 38 C7 20 20 5 36 0 C37 18 28 34 10 38 Z" fill="#78B82A"/>
                <path d="M12 34 Q 22 18 32 6" stroke="#5E961E" stroke-width="2" stroke-linecap="round" fill="none"/>
                <path d="M18 30 C28 28 38 18 42 10 C38 20 30 30 14 38 Z" fill="#88C834"/>
              </g>
            </svg>

            <h1 class="login-v2-title">เข้าสู่ระบบ</h1>
          </div>

          <!-- 2. ฟอร์มกรอกข้อมูลเข้าสู่ระบบ -->
          <form id="login-form-v2" class="login-v2-form" action="php/form-handler.php" method="POST" onsubmit="AppEvents.handleLoginSubmit(event)" novalidate>
            <input type="hidden" name="form_type" value="login">
            <!-- ช่องกรอกอีเมลหรือเบอร์โทรศัพท์ -->
            <div class="login-v2-input-wrap" id="login-v2-identity-wrap">
              <div class="login-v2-icon-circle">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </svg>
              </div>
              <input type="text" id="login-v2-identity" name="identity" class="login-v2-input" placeholder="อีเมลหรือเบอร์โทรศัพท์" autocomplete="username" value="${AppState.currentUser.role === 'producer' ? 'producer@example.com' : ''}">
            </div>
            <div class="login-v2-field-error" id="login-v2-identity-error"></div>

            <!-- ช่องกรอกรหัสผ่าน พร้อมปุ่มรูปดวงตา -->
            <div class="login-v2-input-wrap" id="login-v2-password-wrap">
              <div class="login-v2-lock-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4A2411" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </div>
              <input type="password" id="login-v2-password" name="password" class="login-v2-input" placeholder="รหัสผ่าน" autocomplete="current-password" value="${AppState.currentUser.role === 'producer' ? '123456' : ''}">
              <button type="button" class="login-v2-eye-btn" onclick="AppEvents.togglePasswordVisibility('login-v2-password', this)" aria-label="แสดง/ซ่อนรหัสผ่าน" title="แสดง/ซ่อนรหัสผ่าน">
                <svg class="eye-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B4F3B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
              </button>
            </div>
            <div class="login-v2-field-error" id="login-v2-password-error"></div>

            <!-- ปุ่มแคปซูลส้ม: เข้าสู่ระบบ -->
            <button type="submit" class="btn-login-v2-submit">
              เข้าสู่ระบบ
            </button>
          </form>

          <!-- 3. เส้นคั่น: หรือเข้าสู่ระบบด้วย -->
          <div class="login-v2-divider">
            <span class="divider-line"></span>
            <span class="divider-text">หรือเข้าสู่ระบบด้วย</span>
            <span class="divider-line"></span>
          </div>

          <!-- 4. แถวปุ่ม Social Login (Google, Facebook, LINE) -->
          <div class="login-v2-social-row">
            <!-- Google Button -->
            <button type="button" class="btn-social-circle" onclick="AppEvents.handleSocialLogin('Google')" aria-label="เข้าสู่ระบบด้วย Google" title="Google">
              <svg width="22" height="22" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"/>
                <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
              </svg>
            </button>

            <!-- Facebook Button -->
            <button type="button" class="btn-social-circle" onclick="AppEvents.handleSocialLogin('Facebook')" aria-label="เข้าสู่ระบบด้วย Facebook" title="Facebook">
              <svg width="24" height="24" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="12" fill="#1877F2"/>
                <path fill="#FFFFFF" d="M15.5 12h-2.5v9h-3.5v-9H7.5V9h2V7.2C9.5 5.1 10.7 4 12.8 4c1 0 1.9.1 2.2.1v2.5h-1.5c-1 0-1.2.5-1.2 1.2V9h2.8l-.6 3z"/>
              </svg>
            </button>

            <!-- LINE Button -->
            <button type="button" class="btn-social-circle" onclick="AppEvents.handleSocialLogin('LINE')" aria-label="เข้าสู่ระบบด้วย LINE" title="LINE">
              <svg width="24" height="24" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="12" fill="#06C755"/>
                <path fill="#FFFFFF" d="M19.5 11.2c0-3.6-3.4-6.5-7.5-6.5s-7.5 2.9-7.5 6.5c0 3.2 2.7 5.9 6.4 6.4.3 0 .7.2.8.5l.3 1.6c.1.5.4.6.7.4.3-.2 4-2.4 5.5-4.1 1.1-1.2 1.7-2.7 1.7-4.3zm-10.8 1.9h-1.4c-.2 0-.3-.1-.3-.3v-3.2c0-.2.1-.3.3-.3h1.4c.2 0 .3.1.3.3s-.1.3-.3.3h-1.1v1h1.1c.2 0 .3.1.3.3s-.1.3-.3.3h-1.1v1h1.1c.2 0 .3.1.3.3s-.1.3-.3.3zm2.5 0h-.6c-.2 0-.3-.1-.3-.3v-3.2c0-.2.1-.3.3-.3h.6c.2 0 .3.1.3.3v3.2c0 .2-.1.3-.3.3zm3.7 0h-.6c-.2 0-.3-.1-.3-.3l-1.4-2v2c0 .2-.1.3-.3.3h-.6c-.2 0-.3-.1-.3-.3v-3.2c0-.2.1-.3.3-.3h.6c.2 0 .3.1.3.3l1.4 2v-2c0-.2.1-.3.3-.3h.6c.2 0 .3.1.3.3v3.2c0 .2-.1.3-.3.3zm2.8-2.6h-1.1v.7h1.1c.2 0 .3.1.3.3s-.1.3-.3.3h-1.4c-.2 0-.3-.1-.3-.3v-3.2c0-.2.1-.3.3-.3h1.4c.2 0 .3.1.3.3s-.1.3-.3.3h-1.1v.7h1.1c.2 0 .3.1.3.3s-.1.3-.3.3z"/>
              </svg>
            </button>
          </div>

          <!-- 5. ลิงก์ท้ายหน้า: ยังไม่มีสมาชิก ? สมัครสมาชิก -->
          <div class="login-v2-footer-links">
            <span>ยังไม่มีสมาชิก ?</span>
            <a href="#/register" class="login-v2-reg-link">สมัครสมาชิก</a>
          </div>

          <!-- 6. ตัวช่วยสลับบทบาทสำหรับทดสอบระบบโครงงาน (Frontend Prototype Switcher) -->
          <div class="login-v2-demo-helper">
            <div class="demo-helper-title">🎯 สลับบทบาทสำหรับทดสอบระบบ (Demo Prototype):</div>
            <div class="demo-helper-btns">
              <button type="button" class="btn-demo-pill" onclick="AppEvents.quickLoginAs('member')">
                👤 สมาชิกทั่วไป (คุณรัตติกาล)
              </button>
              <button type="button" class="btn-demo-pill" onclick="AppEvents.quickLoginAs('producer')">
                🏡 ผู้ผลิตชุมชน (คุณสมศรี)
              </button>
              <button type="button" class="btn-demo-pill" onclick="AppEvents.quickLoginAs('admin')">
                🛡️ ผู้ดูแลระบบ (Admin)
              </button>
            </div>
          </div>

        </div>
      </section>
    `;
  },

  /**
   * หน้าจอที่ 8: หน้าบัญชีผู้ใช้ (Account & Profile Screen - Mockup 8)
   * แสดงข้อมูลสมาชิก (รัตติกาล ไตรระเบียบ) และเมนูจัดการบัญชีผู้ใช้ 6 รายการ
   */
  renderAccount(container) {
    const user = (AppState.currentUser && AppState.currentUser.profile) 
      ? AppState.currentUser.profile 
      : MOCK_DATA.demoUsers.member;

    container.innerHTML = `
      <section class="screen-view screen-account-v2">
        <div class="account-v2-container">
          
          <!-- 1. ส่วนหัวข้อมูลสมาชิก (Profile Info Header) -->
          <div class="account-v2-profile-card">
            <div class="account-v2-avatar-wrap">
              <svg class="account-v2-avatar-svg" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <!-- วงกลมพื้นหลังสีฟ้าอมเทาพาสเทล -->
                <circle cx="40" cy="40" r="40" fill="#B2D2DF"/>
                <g clip-path="url(#avatar-clip-v2)">
                  <!-- เสื้อเชิ้ตคอปกสีส้มอิฐอมน้ำตาล -->
                  <path d="M12 80 C12 60 25 53 40 53 C55 53 68 60 68 80 Z" fill="#B23B1E"/>
                  <!-- คอปกเชิ้ตสีขาว V-shape -->
                  <path d="M33 53 L40 66 L26 59 Z" fill="#FFFFFF"/>
                  <path d="M47 53 L40 66 L54 59 Z" fill="#FFFFFF"/>
                  <!-- ลำคอ -->
                  <rect x="35" y="43" width="10" height="13" fill="#F5C8AC"/>
                  <!-- ใบหน้า -->
                  <ellipse cx="40" cy="35" rx="14" ry="16" fill="#FEDBC7"/>
                  <!-- แก้มสีชมพูระเรื่อ -->
                  <circle cx="31" cy="38" r="2.5" fill="#F7AFA0" opacity="0.6"/>
                  <circle cx="49" cy="38" r="2.5" fill="#F7AFA0" opacity="0.6"/>
                  <!-- ตา 2 ข้าง -->
                  <circle cx="34" cy="34" r="1.8" fill="#2E1C14"/>
                  <circle cx="46" cy="34" r="1.8" fill="#2E1C14"/>
                  <!-- รอยยิ้ม -->
                  <path d="M37 40 Q 40 43 43 40" stroke="#A8573C" stroke-width="1.4" stroke-linecap="round" fill="none"/>
                  <!-- ทรงผมด้านหน้าและปอยผมข้างแก้ม -->
                  <path d="M25 31 C25 20 32 16 40 16 C48 16 55 20 55 31 C55 35 53 42 51 45 C50 42 49 36 47 30 C43 26 37 26 33 30 C31 36 30 42 29 45 C27 42 25 35 25 31 Z" fill="#3D2214"/>
                  <!-- ผมยาวด้านหลัง -->
                  <path d="M24 32 C22 38 22 46 24 53 C26 55 29 55 29 51 C27 45 27 38 29 32 Z" fill="#2E180D"/>
                  <path d="M56 32 C58 38 58 46 56 53 C54 55 51 55 51 51 C53 45 53 38 51 32 Z" fill="#2E180D"/>
                </g>
                <defs>
                  <clipPath id="avatar-clip-v2">
                    <circle cx="40" cy="40" r="40"/>
                  </clipPath>
                </defs>
              </svg>
            </div>

            <div class="account-v2-info">
              <h2 class="account-v2-name">${user.name || "รัตติกาล ไตรระเบียบ"}</h2>
              <p class="account-v2-email">${user.email || "rattikan@gmail.com"}</p>
            </div>
          </div>

          <!-- 2. รายการเมนูจัดการบัญชีผู้ใช้ (Account Menu List 6 รายการ) -->
          <div class="account-v2-menu-list">
            
            <!-- เมนูที่ 1: คำสั่งซื้อของฉัน -->
            <button type="button" class="account-v2-menu-item" onclick="AppEvents.handleAccountMenuAction('orders')" aria-label="คำสั่งซื้อของฉัน">
              <div class="account-v2-menu-icon">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#4A2411" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="9" cy="20" r="1.5"></circle>
                  <circle cx="18" cy="20" r="1.5"></circle>
                  <path d="M1 2h3.5l2.4 12.3a2 2 0 0 0 2 1.7h9.8a2 2 0 0 0 2-1.6L22 6H5.5"></path>
                  <path d="M9 6v8M13 6v8M17 6v8"></path>
                </svg>
              </div>
              <span class="account-v2-menu-title">คำสั่งซื้อของฉัน</span>
              <div class="account-v2-menu-chevron">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4A2411" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                  <path d="m9 18 6-6-6-6"></path>
                </svg>
              </div>
            </button>

            <!-- เมนูที่ 2: ที่อยู่จัดส่ง -->
            <button type="button" class="account-v2-menu-item" onclick="AppEvents.handleAccountMenuAction('address')" aria-label="ที่อยู่จัดส่ง">
              <div class="account-v2-menu-icon">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#4A2411" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                  <circle cx="12" cy="10" r="3" fill="#4A2411"></circle>
                  <path d="M6 21h12" stroke-linecap="round"></path>
                </svg>
              </div>
              <span class="account-v2-menu-title">ที่อยู่จัดส่ง</span>
              <div class="account-v2-menu-chevron">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4A2411" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                  <path d="m9 18 6-6-6-6"></path>
                </svg>
              </div>
            </button>

            <!-- เมนูที่ 3: รายการโปรด -->
            <button type="button" class="account-v2-menu-item" onclick="AppEvents.handleAccountMenuAction('favorites')" aria-label="รายการโปรด">
              <div class="account-v2-menu-icon">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#4A2411" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
                </svg>
              </div>
              <span class="account-v2-menu-title">รายการโปรด</span>
              <div class="account-v2-menu-chevron">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4A2411" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                  <path d="m9 18 6-6-6-6"></path>
                </svg>
              </div>
            </button>

            <!-- เมนูที่ 4: ศูนย์ช่วยเหลือ -->
            <button type="button" class="account-v2-menu-item" onclick="AppEvents.handleAccountMenuAction('help')" aria-label="ศูนย์ช่วยเหลือ">
              <div class="account-v2-menu-icon">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#4A2411" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"></path>
                  <path d="M18 19a3 3 0 0 1-3 3h-2"></path>
                  <circle cx="12" cy="19" r="1.5" fill="#4A2411"></circle>
                </svg>
              </div>
              <span class="account-v2-menu-title">ศูนย์ช่วยเหลือ</span>
              <div class="account-v2-menu-chevron">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4A2411" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                  <path d="m9 18 6-6-6-6"></path>
                </svg>
              </div>
            </button>

            <!-- เมนูที่ 5: ตั้งค่า -->
            <button type="button" class="account-v2-menu-item" onclick="AppEvents.handleAccountMenuAction('settings')" aria-label="ตั้งค่า">
              <div class="account-v2-menu-icon">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#4A2411" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
              </div>
              <span class="account-v2-menu-title">ตั้งค่า</span>
              <div class="account-v2-menu-chevron">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4A2411" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                  <path d="m9 18 6-6-6-6"></path>
                </svg>
              </div>
            </button>

            <!-- เมนูที่ 6: ออกจากระบบ -->
            <button type="button" class="account-v2-menu-item" onclick="AppEvents.handleAccountMenuAction('logout')" aria-label="ออกจากระบบ">
              <div class="account-v2-menu-icon">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#4A2411" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                  <polyline points="16 17 21 12 16 7"></polyline>
                  <line x1="21" y1="12" x2="9" y2="12"></line>
                </svg>
              </div>
              <span class="account-v2-menu-title">ออกจากระบบ</span>
              <div class="account-v2-menu-chevron">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4A2411" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                  <path d="m9 18 6-6-6-6"></path>
                </svg>
              </div>
            </button>

          </div>

          <!-- 3. กล่องตัวช่วยสลับสิทธิ์ทดสอบสำหรับอาจารย์/ผู้ตรวจโครงงาน (Demo Prototype Switcher) -->
          <div class="account-v2-demo-card">
            <div class="demo-helper-title">🎯 สลับบทบาทสำหรับทดสอบโครงงาน (Demo Prototype):</div>
            <div class="demo-helper-btns">
              <button type="button" class="btn-demo-pill" onclick="AppEvents.quickLoginAs('producer')">
                🏡 ผู้ผลิตชุมชน (คุณสมศรี)
              </button>
              <button type="button" class="btn-demo-pill" onclick="AppEvents.quickLoginAs('admin')">
                🛡️ ผู้ดูแลระบบ (Admin)
              </button>
            </div>
          </div>

        </div>
      </section>
    `;
  },

  /**
   * หน้าจอผู้ผลิต (Producer Dashboard)
   */
  renderProducerDashboard(container) {
    if (AppState.currentUser.role !== "producer") {
      // Auto-set as demo producer for easy navigation
      AppState.currentUser = {
        role: "producer",
        profile: MOCK_DATA.demoUsers.producer
      };
    }

    const myProducts = AppState.products.filter(p => p.producerId === "producer-1");
    const totalViews = myProducts.reduce((sum, p) => sum + (p.views || 0), 0);

    container.innerHTML = `
      <section class="screen-view screen-dashboard">
        <!-- Dashboard Top Header -->
        <div class="dashboard-top-bar">
          <div class="user-greeting">
            <span class="greeting-subtitle">แดชบอร์ดจัดการสินค้า</span>
            <h1 class="greeting-name">สวัสดี, ${AppState.currentUser.profile?.name || "คุณสมศรี ไชยเสนา"}</h1>
            <span class="greeting-shop">วิสาหกิจชุมชนหัตถกรรมกระจูดทะเลน้อย</span>
          </div>
          <button class="btn btn-outline-danger btn-sm" onclick="AppEvents.switchUserRole('guest')">ออกจากระบบ</button>
        </div>

        <!-- Metric Stat Cards -->
        <div class="stats-overview-grid">
          <div class="stat-card">
            <div class="stat-icon-wrap bg-green-light">📦</div>
            <div class="stat-content">
              <span class="stat-label">สินค้าทั้งหมด</span>
              <span class="stat-value">${myProducts.length} <small>รายการ</small></span>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon-wrap bg-orange-light">👁️</div>
            <div class="stat-content">
              <span class="stat-label">ยอดเข้าชมรวม</span>
              <span class="stat-value">${totalViews} <small>ครั้ง</small></span>
            </div>
          </div>
        </div>

        <!-- Quick Action Menu -->
        <div class="section-container">
          <h2 class="section-title">เมนูลัด</h2>
          <div class="quick-actions-grid">
            <a href="#/product-new" class="quick-action-btn">
              <div class="qa-icon-wrap">${Icons.plus}</div>
              <span class="qa-title">เพิ่มสินค้าใหม่</span>
              <span class="qa-desc">ลงรายการสินค้าใหม่ในชุมชน</span>
            </a>
            <a href="#/analytics" class="quick-action-btn">
              <div class="qa-icon-wrap">${Icons.chart}</div>
              <span class="qa-title">สถิติผู้เข้าชม</span>
              <span class="qa-desc">ดูกราฟแนวโน้มความสนใจ</span>
            </a>
          </div>
        </div>

        <!-- My Products Management List -->
        <div class="section-container">
          <div class="section-header">
            <h2 class="section-title">รายการสินค้าของฉัน (${myProducts.length})</h2>
            <a href="#/product-new" class="btn btn-primary btn-sm">+ เพิ่มสินค้า</a>
          </div>

          <div class="my-products-list">
            ${myProducts.length === 0 ? `
              <div class="empty-state">
                <p>ยังไม่มีรายการสินค้า</p>
                <a href="#/product-new" class="btn btn-primary btn-sm">เพิ่มสินค้าแรก</a>
              </div>
            ` : myProducts.map(p => `
              <div class="my-product-row">
                <div class="prod-thumb" style="background-image: url('${p.image}')"></div>
                <div class="prod-info-block">
                  <h4 class="prod-row-title">${p.title}</h4>
                  <div class="prod-row-meta">
                    <span class="prod-row-price">฿${p.price.toLocaleString()}</span>
                    <span class="prod-row-status badge-${p.status}">${p.status === 'published' ? 'เผยแพร่แล้ว' : 'แบบร่าง'}</span>
                    <span class="prod-row-views">${Icons.eye} ${p.views}</span>
                  </div>
                </div>
                <div class="prod-actions-block">
                  <a href="#/product-edit/${p.id}" class="btn-action-icon btn-edit" title="แก้ไข">
                    ${Icons.edit}
                  </a>
                  <button type="button" class="btn-action-icon btn-delete" onclick="AppEvents.confirmDeleteProduct('${p.id}', '${p.title}')" title="ลบสินค้า">
                    ${Icons.trash}
                  </button>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </section>
    `;
  },

  /**
   * หน้าจอที่ 8: หน้าเพิ่ม / แก้ไขสินค้า (Add / Edit Product)
   */
  renderProductForm(container, productId) {
    const isEdit = Boolean(productId);
    const existing = isEdit ? AppState.products.find(p => p.id === productId) : null;

    const initialData = existing || {
      title: "",
      price: "",
      categoryId: "crafts",
      description: "",
      highlights: "",
      materials: "",
      phone: "081-234-5678",
      lineId: "@kajood_talenoi",
      facebook: "กระจูดทะเลน้อยพัทลุง",
      status: "published",
      image: "https://images.unsplash.com/photo-1590736969955-71cc94801759?w=800&auto=format&fit=crop&q=80"
    };

    const highlightsText = Array.isArray(initialData.highlights) 
      ? initialData.highlights.join("\n") 
      : (initialData.highlights || "");

    container.innerHTML = `
      <section class="screen-view screen-form">
        <div class="view-header">
          <button class="btn-icon btn-back" onclick="window.location.hash='#/producer'">${Icons.arrowLeft}</button>
          <h1 class="view-title">${isEdit ? 'แก้ไขข้อมูลสินค้า' : 'เพิ่มสินค้าใหม่'}</h1>
        </div>

        <div class="form-container">
          <div class="form-notice-box">
            ℹ️ <strong>หมายเหตุ:</strong> ระบบนี้ทำงานบน Frontend Prototype สำหรับตรวจสอบความถูกต้องของฟอร์ม (ยังไม่มี Backend สำหรับบันทึกลงฐานข้อมูลจริง)
          </div>

          <form id="product-form" action="php/form-handler.php" method="POST" novalidate>
            <input type="hidden" name="form_type" value="product">
            <input type="hidden" name="action_mode" value="${isEdit ? 'edit' : 'create'}">
            <input type="hidden" name="productId" value="${isEdit ? productId : ''}">
            <!-- Image Selector Simulation -->
            <div class="form-group">
              <label class="form-label">รูปภาพสินค้า</label>
              <div class="image-upload-preview-wrap">
                <div id="image-preview" class="image-preview-box" style="background-image: url('${initialData.image}')">
                  <span class="preview-overlay">ภาพตัวอย่าง</span>
                </div>
                <div class="image-picker-controls">
                  <p class="small-text">เลือกภาพตัวอย่างสินค้าชุมชน:</p>
                  <div class="sample-images-row">
                    <button type="button" class="btn-sample-img" onclick="AppEvents.selectSampleImage('https://images.unsplash.com/photo-1590736969955-71cc94801759?w=800&auto=format&fit=crop&q=80')">จักสาน</button>
                    <button type="button" class="btn-sample-img" onclick="AppEvents.selectSampleImage('https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&auto=format&fit=crop&q=80')">ผ้าทอ</button>
                    <button type="button" class="btn-sample-img" onclick="AppEvents.selectSampleImage('https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&auto=format&fit=crop&q=80')">อาหาร/ชา</button>
                    <button type="button" class="btn-sample-img" onclick="AppEvents.selectSampleImage('https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&auto=format&fit=crop&q=80')">สมุนไพร</button>
                  </div>
                  <input type="hidden" id="prod-image-url" name="image" value="${initialData.image}">
                </div>
              </div>
            </div>

            <!-- Title -->
            <div class="form-group">
              <label for="prod-title" class="form-label">ชื่อสินค้า <span class="required">*</span></label>
              <input type="text" id="prod-title" name="title" class="form-input" value="${initialData.title}" placeholder="เช่น กระเป๋ากระจูดสานทรงช้อปปิ้ง">
            </div>

            <!-- Price & Category Grid -->
            <div class="form-row-2">
              <div class="form-group">
                <label for="prod-price" class="form-label">ราคา (บาท) <span class="required">*</span></label>
                <input type="number" id="prod-price" name="price" class="form-input" value="${initialData.price}" placeholder="เช่น 490" min="1">
              </div>

              <div class="form-group">
                <label for="prod-category" class="form-label">หมวดหมู่ <span class="required">*</span></label>
                <select id="prod-category" name="categoryId" class="form-select">
                  ${AppState.categories.map(c => `
                    <option value="${c.id}" ${initialData.categoryId === c.id ? 'selected' : ''}>${c.name}</option>
                  `).join("")}
                </select>
              </div>
            </div>

            <!-- Description -->
            <div class="form-group">
              <label for="prod-description" class="form-label">รายละเอียดสินค้า <span class="required">*</span></label>
              <textarea id="prod-description" name="description" class="form-textarea" rows="4" placeholder="อธิบายจุดเด่น กรรมวิธีการผลิต ประวัติความเป็นมา...">${initialData.description}</textarea>
            </div>

            <!-- Highlights -->
            <div class="form-group">
              <label for="prod-highlights" class="form-label">จุดเด่น / คุณสมบัติสำคัญ (พิมพ์บรรทัดละ 1 ข้อ)</label>
              <textarea id="prod-highlights" name="highlights" class="form-textarea" rows="3" placeholder="เช่น ผลิตจากธรรมชาติ 100%&#10;ขนาด 14 x 12 นิ้ว">${highlightsText}</textarea>
            </div>

            <!-- Materials -->
            <div class="form-group">
              <label for="prod-materials" class="form-label">วัสดุ / ส่วนประกอบ</label>
              <input type="text" id="prod-materials" name="materials" class="form-input" value="${initialData.materials || ''}" placeholder="เช่น ต้นกระจูดธรรมชาติ, หนังวัวแท้">
            </div>

            <!-- Contact Information -->
            <div class="form-section-title">ข้อมูลติดต่อผู้ผลิตสำหรับสินค้านี้</div>

            <div class="form-group">
              <label for="prod-phone" class="form-label">เบอร์โทรศัพท์ติดต่อ <span class="required">*</span></label>
              <input type="tel" id="prod-phone" name="phone" class="form-input" value="${initialData.phone}" placeholder="เช่น 081-234-5678">
            </div>

            <div class="form-row-2">
              <div class="form-group">
                <label for="prod-line" class="form-label">LINE ID</label>
                <input type="text" id="prod-line" name="lineId" class="form-input" value="${initialData.lineId || ''}" placeholder="@your_shop">
              </div>
              <div class="form-group">
                <label for="prod-facebook" class="form-label">Facebook เพจ / ชื่อร้าน</label>
                <input type="text" id="prod-facebook" name="facebook" class="form-input" value="${initialData.facebook || ''}" placeholder="ชื่อเพจร้าน">
              </div>
            </div>

            <!-- Status -->
            <div class="form-group">
              <label for="prod-status" class="form-label">สถานะการแสดงผล</label>
              <select id="prod-status" name="status" class="form-select">
                <option value="published" ${initialData.status === 'published' ? 'selected' : ''}>เผยแพร่สู่แค็ตตาล็อกทันที</option>
                <option value="draft" ${initialData.status === 'draft' ? 'selected' : ''}>บันทึกเป็นแบบร่าง (ยังไม่แสดง)</option>
              </select>
            </div>

            <!-- Action Buttons -->
            <div class="form-actions-row">
              <button type="submit" class="btn btn-primary btn-lg flex-1">
                ${isEdit ? 'บันทึกการแก้ไข' : 'เพิ่มสินค้า'}
              </button>
              <a href="#/producer" class="btn btn-outline-secondary btn-lg">ยกเลิก</a>
            </div>
          </form>
        </div>
      </section>
    `;

    // Form Submit Event
    const form = document.getElementById("product-form");
    if (form) {
      form.querySelectorAll("input, textarea, select").forEach(input => {
        input.addEventListener("input", () => Validator.clearFieldError(input));
      });

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        Validator.clearAllErrors(form);

        const formData = {
          title: document.getElementById("prod-title").value,
          price: document.getElementById("prod-price").value,
          categoryId: document.getElementById("prod-category").value,
          description: document.getElementById("prod-description").value,
          phone: document.getElementById("prod-phone").value,
          highlights: document.getElementById("prod-highlights").value,
          materials: document.getElementById("prod-materials").value,
          lineId: document.getElementById("prod-line").value,
          facebook: document.getElementById("prod-facebook").value,
          status: document.getElementById("prod-status").value,
          image: document.getElementById("prod-image-url").value
        };

        const result = Validator.validateProduct(formData);
        if (!result.isValid) {
          if (result.errors.title) Validator.showFieldError(document.getElementById("prod-title"), result.errors.title);
          if (result.errors.price) Validator.showFieldError(document.getElementById("prod-price"), result.errors.price);
          if (result.errors.categoryId) Validator.showFieldError(document.getElementById("prod-category"), result.errors.categoryId);
          if (result.errors.description) Validator.showFieldError(document.getElementById("prod-description"), result.errors.description);
          if (result.errors.phone) Validator.showFieldError(document.getElementById("prod-phone"), result.errors.phone);
          return;
        }

        // Selected category name
        const catObj = AppState.categories.find(c => c.id === formData.categoryId);
        const catName = catObj ? catObj.name : "สินค้าทั่วไป";

        // In-memory update for current session testing
        if (isEdit) {
          const idx = AppState.products.findIndex(p => p.id === productId);
          if (idx !== -1) {
            AppState.products[idx] = {
              ...AppState.products[idx],
              title: formData.title,
              price: parseFloat(formData.price),
              categoryId: formData.categoryId,
              categoryName: catName,
              description: formData.description,
              highlights: formData.highlights.split("\n").filter(h => h.trim().length > 0),
              materials: formData.materials,
              phone: formData.phone,
              lineId: formData.lineId,
              facebook: formData.facebook,
              status: formData.status,
              image: formData.image
            };
          }
        } else {
          const newProduct = {
            id: "prod-" + Date.now(),
            title: formData.title,
            price: parseFloat(formData.price),
            categoryId: formData.categoryId,
            categoryName: catName,
            producerId: "producer-1",
            producerName: "คุณสมศรี ไชยเสนา",
            communityName: "วิสาหกิจชุมชนหัตถกรรมกระจูดทะเลน้อย จ.พัทลุง",
            phone: formData.phone,
            lineId: formData.lineId,
            facebook: formData.facebook,
            isFeatured: false,
            status: formData.status,
            views: 1,
            image: formData.image,
            description: formData.description,
            highlights: formData.highlights.split("\n").filter(h => h.trim().length > 0),
            materials: formData.materials,
            createdDate: new Date().toISOString().split("T")[0]
          };
          AppState.products.unshift(newProduct);
        }

        // ส่งข้อมูลสินค้าไปยัง Vanilla PHP Form Handler เพื่อตรวจสอบฝั่ง Server และแสดงผลข้อมูล
        Validator.submitToPhpHandler(form);
      });
    }
  },

  /**
   * หน้าจอที่ 9: หน้าสถิติผู้เข้าชมสินค้า (Visitor Analytics)
   */
  renderAnalytics(container) {
    const tf = AppState.selectedTimeframe;
    const tfData = AppState.analytics.timeframes[tf] || AppState.analytics.timeframes["7d"];
    const maxVal = Math.max(...tfData.dataPoints.map(d => d.count), 1);

    container.innerHTML = `
      <section class="screen-view screen-analytics">
        <div class="view-header">
          <button class="btn-icon btn-back" onclick="window.location.hash='#/producer'">${Icons.arrowLeft}</button>
          <h1 class="view-title">สถิติผู้เข้าชมสินค้า</h1>
        </div>

        <div class="analytics-content">
          <!-- Overview Card -->
          <div class="analytics-card-hero">
            <span class="card-hero-sub">ยอดเข้าชมสินค้าสะสมทั้งหมด</span>
            <div class="card-hero-val">${AppState.analytics.totalViews} <small>ครั้ง</small></div>
            <p class="card-hero-hint">ความสนใจจากผู้ใช้งานบนโทรศัพท์มือถือและเว็บไซต์</p>
          </div>

          <!-- Timeframe Selector Tabs -->
          <div class="timeframe-tabs">
            <button type="button" class="tab-btn ${tf === '7d' ? 'active' : ''}" onclick="AppEvents.setTimeframe('7d')">7 วันล่าสุด</button>
            <button type="button" class="tab-btn ${tf === '30d' ? 'active' : ''}" onclick="AppEvents.setTimeframe('30d')">30 วันล่าสุด</button>
            <button type="button" class="tab-btn ${tf === 'all' ? 'active' : ''}" onclick="AppEvents.setTimeframe('all')">ตั้งแต่เปิดระบบ</button>
          </div>

          <!-- Chart Box (Responsive CSS/SVG Bar Chart) -->
          <div class="analytics-chart-box">
            <div class="chart-header">
              <h3 class="chart-title">แนวโน้มจำนวนผู้เข้าชม (${tfData.label})</h3>
              <span class="chart-total">รวม ${tfData.total} ครั้ง</span>
            </div>

            <div class="bar-chart-container">
              ${tfData.dataPoints.map(dp => {
                const heightPercent = Math.round((dp.count / maxVal) * 85) + 15;
                return `
                  <div class="chart-bar-col">
                    <div class="bar-val-tooltip">${dp.count}</div>
                    <div class="chart-bar-fill-wrap">
                      <div class="chart-bar-fill" style="height: ${heightPercent}%;"></div>
                    </div>
                    <span class="chart-bar-label">${dp.day}</span>
                  </div>
                `;
              }).join("")}
            </div>
          </div>

          <!-- Product View Breakdown -->
          <div class="analytics-card">
            <h3 class="card-section-title">สินค้าที่มีผู้เข้าชมสูงสุด</h3>
            <div class="product-views-breakdown">
              ${AppState.analytics.topProducts.map(item => `
                <div class="breakdown-row">
                  <div class="breakdown-info">
                    <span class="breakdown-name">${item.title}</span>
                    <span class="breakdown-count"><strong>${item.views}</strong> ครั้ง</span>
                  </div>
                  <div class="breakdown-bar-bg">
                    <div class="breakdown-bar-fill" style="width: ${item.percentage}%;"></div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </section>
    `;
  },

  /**
   * หน้าจอที่ 10: หน้าจัดการระบบสำหรับผู้ดูแล (Admin Management)
   */
  renderAdmin(container) {
    if (AppState.currentUser.role !== "admin") {
      AppState.currentUser = {
        role: "admin",
        profile: MOCK_DATA.demoUsers.admin
      };
    }

    const pendingProducts = AppState.products.filter(p => p.status === "pending");
    const publishedCount = AppState.products.filter(p => p.status === "published").length;

    container.innerHTML = `
      <section class="screen-view screen-admin">
        <div class="dashboard-top-bar admin-header">
          <div>
            <span class="greeting-subtitle">ระบบจัดการส่วนกลาง</span>
            <h1 class="greeting-name">แดชบอร์ดผู้ดูแลระบบ</h1>
          </div>
          <button class="btn btn-outline-danger btn-sm" onclick="AppEvents.switchUserRole('guest')">ออกจากระบบ</button>
        </div>

        <!-- Admin Overview Stats -->
        <div class="stats-overview-grid grid-3">
          <div class="stat-card">
            <div class="stat-icon-wrap bg-green-light">🛍️</div>
            <div class="stat-content">
              <span class="stat-label">สินค้าเผยแพร่</span>
              <span class="stat-value">${publishedCount}</span>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon-wrap bg-orange-light">⏳</div>
            <div class="stat-content">
              <span class="stat-label">รอตรวจสอบ</span>
              <span class="stat-value">${pendingProducts.length}</span>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon-wrap bg-blue-light">👥</div>
            <div class="stat-content">
              <span class="stat-label">กลุ่มผู้ผลิต</span>
              <span class="stat-value">10</span>
            </div>
          </div>
        </div>

        <!-- Pending Moderation Queue (FR-07 / FR-08) -->
        <div class="section-container">
          <div class="section-header">
            <h2 class="section-title">รายการสินค้าที่รอการตรวจสอบคุณภาพ (${pendingProducts.length})</h2>
          </div>

          <div class="admin-pending-list">
            ${pendingProducts.length === 0 ? `
              <div class="empty-state">
                <p>✓ ไม่มีรายการสินค้าที่ค้างตรวจสอบในระบบ</p>
              </div>
            ` : pendingProducts.map(p => `
              <div class="admin-item-card">
                <div class="admin-item-thumb" style="background-image: url('${p.image}')"></div>
                <div class="admin-item-details">
                  <span class="item-tag">${p.categoryName}</span>
                  <h4 class="admin-item-title">${p.title}</h4>
                  <p class="admin-item-producer">ผู้ผลิต: ${p.producerName} (${p.communityName})</p>
                  <p class="admin-item-desc">${p.description}</p>
                  <span class="admin-item-price">฿${p.price.toLocaleString()}</span>
                </div>
                <div class="admin-item-actions">
                  <button type="button" class="btn btn-success btn-sm btn-block" onclick="AppEvents.moderateProduct('${p.id}', 'approve')">
                    ✓ อนุมัติเผยแพร่
                  </button>
                  <button type="button" class="btn btn-outline-danger btn-sm btn-block" onclick="AppEvents.moderateProduct('${p.id}', 'reject')">
                    ✕ ระงับ/ซ่อน
                  </button>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Admin Categories Management -->
        <div class="section-container">
          <div class="section-header">
            <h2 class="section-title">จัดการหมวดหมู่สินค้า</h2>
          </div>
          <div class="admin-cat-table-wrap">
            <table class="simple-table">
              <thead>
                <tr>
                  <th>ชื่อหมวดหมู่</th>
                  <th>จำนวนสินค้า</th>
                  <th>สถานะ</th>
                </tr>
              </thead>
              <tbody>
                ${AppState.categories.map(c => {
                  const count = AppState.products.filter(p => p.categoryId === c.id).length;
                  return `
                    <tr>
                      <td><strong>${c.name}</strong></td>
                      <td>${count} รายการ</td>
                      <td><span class="badge-published">เปิดใช้งาน</span></td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `;
  }
};

// UI Reusable Components
const UIComponents = {
  renderProductCard(product) {
    return `
      <article class="product-card" onclick="window.location.hash='#/product/${product.id}'">
        <div class="product-card-img" style="background-image: url('${product.image}')">
          <span class="card-cat-badge">${product.categoryName}</span>
          ${product.isFeatured ? `<span class="card-featured-badge">แนะนำ</span>` : ""}
        </div>
        <div class="product-card-body">
          <h3 class="product-card-title">${product.title}</h3>
          <p class="product-card-community">${product.communityName}</p>
          <div class="product-card-footer">
            <span class="product-card-price">฿${product.price.toLocaleString()}</span>
            <span class="product-card-btn">ดูข้อมูล &rarr;</span>
          </div>
        </div>
      </article>
    `;
  },

  /**
   * การ์ดสินค้าสไตล์ Home Screen V2 ตามภาพจำลอง Mockup
   * (ขอบมนโค้ง, ช่องภาพอุ่น, ชื่อสินค้า, ราคา ฿199 ส้ม, ปุ่มตะกร้าดำ)
   */
  renderHomeProductCard(product) {
    return `
      <article class="product-card-v2" onclick="window.location.hash='#/product/${product.id}'">
        <div class="card-v2-img-wrap" style="background-image: url('${product.image}')">
          <svg class="card-v2-placeholder-svg" viewBox="0 0 160 120" fill="none" style="position: absolute; opacity: 0.12; pointer-events: none;">
            <polygon points="40,95 80,45 120,95" fill="#4A2411"/>
            <circle cx="115" cy="40" r="14" fill="#4A2411"/>
          </svg>
        </div>
        <div class="card-v2-body">
          <h3 class="card-v2-title">${product.title}</h3>
          <div class="card-v2-bottom-row">
            <span class="card-v2-price">฿ ${product.price.toLocaleString()}</span>
            <button type="button" class="card-v2-cart-btn" onclick="event.stopPropagation(); AppEvents.openCartNotice('${product.id}')" aria-label="สอบถามสินค้านี้" title="สอบถามผู้ผลิต">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </button>
          </div>
        </div>
      </article>
    `;
  },

  /**
   * การ์ดสินค้าสไตล์ All Products List V2 ตามภาพจำลอง Mockup
   * (แถวแนวนอน: ซ้ายกล่องภาพมนลึก 95x95px, ขวาการ์ดขาวมน, ชื่อสินค้า, ราคา ฿199 ส้ม, ปุ่มตะกร้าส้ม)
   */
  renderProductRowV2(product) {
    return `
      <article class="product-row-v2" onclick="window.location.hash='#/product/${product.id}'">
        <div class="row-v2-thumb" style="background-image: url('${product.image}')">
          <svg class="card-v2-placeholder-svg" viewBox="0 0 160 120" fill="none" style="position: absolute; opacity: 0.12; pointer-events: none;">
            <polygon points="40,95 80,45 120,95" fill="#4A2411"/>
            <circle cx="115" cy="40" r="14" fill="#4A2411"/>
          </svg>
        </div>
        <div class="row-v2-info-box">
          <h3 class="row-v2-title">${product.title}</h3>
          <div class="row-v2-bottom">
            <span class="row-v2-price">฿ ${product.price.toLocaleString()}</span>
            <button type="button" class="row-v2-cart-btn" onclick="event.stopPropagation(); AppEvents.openCartNotice('${product.id}')" aria-label="เพิ่มลงตะกร้า / สอบถามสินค้านี้" title="เพิ่มลงตะกร้า / สอบถาม">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </button>
          </div>
        </div>
      </article>
    `;
  }
};

// Application Global Event Handlers
const AppEvents = {
  // สลับมุมมองรายการสินค้า (List หรือ Grid)
  setProductViewMode(mode) {
    AppState.productViewMode = mode;
    Router.handleRoute();
  },

  // Role switching
  switchUserRole(role) {
    AppState.currentUser.role = role;
    if (role === "producer") {
      AppState.currentUser.profile = MOCK_DATA.demoUsers.producer;
      Router.navigate("/producer");
    } else if (role === "admin") {
      AppState.currentUser.profile = MOCK_DATA.demoUsers.admin;
      Router.navigate("/admin");
    } else if (role === "member") {
      AppState.currentUser.profile = MOCK_DATA.demoUsers.member;
      Router.navigate("/account");
    } else {
      AppState.currentUser.profile = null;
      Router.navigate("/home");
    }
  },

  // Delete product confirmation
  confirmDeleteProduct(productId, productTitle) {
    const modal = document.getElementById("delete-modal");
    if (!modal) return;

    document.getElementById("delete-product-name").textContent = productTitle;
    const confirmBtn = document.getElementById("btn-confirm-delete");

    // Rebind confirm click
    confirmBtn.onclick = () => {
      // Remove from in-memory array
      AppState.products = AppState.products.filter(p => p.id !== productId);
      modal.classList.remove("is-visible");
      
      // Notify about prototype constraint
      Validator.showNoBackendNotice("product-delete");
      
      // Re-render producer dashboard
      if (window.location.hash.includes("/producer")) {
        Router.handleRoute();
      }
    };

    modal.classList.add("is-visible");
  },

  // Sample image selection helper for form
  selectSampleImage(imageUrl) {
    const preview = document.getElementById("image-preview");
    const input = document.getElementById("prod-image-url");
    if (preview && input) {
      preview.style.backgroundImage = `url('${imageUrl}')`;
      input.value = imageUrl;
    }
  },

  // Timeframe selector
  setTimeframe(tf) {
    AppState.selectedTimeframe = tf;
    Router.handleRoute();
  },

  // Product moderation
  moderateProduct(productId, action) {
    const prod = AppState.products.find(p => p.id === productId);
    if (prod) {
      prod.status = action === "approve" ? "published" : "hidden";
      Validator.showNoBackendNotice("admin-action");
      Router.handleRoute();
    }
  },

  // Cart / Inquiry Modal
  openCartNotice(productId) {
    const modal = document.getElementById("cart-inquiry-modal");
    const body = document.getElementById("cart-inquiry-modal-body");
    if (!modal) return;

    if (productId) {
      const prod = AppState.products.find(p => p.id === productId);
      if (prod) {
        body.innerHTML = `
          <div style="display: flex; gap: 0.75rem; align-items: center; margin-bottom: 0.85rem;">
            <div style="width: 58px; height: 58px; border-radius: 12px; background-size: cover; background-position: center; background-image: url('${prod.image}'); border: 1px solid #F2DEC8; flex-shrink: 0;"></div>
            <div>
              <h4 style="font-size: 0.95rem; font-weight: 700; color: #4A2411; margin-bottom: 0.2rem; line-height: 1.3;">${prod.title}</h4>
              <span style="font-size: 1.15rem; font-weight: 800; color: #E66820;">฿ ${prod.price.toLocaleString()}</span>
            </div>
          </div>
          <div class="prototype-alert-box" style="margin-bottom: 0.85rem;">
            <span class="alert-icon">ℹ️</span>
            <div>
              <strong>ติดต่อผู้ผลิตชุมชน:</strong> สินค้านี้จำหน่ายตรงจากกลุ่ม <em>${prod.producerName} (${prod.communityName})</em>
            </div>
          </div>
          <p class="small-text" style="color: var(--text-muted); margin-bottom: 1rem;">
            ระบบแค็ตตาล็อกนี้มุ่งเน้นการเชื่อมโยงลูกค้ากับชุมชนโดยตรง ไม่มีการชำระเงินออนไลน์ ท่านสามารถติดต่อช่างฝีมือได้ทันที:
          </p>
          <div style="display: flex; gap: 0.5rem; flex-direction: column;">
            <a href="tel:${prod.phone.replace(/[^0-9]/g, '')}" class="btn btn-primary btn-block" style="background: linear-gradient(180deg, #E66820 0%, #D85614 100%);">
              📞 โทรติดต่อผู้ผลิต (${prod.phone})
            </a>
            ${prod.lineId ? `<a href="https://line.me" target="_blank" class="btn btn-outline-primary btn-block">💬 ทักแชต LINE (${prod.lineId})</a>` : ''}
            <a href="#/product/${prod.id}" class="btn btn-outline-secondary btn-block modal-close-btn" onclick="document.getElementById('cart-inquiry-modal').classList.remove('is-visible')">
              ดูเรื่องราวและรายละเอียดสินค้า
            </a>
          </div>
        `;
        modal.classList.add("is-visible");
        return;
      }
    }

    body.innerHTML = `
      <p style="font-weight: 700; color: #4A2411; margin-bottom: 0.5rem;">🛍️ ตะกร้าสอบถามและติดต่อผู้ผลิตชุมชน</p>
      <div class="prototype-alert-box">
        <span class="alert-icon">ℹ️</span>
        <div>
          <strong>ข้อกำหนดโครงงาน:</strong> ระบบนี้เป็นศูนย์รวมแค็ตตาล็อกสำหรับประชาสัมพันธ์สินค้า ไม่รองรับการสั่งซื้อและชำระเงินออนไลน์
        </div>
      </div>
      <p class="small-text" style="color: var(--text-muted);">
        หากท่านสนใจสินค้าชิ้นใด สามารถกดเข้าไปดูรายละเอียดสินค้า เพื่อดูเบอร์โทรศัพท์และช่องทาง LINE / Facebook สำหรับติดต่อผู้ผลิตในชุมชนได้โดยตรง
      </p>
    `;
    modal.classList.add("is-visible");
  },

  // ปรับจำนวนสินค้าในหน้ารายละเอียด [- 1 +]
  stepProductQty(delta) {
    AppState.detailQuantity = Math.max(1, Math.min(99, (AppState.detailQuantity || 1) + delta));
    const counter = document.getElementById("product-qty-count");
    if (counter) {
      counter.textContent = AppState.detailQuantity;
    }
  },

  // บันทึก / ยกเลิกรายการที่สนใจ (Wishlist Heart)
  toggleFavorite(productId, btn) {
    if (!AppState.favorites) AppState.favorites = new Set();
    const isFav = AppState.favorites.has(productId);
    if (isFav) {
      AppState.favorites.delete(productId);
      if (btn) btn.classList.remove("active");
      AppEvents.showToast("นำออกจากรายการที่สนใจแล้ว");
    } else {
      AppState.favorites.add(productId);
      if (btn) btn.classList.add("active");
      AppEvents.showToast("บันทึกในรายการที่สนใจแล้ว (Demo)");
    }
    const svg = btn ? btn.querySelector("svg") : null;
    if (svg) {
      const activeColor = AppState.favorites.has(productId) ? "#DE6820" : "#4A2411";
      svg.setAttribute("fill", activeColor);
      svg.setAttribute("stroke", activeColor);
    }
  },

  // ปุ่มแชร์สินค้า
  shareProduct(productId) {
    const prod = AppState.products.find(p => p.id === productId);
    const title = prod ? prod.title : "สินค้าชุมชน";
    if (navigator.share) {
      navigator.share({
        title: title,
        text: `ดูสินค้าชุมชน: ${title}`,
        url: window.location.href
      }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).then(() => {
        AppEvents.showToast("คัดลอกลิงก์สำหรับแชร์เรียบร้อยแล้ว");
      }).catch(() => {
        AppEvents.showToast("คัดลอกลิงก์เรียบร้อยแล้ว");
      });
    } else {
      AppEvents.showToast("คัดลอกลิงก์เรียบร้อยแล้ว");
    }
  },

  // ปุ่มหยิบใส่ตะกร้า (Screen 5 Primary Button)
  handleAddToCart(productId) {
    const qty = AppState.detailQuantity || 1;
    if (!AppState.cart) AppState.cart = [];
    const existing = AppState.cart.find(i => i.productId === productId);
    if (existing) {
      existing.quantity += qty;
      existing.selected = true;
    } else {
      AppState.cart.push({ productId, quantity: qty, selected: true });
    }
    AppEvents.openProductOrderNotice(productId, qty, "cart");
  },

  // ปุ่มซื้อเลย (Screen 5 Secondary Button)
  handleBuyNow(productId) {
    const qty = AppState.detailQuantity || 1;
    if (!AppState.cart) AppState.cart = [];
    const existing = AppState.cart.find(i => i.productId === productId);
    if (existing) {
      existing.quantity = qty;
      existing.selected = true;
    } else {
      AppState.cart.push({ productId, quantity: qty, selected: true });
    }
    AppEvents.openProductOrderNotice(productId, qty, "buy");
  },

  // สลับการเลือกสินค้าในตะกร้า (Checkbox)
  toggleCartItemSelection(productId) {
    if (!AppState.cart) return;
    const item = AppState.cart.find(i => i.productId === productId);
    if (item) {
      item.selected = !item.selected;
      const appContainer = document.getElementById("app-content");
      if (appContainer) ScreenViews.renderCart(appContainer);
    }
  },

  // ปรับจำนวนสินค้าในหน้าตะกร้า [- 1 +]
  stepCartItemQty(productId, delta) {
    if (!AppState.cart) return;
    const itemIndex = AppState.cart.findIndex(i => i.productId === productId);
    if (itemIndex > -1) {
      const item = AppState.cart[itemIndex];
      const newQty = item.quantity + delta;
      if (newQty <= 0) {
        if (confirm("ต้องการลบสินค้านี้ออกจากตะกร้าหรือไม่?")) {
          AppState.cart.splice(itemIndex, 1);
          AppEvents.showToast("ลบสินค้าออกจากตะกร้าแล้ว");
        }
      } else {
        item.quantity = Math.min(99, newQty);
      }
      const appContainer = document.getElementById("app-content");
      if (appContainer) ScreenViews.renderCart(appContainer);
    }
  },

  // ล้างสินค้าทั้งหมดในตะกร้า (ปุ่ม 🗑️)
  confirmClearCart() {
    if (!AppState.cart || AppState.cart.length === 0) {
      AppEvents.showToast("ไม่มีสินค้าในตะกร้า");
      return;
    }
    if (confirm("คุณต้องการล้างรายการสินค้าทั้งหมดออกจากตะกร้าหรือไม่?")) {
      AppState.cart = [];
      AppEvents.showToast("ล้างตะกร้าสินค้าเรียบร้อยแล้ว");
      const appContainer = document.getElementById("app-content");
      if (appContainer) ScreenViews.renderCart(appContainer);
    }
  },

  // กดปุ่ม สั่งซื้อสินค้า ในหน้าตะกร้า (Screen 6 Checkout Action)
  handleCartCheckout() {
    if (!AppState.cart || AppState.cart.length === 0) {
      AppEvents.showToast("ไม่มีสินค้าในตะกร้า");
      return;
    }

    const selectedItems = AppState.cart.filter(i => i.selected);
    if (selectedItems.length === 0) {
      AppEvents.showToast("กรุณาเลือกสินค้าอย่างน้อย 1 รายการเพื่อสั่งซื้อ");
      return;
    }

    const modal = document.getElementById("cart-inquiry-modal");
    const body = document.getElementById("cart-inquiry-modal-body");
    if (!modal) return;

    const populatedItems = selectedItems.map(item => {
      let product = AppState.products.find(p => p.id === item.productId);
      if (!product) {
        product = {
          id: item.productId,
          title: "ชื่อสินค้า",
          price: 199,
          image: "https://images.unsplash.com/photo-1590736969955-71cc94801759?w=800&auto=format&fit=crop&q=80",
          producerName: "กลุ่มวิสาหกิจชุมชนหัตถกรรมพื้นบ้าน",
          communityName: "ศูนย์เรียนรู้และภูมิปัญญาท้องถิ่น",
          phone: "081-234-5678",
          lineId: "@community_shop",
          facebook: "สินค้าชุมชนของดีท้องถิ่น"
        };
      }
      return { ...item, product };
    });

    const totalPrice = populatedItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const firstProducer = populatedItems[0].product;

    body.innerHTML = `
      <div style="margin-bottom: 0.85rem;">
        <h4 style="font-size: 1.05rem; font-weight: 800; color: #2A1608; margin-bottom: 0.5rem;">สรุปรายการสั่งซื้อสินค้าชุมชน</h4>
        
        <div style="display: flex; flex-direction: column; gap: 0.5rem; max-height: 180px; overflow-y: auto; margin-bottom: 0.75rem; padding-right: 4px;">
          ${populatedItems.map(item => `
            <div style="display: flex; gap: 0.65rem; align-items: center; background: #FFF9F3; padding: 0.5rem 0.75rem; border-radius: 14px; border: 1px solid #F5DEC9;">
              <div style="width: 44px; height: 44px; border-radius: 10px; background-size: cover; background-position: center; background-image: url('${item.product.image}'); border: 1px solid #EDCEAF; flex-shrink: 0; background-color: #F8DEC5;"></div>
              <div style="flex: 1; min-width: 0;">
                <div style="font-size: 0.88rem; font-weight: 700; color: #2A1608; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${item.product.title}</div>
                <div style="font-size: 0.8rem; color: #7A6658;">${item.quantity} ชิ้น × ฿${item.product.price.toLocaleString()}</div>
              </div>
              <div style="font-size: 0.95rem; font-weight: 800; color: #DE6820;">฿${(item.product.price * item.quantity).toLocaleString()}</div>
            </div>
          `).join("")}
        </div>

        <div style="display: flex; justify-content: space-between; align-items: baseline; padding: 0.5rem 0.25rem; border-top: 1px dashed #E2CCA8; margin-bottom: 0.85rem;">
          <span style="font-size: 1.1rem; font-weight: 700; color: #2A1608;">ยอดรวมทั้งหมด:</span>
          <span style="font-size: 1.35rem; font-weight: 800; color: #DE6820;">฿ ${totalPrice.toLocaleString()}</span>
        </div>
      </div>

      <!-- Prototype Disclaimer per Requirements -->
      <div class="prototype-alert-box" style="margin-bottom: 0.85rem;">
        <span class="alert-icon">ℹ️</span>
        <div>
          <strong>ข้อกำหนดโครงการ (Frontend Prototype):</strong> การสั่งซื้อนี้เป็นระบบแค็ตตาล็อกต้นแบบ ไม่มีการตัดเงินหรือบันทึกข้อมูลสำเร็จจริงไปยัง Backend
        </div>
      </div>

      <p style="font-size: 0.86rem; color: #4A2411; margin-bottom: 0.85rem; line-height: 1.5;">
        หากท่านสนใจสั่งซื้อสินค้าจริง กรุณาติดต่อช่างฝีมือและกลุ่มผู้ผลิตชุมชน <strong>${firstProducer.producerName} (${firstProducer.communityName})</strong> ได้โดยตรงผ่านช่องทางด้านล่าง:
      </p>

      <div style="display: flex; flex-direction: column; gap: 0.55rem;">
        <a href="tel:${firstProducer.phone.replace(/[^0-9]/g, '')}" class="btn btn-primary btn-block" style="background: linear-gradient(180deg, #DE6820 0%, #C85814 100%);">
          📞 โทรติดต่อสั่งซื้อกับผู้ผลิต (${firstProducer.phone})
        </a>
        ${firstProducer.lineId ? `<a href="https://line.me" target="_blank" rel="noopener" class="btn btn-outline-primary btn-block" style="border-color: #22c55e; color: #16a34a;">💬 สั่งซื้อผ่าน LINE (${firstProducer.lineId})</a>` : ''}
        ${firstProducer.facebook ? `<a href="https://facebook.com" target="_blank" rel="noopener" class="btn btn-outline-secondary btn-block" style="border-color: #3b82f6; color: #2563eb;">🌐 ทักแชต Facebook (${firstProducer.facebook})</a>` : ''}
      </div>
    `;

    modal.classList.add("is-visible");
  },

  // แสดง Modal การสั่งซื้อ / ติดต่อชุมชน (ปฏิบัติตามข้อกำหนดสำคัญ: ไม่มี Backend / ไม่มีตัดเงินออนไลน์)
  openProductOrderNotice(productId, qty, mode) {
    const modal = document.getElementById("cart-inquiry-modal");
    const body = document.getElementById("cart-inquiry-modal-body");
    const prod = AppState.products.find(p => p.id === productId);
    if (!modal || !prod) return;

    const totalPrice = prod.price * qty;
    const actionBadge = mode === "buy" ? "สั่งซื้อด่วน (Buy Now)" : "หยิบใส่ตะกร้า (Add to Cart)";

    body.innerHTML = `
      <div style="display: flex; gap: 0.85rem; align-items: center; margin-bottom: 0.85rem; background: #FFF9F3; padding: 0.75rem; border-radius: 16px; border: 1px solid #F5DEC9;">
        <div style="width: 60px; height: 60px; border-radius: 14px; background-size: cover; background-position: center; background-image: url('${prod.image}'); border: 1px solid #EDCEAF; flex-shrink: 0; background-color: #F8DEC5;"></div>
        <div style="flex: 1; min-width: 0;">
          <h4 style="font-size: 0.95rem; font-weight: 700; color: #2A1608; margin-bottom: 0.25rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${prod.title}</h4>
          <div style="display: flex; justify-content: space-between; align-items: baseline;">
            <span style="font-size: 0.85rem; color: #7A6658;">จำนวน: <strong>${qty}</strong> ชิ้น</span>
            <span style="font-size: 1.15rem; font-weight: 800; color: #DE6820;">฿ ${totalPrice.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <!-- Prototype Alert Box -->
      <div class="prototype-alert-box" style="margin-bottom: 0.85rem;">
        <span class="alert-icon">ℹ️</span>
        <div>
          <strong>ข้อกำหนดโครงการ (Frontend Prototype):</strong> ระบบนี้จำลองการกด ${actionBadge} โดยไม่มีการบันทึกข้อมูลสำเร็จจริงไปยัง Backend และไม่มีการตัดบัตรเครดิต
        </div>
      </div>

      <p style="font-size: 0.88rem; color: #4A2411; margin-bottom: 0.85rem; line-height: 1.5;">
        หากท่านสนใจสั่งซื้อสินค้านี้ สามารถติดต่อช่างฝีมือและกลุ่มผู้ผลิต <strong>${prod.producerName} (${prod.communityName})</strong> ได้โดยตรงผ่านช่องทางด้านล่าง:
      </p>

      <div style="display: flex; flex-direction: column; gap: 0.55rem;">
        <a href="tel:${prod.phone.replace(/[^0-9]/g, '')}" class="btn btn-primary btn-block" style="background: linear-gradient(180deg, #DE6820 0%, #C85814 100%);">
          📞 โทรติดต่อผู้ผลิต (${prod.phone})
        </a>
        ${prod.lineId ? `<a href="https://line.me" target="_blank" rel="noopener" class="btn btn-outline-primary btn-block" style="border-color: #22c55e; color: #16a34a;">💬 สั่งซื้อผ่าน LINE (${prod.lineId})</a>` : ''}
        ${prod.facebook ? `<a href="https://facebook.com" target="_blank" rel="noopener" class="btn btn-outline-secondary btn-block" style="border-color: #3b82f6; color: #2563eb;">🌐 ทักแชต Facebook (${prod.facebook})</a>` : ''}
      </div>
    `;

    modal.classList.add("is-visible");
  },

  // แสดง Toast แจ้งเตือนแบบลอย
  showToast(message) {
    let toast = document.getElementById("app-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "app-toast";
      toast.className = "app-toast";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(this._toastTimeout);
    this._toastTimeout = setTimeout(() => {
      toast.classList.remove("show");
    }, 2200);
  },

  // สลับการมองเห็นรหัสผ่าน (Screen 7 Password Toggle)
  togglePasswordVisibility(inputId, btn) {
    const input = document.getElementById(inputId);
    if (!input) return;
    const isPassword = input.type === "password";
    input.type = isPassword ? "text" : "password";

    if (btn) {
      if (isPassword) {
        btn.innerHTML = `
          <svg class="eye-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B4F3B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"></path>
            <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"></path>
            <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"></path>
            <line x1="2" y1="2" x2="22" y2="22"></line>
          </svg>
        `;
        btn.setAttribute("aria-label", "ซ่อนรหัสผ่าน");
        btn.setAttribute("title", "ซ่อนรหัสผ่าน");
      } else {
        btn.innerHTML = `
          <svg class="eye-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B4F3B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path>
            <circle cx="12" cy="12" r="3"></circle>
          </svg>
        `;
        btn.setAttribute("aria-label", "แสดงรหัสผ่าน");
        btn.setAttribute("title", "แสดงรหัสผ่าน");
      }
    }
  },

  // ส่งฟอร์มเข้าสู่ระบบ (Screen 7 Login Form Submit)
  handleLoginSubmit(event) {
    if (event) event.preventDefault();

    const identityInput = document.getElementById("login-v2-identity");
    const passwordInput = document.getElementById("login-v2-password");
    const identityWrap = document.getElementById("login-v2-identity-wrap");
    const passwordWrap = document.getElementById("login-v2-password-wrap");
    const identityError = document.getElementById("login-v2-identity-error");
    const passwordError = document.getElementById("login-v2-password-error");

    let isValid = true;

    // Reset error states
    if (identityWrap) identityWrap.classList.remove("has-error");
    if (passwordWrap) passwordWrap.classList.remove("has-error");
    if (identityError) identityError.textContent = "";
    if (passwordError) passwordError.textContent = "";

    const identityVal = identityInput ? identityInput.value.trim() : "";
    const passwordVal = passwordInput ? passwordInput.value : "";

    // Validate Identity (Email or Thai Phone)
    if (!identityVal) {
      if (identityError) identityError.textContent = "กรุณากรอกอีเมลหรือเบอร์โทรศัพท์";
      if (identityWrap) identityWrap.classList.add("has-error");
      isValid = false;
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phoneRegex = /^0[0-9]{8,9}$/;
      const cleanPhone = identityVal.replace(/[-\s]/g, "");
      if (!emailRegex.test(identityVal) && !phoneRegex.test(cleanPhone)) {
        if (identityError) identityError.textContent = "รูปแบบไม่ถูกต้อง (กรุณากรอกอีเมล เช่น user@example.com หรือเบอร์ 0812345678)";
        if (identityWrap) identityWrap.classList.add("has-error");
        isValid = false;
      }
    }

    // Validate Password
    if (!passwordVal) {
      if (passwordError) passwordError.textContent = "กรุณากรอกรหัสผ่าน";
      if (passwordWrap) passwordWrap.classList.add("has-error");
      isValid = false;
    } else if (passwordVal.length < 6) {
      if (passwordError) passwordError.textContent = "รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร";
      if (passwordWrap) passwordWrap.classList.add("has-error");
      isValid = false;
    }

    if (!isValid) return;

    // Determine demo role based on input
    let targetRole = "member";
    let targetPath = "/account";
    if (identityVal.toLowerCase().includes("admin")) {
      targetRole = "admin";
      targetPath = "/admin";
    } else if (identityVal.toLowerCase().includes("producer") || identityVal.toLowerCase().includes("somsri")) {
      targetRole = "producer";
      targetPath = "/producer";
    } else {
      targetRole = "member";
      targetPath = "/account";
    }
    AppState.currentUser.role = targetRole;
    AppState.currentUser.profile = MOCK_DATA.demoUsers[targetRole];

    // ส่งข้อมูลไปยัง PHP Form Handler เพื่อตรวจสอบฝั่ง Server และแสดงผลข้อมูล (ยังไม่ใช้ฐานข้อมูล)
    const loginForm = document.getElementById("login-form-v2");
    if (loginForm) {
      Validator.submitToPhpHandler(loginForm, {
        onModalClose: () => Router.navigate(targetPath)
      });
    } else {
      Validator.showNoBackendNotice("login");
    }
  },

  // จำลองการเข้าสู่ระบบด้วย Social Network (Google, Facebook, LINE)
  handleSocialLogin(provider) {
    AppEvents.showToast(`กำลังเชื่อมต่อการเข้าสู่ระบบด้วย ${provider} (Demo)...`);
    // Set demo member login
    AppState.currentUser.role = "member";
    AppState.currentUser.profile = MOCK_DATA.demoUsers.member;

    setTimeout(() => {
      Validator.showNoBackendNotice("login");
      const modal = document.getElementById("demo-notice-modal");
      if (modal) {
        const modalCloseButtons = modal.querySelectorAll(".modal-close-btn");
        const handleClose = () => {
          Router.navigate("/account");
          modalCloseButtons.forEach(btn => btn.removeEventListener("click", handleClose));
        };
        modalCloseButtons.forEach(btn => btn.addEventListener("click", handleClose, { once: true }));
      }
    }, 450);
  },

  // สลับบัญชีทดสอบด่วน (Quick Demo Role Switcher)
  quickLoginAs(role) {
    AppState.currentUser.role = role;
    AppState.currentUser.profile = MOCK_DATA.demoUsers[role] || MOCK_DATA.demoUsers.member;
    let roleName = "สมาชิกทั่วไป (รัตติกาล ไตรระเบียบ)";
    let targetPath = "/account";
    if (role === "admin") {
      roleName = "ผู้ดูแลระบบ (Admin)";
      targetPath = "/admin";
    } else if (role === "producer") {
      roleName = "ผู้ผลิตชุมชน (คุณสมศรี)";
      targetPath = "/producer";
    }
    AppEvents.showToast(`เข้าสู่ระบบในฐานะ${roleName} เรียบร้อยแล้ว`);
    Router.navigate(targetPath);
  },

  // จัดการการคลิกเมนูในหน้าบัญชีผู้ใช้ (Screen 8 Menu Actions)
  handleAccountMenuAction(action) {
    if (action === "orders") {
      const modal = document.getElementById("account-orders-modal");
      const body = document.getElementById("account-orders-body");
      if (!modal || !body) return;

      body.innerHTML = `
        <div style="margin-bottom: 0.85rem;">
          <h4 style="font-size: 1rem; font-weight: 700; color: #2A1608; margin-bottom: 0.5rem;">ประวัติคำสั่งซื้อและติดต่อกลุ่มชุมชน</h4>
          
          <div style="display: flex; flex-direction: column; gap: 0.65rem; margin-bottom: 0.85rem;">
            <!-- รายการคำสั่งซื้อจำลองล่าสุด -->
            <div style="background: #FFF9F3; border: 1px solid #F0DFCE; border-radius: 14px; padding: 0.85rem;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem;">
                <span style="font-size: 0.82rem; font-weight: 700; color: #7A6658;">รหัสอ้างอิง: #ORD-202611-001</span>
                <span style="background: #E8F5E9; color: #2E7D32; font-size: 0.78rem; font-weight: 700; padding: 0.2rem 0.55rem; border-radius: 999px;">รอประสานงานชุมชน</span>
              </div>
              <div style="display: flex; gap: 0.75rem; align-items: center; margin-top: 0.5rem;">
                <div style="width: 50px; height: 50px; border-radius: 10px; background-size: cover; background-position: center; background-image: url('https://images.unsplash.com/photo-1590736969955-71cc94801759?w=800&auto=format&fit=crop&q=80'); border: 1px solid #E2CCA8; flex-shrink: 0; background-color: #F8DEC5;"></div>
                <div style="flex: 1; min-width: 0;">
                  <div style="font-size: 0.92rem; font-weight: 700; color: #2A1608;">กระเป๋าสานกระจูดลายพิกุลแท้</div>
                  <div style="font-size: 0.8rem; color: #7A6658;">จำนวน 1 ชิ้น • กลุ่มวิสาหกิจทะเลน้อย</div>
                </div>
                <div style="font-size: 1.05rem; font-weight: 800; color: #DE6820;">฿ 199</div>
              </div>
            </div>
          </div>

          <div class="prototype-alert-box">
            <span class="alert-icon">ℹ️</span>
            <div>
              <strong>ข้อกำหนดโครงงาน:</strong> ระบบนี้เป็นแค็ตตาล็อกสินค้าต้นแบบเพื่อการประชาสัมพันธ์สินค้าชุมชน ไม่มีการตัดเงินหรือบันทึกประวัติคำสั่งซื้อจริงไปยังฐานข้อมูล Backend
            </div>
          </div>
        </div>
      `;
      modal.classList.add("is-visible");
    } else if (action === "address") {
      const modal = document.getElementById("account-address-modal");
      if (modal) modal.classList.add("is-visible");
    } else if (action === "favorites") {
      Router.navigate("/search");
      AppEvents.showToast("แสดงรายการสินค้าที่สนใจและของดีชุมชน");
    } else if (action === "help") {
      const modal = document.getElementById("account-help-modal");
      if (modal) modal.classList.add("is-visible");
    } else if (action === "settings") {
      const modal = document.getElementById("account-settings-modal");
      if (modal) modal.classList.add("is-visible");
    } else if (action === "logout") {
      const modal = document.getElementById("account-logout-modal");
      if (modal) modal.classList.add("is-visible");
    }
  },

  // บันทึกฟอร์มที่อยู่จัดส่ง (Screen 8 Address Form Validation)
  handleAddressSubmit(event) {
    if (event) event.preventDefault();

    const nameInput = document.getElementById("addr-fullname");
    const phoneInput = document.getElementById("addr-phone");
    const detailInput = document.getElementById("addr-detail");
    const nameError = document.getElementById("addr-fullname-error");
    const phoneError = document.getElementById("addr-phone-error");
    const detailError = document.getElementById("addr-detail-error");

    let isValid = true;
    if (nameError) nameError.textContent = "";
    if (phoneError) phoneError.textContent = "";
    if (detailError) detailError.textContent = "";

    const nameVal = nameInput ? nameInput.value.trim() : "";
    const phoneVal = phoneInput ? phoneInput.value.trim() : "";
    const detailVal = detailInput ? detailInput.value.trim() : "";

    if (!nameVal || nameVal.length < 3) {
      if (nameError) nameError.textContent = "กรุณากรอกชื่อ-นามสกุลอย่างน้อย 3 ตัวอักษร";
      isValid = false;
    }

    const cleanPhone = phoneVal.replace(/[-\s]/g, "");
    if (!cleanPhone || !/^0[0-9]{8,9}$/.test(cleanPhone)) {
      if (phoneError) phoneError.textContent = "กรุณากรอกเบอร์โทรศัพท์ที่ถูกต้อง (เช่น 0891234567)";
      isValid = false;
    }

    if (!detailVal || detailVal.length < 8) {
      if (detailError) detailError.textContent = "กรุณากรอกที่อยู่จัดส่งโดยละเอียด";
      isValid = false;
    }

    if (!isValid) return;

    // Update in-memory user address
    if (MOCK_DATA.demoUsers.member) {
      MOCK_DATA.demoUsers.member.name = nameVal;
      MOCK_DATA.demoUsers.member.phone = phoneVal;
      MOCK_DATA.demoUsers.member.address = detailVal;
    }

    // Close address modal
    const addrModal = document.getElementById("account-address-modal");
    if (addrModal) addrModal.classList.remove("is-visible");

    // ส่งข้อมูลที่อยู่ไปยัง PHP Form Handler เพื่อตรวจสอบฝั่ง Server และแสดงผลข้อมูล
    const addressForm = document.getElementById("address-form-v2");
    if (addressForm) {
      Validator.submitToPhpHandler(addressForm);
    } else {
      Validator.showNoBackendNotice("profile-save", "ข้อมูลที่อยู่จัดส่งจำลองในหน่วยความจำเซสชันแล้ว");
    }
  },

  // ยืนยันออกจากระบบ (Logout Action)
  confirmLogout() {
    const modal = document.getElementById("account-logout-modal");
    if (modal) modal.classList.remove("is-visible");

    AppState.currentUser.role = "guest";
    AppState.currentUser.profile = null;

    AppEvents.showToast("ออกจากระบบเรียบร้อยแล้ว");
    Router.navigate("/login");
  }
};

// Modal Close Bindings & Drawer Controls
document.addEventListener("DOMContentLoaded", () => {
  // Init Hash Router
  window.addEventListener("hashchange", () => Router.handleRoute());
  Router.handleRoute();

  // Close modals
  document.querySelectorAll(".modal-close-btn, .modal-backdrop").forEach(el => {
    el.addEventListener("click", () => {
      document.querySelectorAll(".modal-overlay").forEach(m => m.classList.remove("is-visible"));
    });
  });

  // Hamburger drawer controls
  const openDrawerBtn = document.getElementById("btn-open-drawer");
  const closeDrawerBtn = document.getElementById("btn-close-drawer");
  const drawerOverlay = document.getElementById("side-drawer-overlay");

  if (openDrawerBtn && drawerOverlay) {
    openDrawerBtn.addEventListener("click", () => {
      drawerOverlay.classList.add("is-open");
    });
  }

  if (closeDrawerBtn && drawerOverlay) {
    closeDrawerBtn.addEventListener("click", () => {
      drawerOverlay.classList.remove("is-open");
    });
  }

  if (drawerOverlay) {
    drawerOverlay.addEventListener("click", (e) => {
      if (e.target === drawerOverlay) {
        drawerOverlay.classList.remove("is-open");
      }
    });
  }

  // Close drawer when clicking any drawer nav link
  document.querySelectorAll(".drawer-nav-item").forEach(link => {
    link.addEventListener("click", () => {
      if (drawerOverlay) drawerOverlay.classList.remove("is-open");
    });
  });

  // Header search icon toggle
  const searchToggleBtn = document.getElementById("btn-header-search");
  if (searchToggleBtn) {
    searchToggleBtn.addEventListener("click", () => {
      const searchBar = document.getElementById("home-search-bar-toggle");
      if (searchBar) {
        searchBar.classList.toggle("is-open");
        const input = document.getElementById("home-search-input");
        if (searchBar.classList.contains("is-open") && input) {
          input.focus();
        }
      } else {
        Router.navigate("/search");
      }
    });
  }
});
