/* ==========================================================================
   AURA WEAR — MASTER APPLICATION ENGINE (ALL PAGES CONTROLLER)
   Author: Saidahmad Isroilov
   Version: 2.6.0 (2026 Enterprise Edition)
   ========================================================================== */

'use strict';

// ==================== 1. STORAGE KEYS & SYSTEM CONSTANTS ====================
const STORAGE_KEYS = {
    PRODUCTS: 'aura_wear_products_v1',
    CART: 'aura_wear_cart_v1',
    WISHLIST: 'aura_wear_wishlist_v1',
    ORDERS: 'aura_wear_orders_v1',
    SESSION: 'aura_wear_session_v1',
    THEME: 'aura_wear_theme_v1',
    PROMO: 'aura_wear_promo_v1'
};

const ADMIN_CREDENTIALS = {
    email: 'isroilovsaidahmad4@gmail.com',
    password: 'said@2013$',
    name: 'Saidahmad Isroilov',
    role: 'admin'
};

const PROMO_CODES = {
    'AURA2026': { type: 'percent', value: 20, label: 'AURA2026 (-20%)' },
    'VIP10': { type: 'percent', value: 10, label: 'VIP10 (-10%)' },
    'AURA100K': { type: 'fixed', value: 100000, label: 'AURA100K (-100 000 so\'m)' }
};

const FREE_SHIPPING_THRESHOLD = 500000;

// ==================== 2. REAL CLOTHING PRODUCT DATABASE ====================
const DEFAULT_PRODUCTS = [
    {
        id: 'aw-101',
        title: 'Milano Italiya Charm Kurtkasi',
        brand: 'MILANO STUDIO',
        category: 'erkaklar',
        type: 'ustki',
        price: 780000,
        oldPrice: 1150000,
        badge: 'SALE',
        isNew: false,
        isSale: true,
        rating: 4.9,
        reviewsCount: 38,
        inStock: true,
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=85',
        gallery: [
            'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=85',
            'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=800&q=85',
            'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=85'
        ],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Qora', 'Jigarrang'],
        material: '100% Yuqori sifatli eko-charm va paxta astar',
        description: 'Zamonaviy shahar uslubidagi klassik biker bichimli kurtka. Mustahkam metall zanjirlar, qulay ichki cho\'ntaklar va shamoldan himoyalovchi yoqa bilan jihozlangan.'
    },
    {
        id: 'aw-102',
        title: 'Urban Oversize Paxta Xudi',
        brand: 'AURA ATELIER',
        category: 'erkaklar',
        type: 'xudi',
        price: 340000,
        oldPrice: 420000,
        badge: 'HIT',
        isNew: true,
        isSale: true,
        rating: 4.8,
        reviewsCount: 54,
        inStock: true,
        image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=85',
        gallery: [
            'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=85',
            'https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=800&q=85'
        ],
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Kulrang', 'Qora', 'Bej'],
        material: '85% Organik paxta, 15% Poliester (380 gsm ftter)',
        description: 'Kundalik kiyish uchun juda qulay, tushirilgan yelkalar va ikki qavatli kapyushonga ega oversize xudi. Yuvilganda cho\'zilmaydi va shaklini saqlaydi.'
    },
    {
        id: 'aw-103',
        title: 'Nordic Trench Palto — Ayollar Kolleksiyasi',
        brand: 'NORDIC WOOL',
        category: 'ayollar',
        type: 'palto',
        price: 890000,
        oldPrice: 1100000,
        badge: 'NEW',
        isNew: true,
        isSale: true,
        rating: 5.0,
        reviewsCount: 29,
        inStock: true,
        image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=85',
        gallery: [
            'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=85',
            'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=85'
        ],
        sizes: ['XS', 'S', 'M', 'L'],
        colors: ['Bej', 'Qora', 'Yashil'],
        material: '70% Jun aralashmasi, 30% Viskoza',
        description: 'Nafis siluet va belbog\'li zamonaviy trench palto. Kuz va bahor mavsumlarida ofis, sayr va kechki uchrashuvlar uchun mukammal tanlov.'
    },
    {
        id: 'aw-104',
        title: 'Kinetic Air Sport Krossovkasi',
        brand: 'KINETIC STEP',
        category: 'poyabzal',
        type: 'krossovka',
        price: 560000,
        oldPrice: 690000,
        badge: 'SALE',
        isNew: false,
        isSale: true,
        rating: 4.9,
        reviewsCount: 72,
        inStock: true,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85',
        gallery: [
            'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85',
            'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=85'
        ],
        sizes: ['40', '41', '42', '43'],
        colors: ['Qizil', 'Oq', 'Qora'],
        material: 'Nafas oluvchi to\'r mato + yengil EVA taglik',
        description: 'Yugurish va kundalik faol harakatlar uchun yaratilgan yengil va amortizatsiyasi kuchli krossovka. Oyoq kaftini ishonchli qo\'llab-quvvatlaydi.'
    },
    {
        id: 'aw-105',
        title: 'Savile Klassik Kostyum — To\'q Ko\'k',
        brand: 'AURA ATELIER',
        category: 'erkaklar',
        type: 'kostyum',
        price: 1250000,
        oldPrice: 1500000,
        badge: 'HIT',
        isNew: false,
        isSale: true,
        rating: 4.9,
        reviewsCount: 19,
        inStock: true,
        image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=85',
        gallery: [
            'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=85',
            'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&q=85'
        ],
        sizes: ['M', 'L', 'XL', 'XXL'],
        colors: ['Ko\'k', 'Kulrang', 'Qora'],
        material: '65% Kostyumli jun, 35% Viskoza',
        description: 'Ishbilarmon uchrashuvlar, tantanali marosimlar va ofis uchun g\'ijimlanishga chidamli klassik ikki qismli kostyum.'
    },
    {
        id: 'aw-106',
        title: 'Velvet Chic Zamonaviy Obraz To\'plami',
        brand: 'VELVET & CO',
        category: 'ayollar',
        type: 'libos',
        price: 495000,
        oldPrice: 0,
        badge: 'NEW',
        isNew: true,
        isSale: false,
        rating: 4.8,
        reviewsCount: 31,
        inStock: true,
        image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=85',
        gallery: [
            'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=85',
            'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=85'
        ],
        sizes: ['XS', 'S', 'M', 'L'],
        colors: ['Bej', 'Qora', 'Qizil'],
        material: '92% Paxta, 8% Elastan',
        description: 'Yorqin va zamonaviy ko\'rinishni xohlovchi ayollar uchun maxsus moda to\'plami. Yumshoq va elastik mato harakat erkinligini ta\'minlaydi.'
    },
    {
        id: 'aw-107',
        title: 'Chrono Minimalist Klassik Soat',
        brand: 'URBAN CRAFT',
        category: 'aksessuarlar',
        type: 'soat',
        price: 420000,
        oldPrice: 520000,
        badge: 'SALE',
        isNew: true,
        isSale: true,
        rating: 4.7,
        reviewsCount: 44,
        inStock: true,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85',
        gallery: [
            'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85'
        ],
        sizes: ['M', 'L'],
        colors: ['Oq', 'Qora', 'Kulrang'],
        material: 'Zanglamaydigan po\'lat korpus + mineral oyna',
        description: 'Minimalist dizayndagi universal qo\'l soati. Ham erkaklar, ham ayollar uslubiga birdek mos keladi.'
    },
    {
        id: 'aw-108',
        title: 'Heritage Charm Krossovka — Klassik',
        brand: 'KINETIC STEP',
        category: 'poyabzal',
        type: 'krossovka',
        price: 610000,
        oldPrice: 0,
        badge: 'NEW',
        isNew: true,
        isSale: false,
        rating: 4.9,
        reviewsCount: 37,
        inStock: true,
        image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=85',
        gallery: [
            'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=85',
            'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85'
        ],
        sizes: ['40', '41', '42', '43'],
        colors: ['Jigarrang', 'Oq', 'Qora'],
        material: 'Tabiiy charm ustki qism + mustahkam rezina taglik',
        description: 'Retro va zamonaviy uslubni birlashtirgan mustahkam krossovka. Har qanday jinsi yoki kundalik shim bilan ajoyib ko\'rinadi.'
    },
    {
        id: 'aw-109',
        title: 'Breeze Paxta Ko\'ylak — Smart Casual',
        brand: 'MILANO STUDIO',
        category: 'erkaklar',
        type: 'koylak',
        price: 295000,
        oldPrice: 360000,
        badge: 'SALE',
        isNew: false,
        isSale: true,
        rating: 4.7,
        reviewsCount: 22,
        inStock: true,
        image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&q=85',
        gallery: [
            'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&q=85'
        ],
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Ko\'k', 'Oq'],
        material: '100% Yuqori navli poplin paxta',
        description: 'Ofis va kundalik uchrashuvlar uchun yengil, nafas oluvchi va chiroyli tikilgan ko\'ylak.'
    },
    {
        id: 'aw-110',
        title: 'Aurora Kuzgi Ustki Kurtka',
        brand: 'NORDIC WOOL',
        category: 'erkaklar',
        type: 'ustki',
        price: 670000,
        oldPrice: 0,
        badge: 'NEW',
        isNew: true,
        isSale: false,
        rating: 4.8,
        reviewsCount: 16,
        inStock: true,
        image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=85',
        gallery: [
            'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=85'
        ],
        sizes: ['M', 'L', 'XL', 'XXL'],
        colors: ['Bej', 'Yashil', 'Qora'],
        material: 'Suv o\'tkazmaydigan membranali mato',
        description: 'Salqin va yomg\'irli ob-havo uchun ishonchli himoya va zamonaviy ko\'rinish taqdim etuvchi ustki kurtka.'
    },
    {
        id: 'aw-111',
        title: 'Solstice Kechki va Kundalik Libos',
        brand: 'VELVET & CO',
        category: 'ayollar',
        type: 'libos',
        price: 540000,
        oldPrice: 650000,
        badge: 'SALE',
        isNew: false,
        isSale: true,
        rating: 4.9,
        reviewsCount: 27,
        inStock: true,
        image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=85',
        gallery: [
            'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=85'
        ],
        sizes: ['XS', 'S', 'M', 'L'],
        colors: ['Qizil', 'Qora'],
        material: 'Silliq viskoza va ipak tolasi uyg\'unligi',
        description: 'Nafis bichim va jozibali ko\'rinishga ega libos. Maxsus tadbirlar va bayram oqshomlari uchun juda mos.'
    },
    {
        id: 'aw-112',
        title: 'Nomad Premium Aksessuar To\'plami',
        brand: 'URBAN CRAFT',
        category: 'aksessuarlar',
        type: 'aksessuar',
        price: 310000,
        oldPrice: 0,
        badge: 'HIT',
        isNew: true,
        isSale: false,
        rating: 4.8,
        reviewsCount: 33,
        inStock: true,
        image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=85',
        gallery: [
            'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=85'
        ],
        sizes: ['S', 'M', 'L'],
        colors: ['Bej', 'Jigarrang', 'Qora'],
        material: 'Tabiiy tolalar va metall furnitura',
        description: 'Kundalik uslubni boyituvchi va obrazga yakuniy urg\'u beruvchi zamonaviy aksessuar.'
    }
];

const DEFAULT_ORDERS = [
    {
        id: 'AW-70124',
        date: '11.12.2026, 14:30',
        customerName: 'Azizbek Karimov',
        phone: '+998 90 456 78 90',
        region: 'Toshkent shahri',
        address: 'Chilonzor 9-kvartal, 18-uy',
        deliveryMethod: 'Standart Kuryer',
        paymentMethod: 'Naqd pul (Qabul qilganda)',
        total: 780000,
        status: 'Yetkazildi',
        itemsCount: 1
    },
    {
        id: 'AW-70125',
        date: '12.12.2026, 11:15',
        customerName: 'Madina Rahimova',
        phone: '+998 93 888 22 11',
        region: 'Samarqand viloyati',
        address: 'Registon ko\'chasi, 44-uy',
        deliveryMethod: 'Standart Kuryer',
        paymentMethod: 'Uzcard / Humo karta',
        total: 890000,
        status: 'Yetkazilmoqda',
        itemsCount: 1
    },
    {
        id: 'AW-70126',
        date: '12.12.2026, 18:50',
        customerName: 'Jasurbek To\'rayev',
        phone: '+998 97 321 98 76',
        region: 'Toshkent shahri',
        address: 'Yunusobod 4-mavze, 12-uy',
        deliveryMethod: 'Ekspress (3 soatda)',
        paymentMethod: 'Payme / Click',
        total: 900000,
        status: 'Yangi',
        itemsCount: 2
    }
];

// ==================== 3. STATE MANAGEMENT & HELPERS ====================
function getProducts() {
    const raw = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    if (!raw) {
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(DEFAULT_PRODUCTS));
        return [...DEFAULT_PRODUCTS];
    }
    try {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...DEFAULT_PRODUCTS];
    } catch {
        return [...DEFAULT_PRODUCTS];
    }
}

function saveProducts(products) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
}

function getCart() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.CART)) || [];
    } catch {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    updateHeaderBadges();
    renderCartDrawer();
}

function getWishlist() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.WISHLIST)) || [];
    } catch {
        return [];
    }
}

function saveWishlist(list) {
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(list));
    updateHeaderBadges();
    renderWishlistDrawer();
}

function getOrders() {
    const raw = localStorage.getItem(STORAGE_KEYS.ORDERS);
    if (!raw) {
        localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(DEFAULT_ORDERS));
        return [...DEFAULT_ORDERS];
    }
    try {
        return JSON.parse(raw) || [];
    } catch {
        return [...DEFAULT_ORDERS];
    }
}

function saveOrders(orders) {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
}

function getSession() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.SESSION)) || null;
    } catch {
        return null;
    }
}

function setSession(sessionObj) {
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(sessionObj));
}

function clearSession() {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
}

function formatPrice(amount) {
    const num = Number(amount) || 0;
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' so\'m';
}

function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    const iconClass = type === 'error' ? 'fa-circle-xmark text-danger' : 'fa-circle-check text-success';

    toast.innerHTML = `
        <i class="fa-solid ${iconClass}" style="font-size:1.15rem;"></i>
        <span style="font-size:0.88rem;font-weight:600;flex:1;">${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(20px)';
        toast.style.transition = 'all 0.25s ease';
        setTimeout(() => toast.remove(), 260);
    }, 3200);
}

// ==================== 4. THEME MANAGEMENT (DARK / LIGHT MODE) ====================
function initTheme() {
    const isAdminPage = document.body.classList.contains('page-admin');
    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || (isAdminPage ? 'dark' : 'light');
    applyTheme(savedTheme);

    const toggleButtons = document.querySelectorAll('#themeToggleBtn, .theme-toggle-btn');
    toggleButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme') || 'light';
            const next = current === 'dark' ? 'light' : 'dark';
            applyTheme(next);
            localStorage.setItem(STORAGE_KEYS.THEME, next);
            showToast(next === 'dark' ? 'Tungi rejim (Dark Mode) yoqildi' : 'Kunduzgi rejim (Light Mode) yoqildi');
        });
    });
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const icons = document.querySelectorAll('#themeIcon, .theme-toggle-btn i');
    icons.forEach((icon) => {
        if (theme === 'dark') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    });
}

// ==================== 5. HEADER BADGES, AUTH STATE & DRAWERS ====================
function updateHeaderBadges() {
    const cart = getCart();
    const wish = getWishlist();
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);

    document.querySelectorAll('#cartCount, #drawerCartCount').forEach((el) => {
        el.textContent = totalQty;
    });

    document.querySelectorAll('#wishlistCount, #drawerWishCount').forEach((el) => {
        el.textContent = wish.length;
    });

    const session = getSession();
    const userBtn = document.getElementById('headerUserBtn');
    const userNameEl = document.getElementById('headerUserName');
    const mobileAuthLink = document.getElementById('mobileAuthLink');

    if (session && userBtn && userNameEl) {
        if (session.role === 'admin') {
            userBtn.href = 'admin.html';
            userNameEl.textContent = 'Admin Panel';
            if (mobileAuthLink) {
                mobileAuthLink.href = 'admin.html';
                mobileAuthLink.innerHTML = '<i class="fa-solid fa-crown"></i> Admin Boshqaruv Paneli';
            }
        } else {
            userBtn.href = 'login.html';
            userNameEl.textContent = session.name ? session.name.split(' ')[0] : 'Kabinet';
        }
    }
}

function initGlobalNavigationAndDrawers() {
    // Preloader
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => preloader.classList.add('hidden'), 250);
    }

    // Sticky Header scroll class
    const header = document.getElementById('mainHeader');
    window.addEventListener('scroll', () => {
        if (header) {
            header.classList.toggle('scrolled', window.scrollY > 20);
        }
        const scrollBtn = document.getElementById('scrollTopBtn');
        if (scrollBtn) {
            scrollBtn.classList.toggle('visible', window.scrollY > 360);
        }
    });

    const scrollTopBtn = document.getElementById('scrollTopBtn');
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    // Search Overlay
    const searchToggleBtn = document.getElementById('searchToggleBtn');
    const searchOverlay = document.getElementById('searchOverlay');
    const closeSearchBtn = document.getElementById('closeSearchBtn');
    const globalSearchForm = document.getElementById('globalSearchForm');

    if (searchToggleBtn && searchOverlay) {
        searchToggleBtn.addEventListener('click', () => {
            searchOverlay.classList.toggle('open');
            const inp = document.getElementById('globalSearchInput');
            if (searchOverlay.classList.contains('open') && inp) inp.focus();
        });
    }
    if (closeSearchBtn && searchOverlay) {
        closeSearchBtn.addEventListener('click', () => searchOverlay.classList.remove('open'));
    }
    if (globalSearchForm) {
        globalSearchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const q = document.getElementById('globalSearchInput')?.value.trim() || '';
            window.location.href = `catalog.html?search=${encodeURIComponent(q)}`;
        });
    }

    // Backdrop & Drawers
    const backdrop = document.getElementById('globalBackdrop');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const cartDrawer = document.getElementById('cartDrawer');
    const wishlistDrawer = document.getElementById('wishlistDrawer');

    function closeAllDrawers() {
        mobileDrawer?.classList.remove('open');
        cartDrawer?.classList.remove('open');
        wishlistDrawer?.classList.remove('open');
        backdrop?.classList.remove('open');
    }

    document.getElementById('mobileMenuBtn')?.addEventListener('click', () => {
        mobileDrawer?.classList.add('open');
        backdrop?.classList.add('open');
    });
    document.getElementById('closeMobileDrawer')?.addEventListener('click', closeAllDrawers);

    document.getElementById('cartDrawerBtn')?.addEventListener('click', () => {
        renderCartDrawer();
        cartDrawer?.classList.add('open');
        backdrop?.classList.add('open');
    });
    document.getElementById('closeCartDrawer')?.addEventListener('click', closeAllDrawers);

    document.getElementById('wishlistBtn')?.addEventListener('click', () => {
        renderWishlistDrawer();
        wishlistDrawer?.classList.add('open');
        backdrop?.classList.add('open');
    });
    document.getElementById('closeWishlistDrawer')?.addEventListener('click', closeAllDrawers);

    backdrop?.addEventListener('click', closeAllDrawers);

    // Quick View Modal close
    const quickViewModal = document.getElementById('quickViewModal');
    document.getElementById('closeQuickView')?.addEventListener('click', () => quickViewModal?.classList.remove('open'));
    quickViewModal?.addEventListener('click', (e) => {
        if (e.target === quickViewModal) quickViewModal.classList.remove('open');
    });

    // Newsletter form
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('newsletterEmail');
            if (emailInput && emailInput.value.trim()) {
                showToast('Obunangiz tasdiqlandi! Sizga AURA100K promokodi taqdim etildi.');
                emailInput.value = '';
            }
        });
    }
}

// Size guide modal globals
window.openSizeGuide = function (e) {
    if (e) e.preventDefault();
    document.getElementById('sizeGuideModal')?.classList.add('open');
};

window.closeSizeGuide = function () {
    document.getElementById('sizeGuideModal')?.classList.remove('open');
};

window.copyPromoCode = function (code) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(code).catch(() => {});
    }
    localStorage.setItem(STORAGE_KEYS.PROMO, code);
    showToast(`Promokod "${code}" nusxalandi va savatchaga biriktirildi!`);
};

// ==================== 6. CART & WISHLIST OPERATIONS ====================
window.addToCart = function (productId, selectedSize = null, selectedColor = null, qty = 1) {
    const products = getProducts();
    const product = products.find((p) => p.id === productId);
    if (!product) {
        showToast('Mahsulot topilmadi', 'error');
        return;
    }

    const size = selectedSize || (product.sizes && product.sizes[0]) || 'M';
    const color = selectedColor || (product.colors && product.colors[0]) || 'Qora';
    const quantity = Math.max(1, Number(qty) || 1);

    const cart = getCart();
    const existingIndex = cart.findIndex(
        (item) => item.id === product.id && item.size === size && item.color === color
    );

    if (existingIndex > -1) {
        cart[existingIndex].qty += quantity;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            brand: product.brand,
            price: product.price,
            image: product.image,
            size,
            color,
            qty: quantity
        });
    }

    saveCart(cart);
    showToast(`"${product.title}" (${size}) savatchaga qo'shildi!`);
};

window.updateCartItemQty = function (index, delta) {
    const cart = getCart();
    if (!cart[index]) return;
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    saveCart(cart);
    if (document.body.classList.contains('page-cart')) {
        renderCartPage();
    }
};

window.removeCartItem = function (index) {
    const cart = getCart();
    if (!cart[index]) return;
    const removedTitle = cart[index].title;
    cart.splice(index, 1);
    saveCart(cart);
    showToast(`"${removedTitle}" savatchadan o'chirildi`);
    if (document.body.classList.contains('page-cart')) {
        renderCartPage();
    }
};

window.toggleWishlist = function (productId) {
    const products = getProducts();
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    let wish = getWishlist();
    const exists = wish.some((item) => item.id === productId);

    if (exists) {
        wish = wish.filter((item) => item.id !== productId);
        showToast(`"${product.title}" sevimlilardan olib tashlandi`);
    } else {
        wish.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image
        });
        showToast(`"${product.title}" sevimlilarga qo'shildi!`);
    }

    saveWishlist(wish);

    // Refresh product cards if present
    if (document.body.classList.contains('page-home')) {
        renderHomeProducts();
    } else if (document.body.classList.contains('page-catalog')) {
        renderCatalogPage();
    }
};

function renderCartDrawer() {
    const container = document.getElementById('drawerCartItems');
    const totalEl = document.getElementById('drawerCartTotal');
    const shipText = document.getElementById('shippingProgressText');
    const shipFill = document.getElementById('shippingProgressFill');

    if (!container) return;
    const cart = getCart();
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (totalEl) totalEl.textContent = formatPrice(subtotal);

    if (shipText && shipFill) {
        const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
        const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
        shipFill.style.width = `${pct}%`;
        if (subtotal === 0) {
            shipText.innerHTML = `Bepul yetkazib berish uchun yana <strong>${formatPrice(FREE_SHIPPING_THRESHOLD)}</strong> qo'shing`;
        } else if (remaining > 0) {
            shipText.innerHTML = `Bepul yetkazib berishgacha yana <strong>${formatPrice(remaining)}</strong> qoldi`;
        } else {
            shipText.innerHTML = `<strong class="text-success"><i class="fa-solid fa-check-circle"></i> Tabriklaymiz! Bepul yetkazib berish faol</strong>`;
        }
    }

    if (cart.length === 0) {
        container.innerHTML = `
            <div style="text-align:center;padding:48px 12px;color:var(--text-muted);">
                <i class="fa-solid fa-bag-shopping" style="font-size:2.4rem;opacity:0.35;margin-bottom:12px;"></i>
                <p>Savatchangiz hozircha bo'sh</p>
            </div>
        `;
        return;
    }

    container.innerHTML = cart
        .map(
            (item, idx) => `
        <div class="drawer-item">
            <img src="${item.image}" alt="${item.title}">
            <div class="drawer-item-info">
                <h5><a href="product.html?id=${item.id}">${item.title}</a></h5>
                <small style="color:var(--text-muted);display:block;margin-bottom:6px;">
                    O'lcham: <strong>${item.size}</strong> • Rang: <strong>${item.color}</strong>
                </small>
                <div style="display:flex;align-items:center;justify-content:space-between;">
                    <strong style="color:var(--primary);font-size:0.92rem;">${formatPrice(item.price * item.qty)}</strong>
                    <div style="display:flex;align-items:center;gap:8px;">
                        <button type="button" onclick="updateCartItemQty(${idx}, -1)" style="width:24px;height:24px;border-radius:4px;background:var(--bg-surface-alt);">-</button>
                        <span style="font-size:0.86rem;font-weight:700;">${item.qty}</span>
                        <button type="button" onclick="updateCartItemQty(${idx}, 1)" style="width:24px;height:24px;border-radius:4px;background:var(--bg-surface-alt);">+</button>
                        <button type="button" onclick="removeCartItem(${idx})" style="color:var(--danger);margin-left:4px;"><i class="fa-regular fa-trash-can"></i></button>
                    </div>
                </div>
            </div>
        </div>
    `
        )
        .join('');
}

function renderWishlistDrawer() {
    const container = document.getElementById('drawerWishItems');
    if (!container) return;
    const wish = getWishlist();

    if (wish.length === 0) {
        container.innerHTML = `
            <div style="text-align:center;padding:48px 12px;color:var(--text-muted);">
                <i class="fa-regular fa-heart" style="font-size:2.4rem;opacity:0.35;margin-bottom:12px;"></i>
                <p>Sevimli mahsulotlar ro'yxati bo'sh</p>
            </div>
        `;
        return;
    }

    container.innerHTML = wish
        .map(
            (item) => `
        <div class="drawer-item">
            <img src="${item.image}" alt="${item.title}">
            <div class="drawer-item-info">
                <h5><a href="product.html?id=${item.id}">${item.title}</a></h5>
                <strong style="color:var(--primary);display:block;margin-bottom:8px;">${formatPrice(item.price)}</strong>
                <div style="display:flex;gap:8px;">
                    <button type="button" class="btn btn-primary btn-sm" onclick="addToCart('${item.id}')">Savatga</button>
                    <button type="button" class="btn btn-danger-soft btn-sm" onclick="toggleWishlist('${item.id}')"><i class="fa-solid fa-xmark"></i></button>
                </div>
            </div>
        </div>
    `
        )
        .join('');
}

// ==================== 7. PRODUCT CARD BUILDER & QUICK VIEW ====================
function createProductCardHTML(product) {
    const wish = getWishlist();
    const isWished = wish.some((w) => w.id === product.id);
    const discountPct =
        product.oldPrice && product.oldPrice > product.price
            ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
            : 0;

    let badgeHTML = '';
    if (product.badge === 'SALE' || discountPct > 0) {
        badgeHTML += `<span class="badge-new badge-sale">-${discountPct || 20}%</span>`;
    } else if (product.badge === 'NEW') {
        badgeHTML += `<span class="badge-new">YANGI</span>`;
    } else if (product.badge === 'HIT') {
        badgeHTML += `<span class="badge-new badge-gold">XIT</span>`;
    }

    const sizesPreview = (product.sizes || ['S', 'M', 'L'])
        .slice(0, 4)
        .map((s) => `<span class="mini-size-tag">${s}</span>`)
        .join('');

    return `
        <article class="product-card">
            <div class="product-thumb">
                <div class="product-badges">${badgeHTML}</div>
                <div class="product-quick-actions">
                    <button type="button" class="p-action-btn ${isWished ? 'wish-active' : ''}" onclick="toggleWishlist('${product.id}')" title="Sevimlilar">
                        <i class="${isWished ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                    </button>
                    <button type="button" class="p-action-btn" onclick="openQuickView('${product.id}')" title="Tezkor ko'rish">
                        <i class="fa-regular fa-eye"></i>
                    </button>
                </div>
                <a href="product.html?id=${product.id}">
                    <img src="${product.image}" alt="${product.title}" loading="lazy">
                </a>
                <div class="product-add-overlay">
                    <button type="button" class="btn btn-primary btn-sm btn-block" onclick="addToCart('${product.id}')">
                        <i class="fa-solid fa-bag-shopping"></i> Savatchaga qo'shish
                    </button>
                </div>
            </div>
            <div class="product-body">
                <div class="product-meta-row">
                    <span class="product-brand">${product.brand || 'AURA'}</span>
                    <span class="product-rating"><i class="fa-solid fa-star"></i> ${product.rating || 4.8}</span>
                </div>
                <h3 class="product-title">
                    <a href="product.html?id=${product.id}">${product.title}</a>
                </h3>
                <div class="product-sizes-preview">${sizesPreview}</div>
                <div class="product-price-row">
                    <span class="price-current">${formatPrice(product.price)}</span>
                    ${product.oldPrice && product.oldPrice > product.price ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>` : ''}
                </div>
            </div>
        </article>
    `;
}

window.openQuickView = function (productId) {
    const products = getProducts();
    const p = products.find((item) => item.id === productId);
    const modal = document.getElementById('quickViewModal');
    const content = document.getElementById('quickViewContent');
    if (!p || !modal || !content) return;

    const sizes = p.sizes || ['S', 'M', 'L', 'XL'];
    const colors = p.colors || ['Qora', 'Oq'];

    content.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:24px;align-items:center;">
            <div style="border-radius:14px;overflow:hidden;aspect-ratio:4/5;background:var(--bg-surface-alt);">
                <img src="${p.image}" alt="${p.title}" style="width:100%;height:100%;object-fit:cover;">
            </div>
            <div>
                <span style="font-size:0.78rem;font-weight:800;color:var(--primary);text-transform:uppercase;">${p.brand}</span>
                <h2 style="font-family:var(--font-serif);font-size:1.55rem;margin:6px 0 10px;">${p.title}</h2>
                <div style="font-size:1.35rem;font-weight:800;color:var(--primary);margin-bottom:12px;">${formatPrice(p.price)}</div>
                <p style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:16px;">${p.description}</p>
                <div style="margin-bottom:14px;">
                    <small style="font-weight:700;display:block;margin-bottom:6px;">O'lchamlar:</small>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        ${sizes.map((s) => `<span class="mini-size-tag" style="padding:6px 12px;font-size:0.82rem;">${s}</span>`).join('')}
                    </div>
                </div>
                <div style="margin-bottom:18px;">
                    <small style="font-weight:700;display:block;margin-bottom:6px;">Ranglar: ${colors.join(', ')}</small>
                </div>
                <div style="display:flex;gap:10px;flex-wrap:wrap;">
                    <button type="button" class="btn btn-primary" onclick="addToCart('${p.id}', '${sizes[0]}', '${colors[0]}'); document.getElementById('quickViewModal').classList.remove('open');">
                        <i class="fa-solid fa-bag-shopping"></i> Savatchaga qo'shish
                    </button>
                    <a href="product.html?id=${p.id}" class="btn btn-outline">Batafsil sahifa</a>
                </div>
            </div>
        </div>
    `;
    modal.classList.add('open');
};

// ==================== 8. HOME PAGE CONTROLLER (index.html) ====================
function initHomePage() {
    if (!document.body.classList.contains('page-home')) return;

    // Hero Slider
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('#sliderDots .dot');
    let currentSlide = 0;

    function goToSlide(idx) {
        if (!slides.length) return;
        slides.forEach((s) => s.classList.remove('active'));
        dots.forEach((d) => d.classList.remove('active'));
        currentSlide = (idx + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
        if (dots[currentSlide]) dots[currentSlide].classList.add('active');
    }

    document.getElementById('nextSlideBtn')?.addEventListener('click', () => goToSlide(currentSlide + 1));
    document.getElementById('prevSlideBtn')?.addEventListener('click', () => goToSlide(currentSlide - 1));
    dots.forEach((dot, idx) => dot.addEventListener('click', () => goToSlide(idx)));

    setInterval(() => goToSlide(currentSlide + 1), 6000);

    // Flash sale countdown
    let totalSeconds = 2 * 86400 + 14 * 3600 + 45 * 60 + 30;
    const cdDays = document.getElementById('cdDays');
    const cdHours = document.getElementById('cdHours');
    const cdMinutes = document.getElementById('cdMinutes');
    const cdSeconds = document.getElementById('cdSeconds');

    function tickCountdown() {
        if (!cdDays) return;
        totalSeconds = totalSeconds > 0 ? totalSeconds - 1 : 172800;
        const d = Math.floor(totalSeconds / 86400);
        const h = Math.floor((totalSeconds % 86400) / 3600);
        const m = Math.floor((totalSeconds % 3600) / 60);
        const s = totalSeconds % 60;

        cdDays.textContent = String(d).padStart(2, '0');
        cdHours.textContent = String(h).padStart(2, '0');
        cdMinutes.textContent = String(m).padStart(2, '0');
        cdSeconds.textContent = String(s).padStart(2, '0');
    }
    tickCountdown();
    setInterval(tickCountdown, 1000);

    // Tabs filtering on Home
    const tabButtons = document.querySelectorAll('#homeProductTabs .tab-btn');
    tabButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            tabButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            renderHomeProducts(btn.dataset.tab || 'all');
        });
    });

    renderHomeProducts('all');
}

function renderHomeProducts(activeTab = 'all') {
    const trendingGrid = document.getElementById('trendingProductsGrid');
    const newArrivalsGrid = document.getElementById('newArrivalsGrid');
    const allProducts = getProducts();

    if (trendingGrid) {
        let filtered = activeTab === 'all' ? allProducts : allProducts.filter((p) => p.category === activeTab);
        if (filtered.length === 0) filtered = allProducts;
        trendingGrid.innerHTML = filtered.slice(0, 8).map(createProductCardHTML).join('');
    }

    if (newArrivalsGrid) {
        const newest = allProducts.filter((p) => p.isNew || p.badge === 'NEW');
        const listToShow = newest.length >= 4 ? newest.slice(0, 4) : allProducts.slice(0, 4);
        newArrivalsGrid.innerHTML = listToShow.map(createProductCardHTML).join('');
    }
}

// ==================== 9. CATALOG PAGE CONTROLLER (catalog.html) ====================
function initCatalogPage() {
    if (!document.body.classList.contains('page-catalog')) return;

    const params = new URLSearchParams(window.location.search);
    const initialCategory = params.get('category') || 'all';
    const initialFilter = params.get('filter') || '';
    const initialSearch = params.get('search') || '';

    // Set initial controls
    const radioCat = document.querySelector(`input[name="catFilter"][value="${initialCategory}"]`);
    if (radioCat) radioCat.checked = true;

    document.querySelectorAll('#quickCategoryPills .pill-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.cat === initialCategory);
        btn.addEventListener('click', () => {
            document.querySelectorAll('#quickCategoryPills .pill-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const r = document.querySelector(`input[name="catFilter"][value="${btn.dataset.cat}"]`);
            if (r) r.checked = true;
            renderCatalogPage();
        });
    });

    if (initialFilter === 'sale') {
        const saleChk = document.getElementById('filterOnlySale');
        if (saleChk) saleChk.checked = true;
    }
    if (initialFilter === 'new') {
        const newChk = document.getElementById('filterOnlyNew');
        if (newChk) newChk.checked = true;
    }
    if (initialSearch) {
        const sInp = document.getElementById('catalogSearchInput');
        if (sInp) sInp.value = initialSearch;
    }

    // Event listeners on filters
    document.querySelectorAll('input[name="catFilter"]').forEach((r) => {
        r.addEventListener('change', () => {
            document.querySelectorAll('#quickCategoryPills .pill-btn').forEach((pill) => {
                pill.classList.toggle('active', pill.dataset.cat === r.value);
            });
            renderCatalogPage();
        });
    });

    ['catalogSearchInput', 'minPriceInput', 'maxPriceInput', 'catalogSortSelect', 'filterOnlySale', 'filterOnlyNew', 'filterInStock'].forEach((id) => {
        document.getElementById(id)?.addEventListener('input', renderCatalogPage);
        document.getElementById(id)?.addEventListener('change', renderCatalogPage);
    });

    const priceSlider = document.getElementById('priceRangeSlider');
    const priceSliderLabel = document.getElementById('priceSliderCurrent');
    if (priceSlider) {
        priceSlider.addEventListener('input', () => {
            if (priceSliderLabel) priceSliderLabel.textContent = formatPrice(priceSlider.value);
            const maxInp = document.getElementById('maxPriceInput');
            if (maxInp) maxInp.value = priceSlider.value;
            renderCatalogPage();
        });
    }

    document.querySelectorAll('#filterSizeGrid .size-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
            chip.classList.toggle('active');
            renderCatalogPage();
        });
    });

    document.querySelectorAll('#filterColorGrid .color-swatch').forEach((swatch) => {
        swatch.addEventListener('click', () => {
            swatch.classList.toggle('active');
            renderCatalogPage();
        });
    });

    // View mode Grid/List
    document.querySelectorAll('.view-switcher .view-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.view-switcher .view-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const grid = document.getElementById('catalogProductsGrid');
            if (grid) {
                grid.classList.toggle('list-view', btn.dataset.view === 'list');
            }
        });
    });

    // Mobile filter sidebar
    const sidebar = document.getElementById('catalogSidebar');
    const backdrop = document.getElementById('globalBackdrop');
    document.getElementById('openFilterSidebarBtn')?.addEventListener('click', () => {
        sidebar?.classList.add('open');
        backdrop?.classList.add('open');
    });
    document.getElementById('closeFilterSidebar')?.addEventListener('click', () => {
        sidebar?.classList.remove('open');
        backdrop?.classList.remove('open');
    });

    function resetFilters() {
        const allRadio = document.querySelector('input[name="catFilter"][value="all"]');
        if (allRadio) allRadio.checked = true;
        document.querySelectorAll('#quickCategoryPills .pill-btn').forEach((b) => b.classList.toggle('active', b.dataset.cat === 'all'));
        const sInp = document.getElementById('catalogSearchInput');
        if (sInp) sInp.value = '';
        const minP = document.getElementById('minPriceInput');
        const maxP = document.getElementById('maxPriceInput');
        if (minP) minP.value = '';
        if (maxP) maxP.value = '';
        if (priceSlider) {
            priceSlider.value = 5000000;
            if (priceSliderLabel) priceSliderLabel.textContent = formatPrice(5000000);
        }
        document.querySelectorAll('.size-chip.active, .color-swatch.active').forEach((el) => el.classList.remove('active'));
        const saleChk = document.getElementById('filterOnlySale');
        const newChk = document.getElementById('filterOnlyNew');
        if (saleChk) saleChk.checked = false;
        if (newChk) newChk.checked = false;
        renderCatalogPage();
    }

    document.getElementById('resetAllFiltersBtn')?.addEventListener('click', resetFilters);
    document.getElementById('clearTagsBtn')?.addEventListener('click', resetFilters);
    document.getElementById('emptyResetBtn')?.addEventListener('click', resetFilters);

    renderCatalogPage();
}

function renderCatalogPage() {
    const grid = document.getElementById('catalogProductsGrid');
    const emptyEl = document.getElementById('emptyCatalogState');
    const countEl = document.getElementById('catalogResultCount');
    if (!grid) return;

    const allProducts = getProducts();

    // Category counts
    const setCount = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
    };
    setCount('countCatAll', allProducts.length);
    setCount('countCatErkaklar', allProducts.filter((p) => p.category === 'erkaklar').length);
    setCount('countCatAyollar', allProducts.filter((p) => p.category === 'ayollar').length);
    setCount('countCatPoyabzal', allProducts.filter((p) => p.category === 'poyabzal').length);
    setCount('countCatAksessuarlar', allProducts.filter((p) => p.category === 'aksessuarlar').length);

    const selectedCat = document.querySelector('input[name="catFilter"]:checked')?.value || 'all';
    const searchQuery = (document.getElementById('catalogSearchInput')?.value || '').trim().toLowerCase();
    const minPrice = Number(document.getElementById('minPriceInput')?.value) || 0;
    const maxPriceInputVal = document.getElementById('maxPriceInput')?.value;
    const maxPrice = maxPriceInputVal ? Number(maxPriceInputVal) : Infinity;

    const activeSizes = Array.from(document.querySelectorAll('#filterSizeGrid .size-chip.active')).map((el) => el.dataset.size);
    const activeColors = Array.from(document.querySelectorAll('#filterColorGrid .color-swatch.active')).map((el) => el.dataset.color);

    const onlySale = Boolean(document.getElementById('filterOnlySale')?.checked);
    const onlyNew = Boolean(document.getElementById('filterOnlyNew')?.checked);
    const sortBy = document.getElementById('catalogSortSelect')?.value || 'featured';

    let filtered = allProducts.filter((p) => {
        if (selectedCat !== 'all' && p.category !== selectedCat) return false;
        if (searchQuery) {
            const hay = `${p.title} ${p.brand} ${p.category} ${p.description}`.toLowerCase();
            if (!hay.includes(searchQuery)) return false;
        }
        if (p.price < minPrice || p.price > maxPrice) return false;
        if (activeSizes.length > 0) {
            const pSizes = p.sizes || [];
            if (!activeSizes.some((sz) => pSizes.includes(sz))) return false;
        }
        if (activeColors.length > 0) {
            const pColors = p.colors || [];
            if (!activeColors.some((cl) => pColors.includes(cl))) return false;
        }
        if (onlySale && !(p.isSale || p.badge === 'SALE' || (p.oldPrice && p.oldPrice > p.price))) return false;
        if (onlyNew && !(p.isNew || p.badge === 'NEW')) return false;
        return true;
    });

    // Sorting
    if (sortBy === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (sortBy === 'newest') {
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    if (countEl) countEl.textContent = filtered.length;

    // Update Banner Title
    const titleEl = document.getElementById('catalogPageTitle');
    const crumbEl = document.getElementById('catalogBreadcrumbCurrent');
    const catNames = {
        all: 'Barcha Kolleksiyalar',
        erkaklar: 'Erkaklar Kiyimi',
        ayollar: 'Ayollar Kiyimi',
        poyabzal: 'Poyabzallar',
        aksessuarlar: 'Aksessuarlar'
    };
    if (titleEl) titleEl.textContent = catNames[selectedCat] || 'Katalog';
    if (crumbEl) crumbEl.textContent = catNames[selectedCat] || 'Katalog';

    // Active tags display
    const tagsBar = document.getElementById('activeFiltersBar');
    const tagsList = document.getElementById('activeTagsList');
    const tags = [];
    if (selectedCat !== 'all') tags.push(`Kategoriya: ${catNames[selectedCat]}`);
    if (searchQuery) tags.push(`Qidiruv: "${searchQuery}"`);
    if (activeSizes.length) tags.push(`O'lcham: ${activeSizes.join(', ')}`);
    if (activeColors.length) tags.push(`Rang: ${activeColors.join(', ')}`);
    if (onlySale) tags.push('Chegirmalar');
    if (onlyNew) tags.push('Yangi');

    if (tagsBar && tagsList) {
        if (tags.length > 0) {
            tagsBar.style.display = 'flex';
            tagsList.innerHTML = tags.map((t) => `<span class="filter-tag-pill">${t}</span>`).join('');
        } else {
            tagsBar.style.display = 'none';
        }
    }

    if (filtered.length === 0) {
        grid.style.display = 'none';
        if (emptyEl) emptyEl.style.display = 'block';
    } else {
        grid.style.display = 'grid';
        if (emptyEl) emptyEl.style.display = 'none';
        grid.innerHTML = filtered.map(createProductCardHTML).join('');
    }
}

// ==================== 10. PRODUCT DETAIL PAGE CONTROLLER (product.html) ====================
function initProductDetailPage() {
    if (!document.body.classList.contains('page-product')) return;

    const params = new URLSearchParams(window.location.search);
    const prodId = params.get('id');
    const products = getProducts();
    const product = products.find((p) => p.id === prodId) || products[0];
    if (!product) return;

    document.title = `${product.title} | AURA WEAR`;

    const crumbCat = document.getElementById('pdBreadcrumbCategory');
    const crumbTitle = document.getElementById('pdBreadcrumbTitle');
    if (crumbCat) {
        crumbCat.textContent = product.category.charAt(0).toUpperCase() + product.category.slice(1);
        crumbCat.href = `catalog.html?category=${product.category}`;
    }
    if (crumbTitle) crumbTitle.textContent = product.title;

    // Gallery
    const galleryImages = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
    const mainImg = document.getElementById('pdMainImage');
    const thumbsContainer = document.getElementById('pdThumbnails');

    if (mainImg) mainImg.src = galleryImages[0];
    if (thumbsContainer) {
        thumbsContainer.innerHTML = galleryImages
            .map(
                (src, i) => `
            <div class="pd-thumb-item ${i === 0 ? 'active' : ''}" data-img="${src}">
                <img src="${src}" alt="${product.title} rasm ${i + 1}">
            </div>
        `
            )
            .join('');

        thumbsContainer.querySelectorAll('.pd-thumb-item').forEach((thumb) => {
            thumb.addEventListener('click', () => {
                thumbsContainer.querySelectorAll('.pd-thumb-item').forEach((t) => t.classList.remove('active'));
                thumb.classList.add('active');
                if (mainImg) mainImg.src = thumb.dataset.img;
            });
        });
    }

    // Lightbox zoom
    const zoomBtn = document.getElementById('pdZoomBtn');
    const lightboxModal = document.getElementById('imageLightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    if (zoomBtn && lightboxModal && lightboxImg && mainImg) {
        zoomBtn.addEventListener('click', () => {
            lightboxImg.src = mainImg.src;
            lightboxModal.classList.add('open');
        });
    }
    document.getElementById('closeLightboxBtn')?.addEventListener('click', () => lightboxModal?.classList.remove('open'));

    // Info fields
    const setText = (id, txt) => {
        const el = document.getElementById(id);
        if (el) el.textContent = txt;
    };
    setText('pdBrand', product.brand || 'AURA ATELIER');
    setText('pdSku', product.id.toUpperCase());
    setText('pdTitle', product.title);
    setText('pdRatingScore', product.rating || 4.9);
    setText('pdReviewsCount', `(${product.reviewsCount || 24} ta sharh)`);
    setText('pdCurrentPrice', formatPrice(product.price));
    setText('pdShortDesc', product.description);
    setText('specBrand', product.brand || 'AURA ATELIER');
    setText('specCategory', product.category);
    setText('specMaterial', product.material || '100% Yuqori sifatli mato');

    const oldPriceEl = document.getElementById('pdOldPrice');
    const discPill = document.getElementById('pdDiscountPill');
    if (product.oldPrice && product.oldPrice > product.price) {
        const pct = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
        if (oldPriceEl) {
            oldPriceEl.textContent = formatPrice(product.oldPrice);
            oldPriceEl.style.display = 'inline';
        }
        if (discPill) {
            discPill.textContent = `-${pct}%`;
            discPill.style.display = 'inline-block';
        }
    }

    // Colors
    const colors = product.colors || ['Qora', 'Oq'];
    let selectedColor = colors[0];
    setText('pdSelectedColorName', selectedColor);

    const colorOpts = document.getElementById('pdColorOptions');
    if (colorOpts) {
        colorOpts.innerHTML = colors
            .map(
                (c, i) => `
            <button type="button" class="pd-color-chip ${i === 0 ? 'active' : ''}" data-color="${c}">
                <span>${c}</span>
            </button>
        `
            )
            .join('');

        colorOpts.querySelectorAll('.pd-color-chip').forEach((btn) => {
            btn.addEventListener('click', () => {
                colorOpts.querySelectorAll('.pd-color-chip').forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                selectedColor = btn.dataset.color;
                setText('pdSelectedColorName', selectedColor);
            });
        });
    }

    // Sizes
    const sizes = product.sizes || ['S', 'M', 'L', 'XL'];
    let selectedSize = sizes[0];
    setText('pdSelectedSizeName', selectedSize);

    const sizeOpts = document.getElementById('pdSizeOptions');
    if (sizeOpts) {
        sizeOpts.innerHTML = sizes
            .map(
                (s, i) => `
            <button type="button" class="pd-size-btn ${i === 0 ? 'active' : ''}" data-size="${s}">${s}</button>
        `
            )
            .join('');

        sizeOpts.querySelectorAll('.pd-size-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                sizeOpts.querySelectorAll('.pd-size-btn').forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                selectedSize = btn.dataset.size;
                setText('pdSelectedSizeName', selectedSize);
            });
        });
    }

    // Quantity controls
    const qtyInput = document.getElementById('pdQtyInput');
    document.getElementById('pdQtyMinus')?.addEventListener('click', () => {
        if (!qtyInput) return;
        qtyInput.value = Math.max(1, Number(qtyInput.value) - 1);
    });
    document.getElementById('pdQtyPlus')?.addEventListener('click', () => {
        if (!qtyInput) return;
        qtyInput.value = Math.min(20, Number(qtyInput.value) + 1);
    });

    // Add to cart & Buy now
    document.getElementById('pdAddToCartBtn')?.addEventListener('click', () => {
        const qty = Number(qtyInput?.value) || 1;
        window.addToCart(product.id, selectedSize, selectedColor, qty);
    });

    document.getElementById('pdBuyNowBtn')?.addEventListener('click', () => {
        const qty = Number(qtyInput?.value) || 1;
        window.addToCart(product.id, selectedSize, selectedColor, qty);
        window.location.href = 'checkout.html';
    });

    // Wishlist button
    const wishBtn = document.getElementById('pdWishlistBtn');
    if (wishBtn) {
        const updateWishBtnUI = () => {
            const active = getWishlist().some((w) => w.id === product.id);
            wishBtn.classList.toggle('active', active);
            wishBtn.innerHTML = `<i class="${active ? 'fa-solid' : 'fa-regular'} fa-heart"></i>`;
        };
        updateWishBtnUI();
        wishBtn.addEventListener('click', () => {
            window.toggleWishlist(product.id);
            updateWishBtnUI();
        });
    }

    // Tabs switching
    const tabBtns = document.querySelectorAll('.pd-tab-btn');
    const tabPanes = document.querySelectorAll('.pd-tab-pane');
    tabBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            tabBtns.forEach((b) => b.classList.remove('active'));
            tabPanes.forEach((p) => p.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(`tab-${btn.dataset.pdTab}`)?.classList.add('active');
        });
    });

    // Add review form
    const reviewForm = document.getElementById('addProductReviewForm');
    if (reviewForm) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('reviewerNameInput')?.value.trim();
            const rating = Number(document.getElementById('reviewRatingSelect')?.value) || 5;
            const comment = document.getElementById('reviewCommentInput')?.value.trim();
            if (!name || !comment) return;

            const list = document.getElementById('productReviewsList');
            if (list) {
                const starsStr = '<i class="fa-solid fa-star"></i>'.repeat(rating);
                const item = document.createElement('div');
                item.className = 'pd-review-item';
                item.innerHTML = `
                    <div class="rev-head">
                        <strong>${name}</strong>
                        <span class="rev-date">Hozirgina</span>
                    </div>
                    <div class="rev-stars">${starsStr}</div>
                    <p>${comment}</p>
                `;
                list.prepend(item);
            }
            showToast('Sharhingiz uchun rahmat! Fikringiz qo\'shildi.');
            reviewForm.reset();
        });
    }

    // Related products
    const relGrid = document.getElementById('relatedProductsGrid');
    if (relGrid) {
        const related = products.filter((p) => p.id !== product.id && p.category === product.category);
        const fallback = products.filter((p) => p.id !== product.id);
        const finalList = (related.length >= 4 ? related : fallback).slice(0, 4);
        relGrid.innerHTML = finalList.map(createProductCardHTML).join('');
    }
}

window.copyProductLink = function () {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    showToast('Mahsulot havolasi nusxalandi!');
};

// ==================== 11. CART PAGE CONTROLLER (cart.html) ====================
function getCartTotals() {
    const cart = getCart();
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const promoCode = localStorage.getItem(STORAGE_KEYS.PROMO) || '';
    const promoObj = PROMO_CODES[promoCode] || null;

    let discount = 0;
    if (promoObj && subtotal > 0) {
        if (promoObj.type === 'percent') {
            discount = Math.round((subtotal * promoObj.value) / 100);
        } else if (promoObj.type === 'fixed') {
            discount = Math.min(subtotal, promoObj.value);
        }
    }

    const afterDiscount = Math.max(0, subtotal - discount);
    const shipping = afterDiscount === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : 30000;
    const grandTotal = afterDiscount + shipping;

    return { subtotal, discount, shipping, grandTotal, promoCode, promoObj };
}

function initCartPage() {
    if (!document.body.classList.contains('page-cart')) return;

    const promoForm = document.getElementById('cartPromoForm');
    if (promoForm) {
        promoForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const code = (document.getElementById('cartPromoInput')?.value || '').trim().toUpperCase();
            if (!code) return;
            if (PROMO_CODES[code]) {
                localStorage.setItem(STORAGE_KEYS.PROMO, code);
                showToast(`Promokod "${code}" muvaffaqiyatli qo'llandi!`);
                renderCartPage();
            } else {
                showToast('Noto\'g\'ri promokod. AURA2026 yoki VIP10 ni sinab ko\'ring.', 'error');
            }
        });
    }

    document.getElementById('removePromoBtn')?.addEventListener('click', () => {
        localStorage.removeItem(STORAGE_KEYS.PROMO);
        showToast('Promokod olib tashlandi');
        renderCartPage();
    });

    document.getElementById('clearEntireCartBtn')?.addEventListener('click', () => {
        saveCart([]);
        showToast('Savatcha tozalandi');
        renderCartPage();
    });

    const recGrid = document.getElementById('cartRecommendedGrid');
    if (recGrid) {
        recGrid.innerHTML = getProducts().slice(0, 4).map(createProductCardHTML).join('');
    }

    renderCartPage();
}

function renderCartPage() {
    const cart = getCart();
    const mainLayout = document.getElementById('cartMainLayout');
    const emptyBox = document.getElementById('emptyCartState');
    const itemsContainer = document.getElementById('cartPageItemsContainer');
    const totalItemsEl = document.getElementById('cartPageTotalItems');

    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    if (totalItemsEl) totalItemsEl.textContent = totalQty;

    if (cart.length === 0) {
        if (mainLayout) mainLayout.style.display = 'none';
        if (emptyBox) emptyBox.style.display = 'block';
        return;
    }

    if (mainLayout) mainLayout.style.display = 'grid';
    if (emptyBox) emptyBox.style.display = 'none';

    if (itemsContainer) {
        itemsContainer.innerHTML = cart
            .map(
                (item, idx) => `
            <div class="cart-item-row">
                <div class="cart-prod-info">
                    <img src="${item.image}" alt="${item.title}">
                    <div class="cart-prod-meta">
                        <h4><a href="product.html?id=${item.id}">${item.title}</a></h4>
                        <span>O'lcham: <strong>${item.size}</strong> • Rang: <strong>${item.color}</strong></span>
                    </div>
                </div>
                <div style="font-weight:600;">${formatPrice(item.price)}</div>
                <div>
                    <div class="qty-selector" style="height:36px;">
                        <button type="button" class="qty-btn" style="width:30px;" onclick="updateCartItemQty(${idx}, -1)">-</button>
                        <input type="text" value="${item.qty}" readonly style="width:32px;font-size:0.86rem;">
                        <button type="button" class="qty-btn" style="width:30px;" onclick="updateCartItemQty(${idx}, 1)">+</button>
                    </div>
                </div>
                <div style="font-weight:800;color:var(--primary);">${formatPrice(item.price * item.qty)}</div>
                <div>
                    <button type="button" class="cart-remove-btn" onclick="removeCartItem(${idx})" title="O'chirish">
                        <i class="fa-regular fa-trash-can"></i>
                    </button>
                </div>
            </div>
        `
            )
            .join('');
    }

    const totals = getCartTotals();

    const shipText = document.getElementById('cartPageShippingText');
    const shipFill = document.getElementById('cartPageShippingFill');
    if (shipText && shipFill) {
        const rem = Math.max(0, FREE_SHIPPING_THRESHOLD - totals.subtotal);
        const pct = Math.min(100, Math.round((totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100));
        shipFill.style.width = `${pct}%`;
        shipText.innerHTML =
            rem > 0
                ? `Bepul yetkazib berishgacha yana <strong>${formatPrice(rem)}</strong> qo'shing!`
                : `<strong class="text-success"><i class="fa-solid fa-check-circle"></i> Bepul yetkazib berish imkoniyati faollashdi!</strong>`;
    }

    const badge = document.getElementById('promoAppliedBadge');
    const promoName = document.getElementById('appliedPromoName');
    const discRow = document.getElementById('cartDiscountRow');
    const discAmt = document.getElementById('cartDiscountAmount');

    if (totals.promoObj && totals.discount > 0) {
        if (badge) badge.style.display = 'flex';
        if (promoName) promoName.textContent = totals.promoObj.label;
        if (discRow) discRow.style.display = 'flex';
        if (discAmt) discAmt.textContent = `-${formatPrice(totals.discount)}`;
    } else {
        if (badge) badge.style.display = 'none';
        if (discRow) discRow.style.display = 'none';
    }

    const setTxt = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
    };
    setTxt('cartSubtotalAmount', formatPrice(totals.subtotal));
    setTxt('cartShippingAmount', totals.shipping === 0 ? 'BEPUL' : formatPrice(totals.shipping));
    setTxt('cartGrandTotalAmount', formatPrice(totals.grandTotal));
}

// ==================== 12. CHECKOUT PAGE CONTROLLER (checkout.html) ====================
function initCheckoutPage() {
    if (!document.body.classList.contains('page-checkout')) return;

    const cart = getCart();
    if (cart.length === 0) {
        showToast('Savatchangiz bo\'sh. Avval mahsulot tanlang.', 'error');
        setTimeout(() => (window.location.href = 'catalog.html'), 1200);
        return;
    }

    const itemsContainer = document.getElementById('checkoutItemsContainer');
    if (itemsContainer) {
        itemsContainer.innerHTML = cart
            .map(
                (item) => `
            <div class="checkout-mini-item">
                <img src="${item.image}" alt="${item.title}">
                <div style="flex:1;">
                    <div style="font-size:0.88rem;font-weight:700;">${item.title}</div>
                    <small style="color:var(--text-muted);">${item.size} • ${item.color} × ${item.qty}</small>
                </div>
                <strong style="font-size:0.88rem;">${formatPrice(item.price * item.qty)}</strong>
            </div>
        `
            )
            .join('');
    }

    let extraDeliveryCost = null;

    function refreshCheckoutTotals() {
        const totals = getCartTotals();
        const shipCost = extraDeliveryCost !== null ? extraDeliveryCost : totals.shipping;
        const grand = Math.max(0, totals.subtotal - totals.discount) + shipCost;

        const setT = (id, v) => {
            const el = document.getElementById(id);
            if (el) el.textContent = v;
        };
        setT('chkItemsCount', cart.reduce((s, i) => s + i.qty, 0));
        setT('chkSubtotalAmount', formatPrice(totals.subtotal));
        setT('chkShippingAmount', shipCost === 0 ? 'BEPUL' : formatPrice(shipCost));
        setT('chkGrandTotalAmount', formatPrice(grand));

        const discRow = document.getElementById('chkDiscountRow');
        const discAmt = document.getElementById('chkDiscountAmount');
        if (totals.discount > 0 && discRow && discAmt) {
            discRow.style.display = 'flex';
            discAmt.textContent = `-${formatPrice(totals.discount)}`;
        }
        return { grand, shipCost };
    }

    refreshCheckoutTotals();

    // Delivery method radio listeners
    document.querySelectorAll('input[name="deliveryMethod"]').forEach((radio) => {
        radio.addEventListener('change', () => {
            document.querySelectorAll('.radio-card').forEach((rc) => rc.classList.remove('active'));
            radio.closest('.radio-card')?.classList.add('active');

            const val = radio.value;
            const addrFields = document.getElementById('deliveryAddressFields');
            if (val === 'pickup') {
                extraDeliveryCost = 0;
                if (addrFields) addrFields.style.display = 'none';
            } else if (val === 'express') {
                extraDeliveryCost = 60000;
                if (addrFields) addrFields.style.display = 'block';
            } else {
                extraDeliveryCost = null;
                if (addrFields) addrFields.style.display = 'block';
            }
            refreshCheckoutTotals();
        });
    });

    // Payment method card subform toggle
    document.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
        radio.addEventListener('change', () => {
            const cardSubform = document.getElementById('cardDetailsSubform');
            if (cardSubform) {
                cardSubform.style.display = radio.value === 'Uzcard / Humo karta' ? 'block' : 'none';
            }
        });
    });

    // Submit Order
    const checkoutForm = document.getElementById('checkoutMainForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const firstName = document.getElementById('chkFirstName')?.value.trim() || '';
            const lastName = document.getElementById('chkLastName')?.value.trim() || '';
            const phone = document.getElementById('chkPhone')?.value.trim() || '';
            const region = document.getElementById('chkRegion')?.value || 'Toshkent shahri';
            const street = document.getElementById('chkStreet')?.value.trim() || 'Asosiy ko\'cha';
            const deliveryMethodText =
                document.querySelector('input[name="deliveryMethod"]:checked')?.closest('.radio-card')?.querySelector('h4')?.textContent ||
                'Standart Kuryer';
            const paymentMethodText =
                document.querySelector('input[name="paymentMethod"]:checked')?.value || 'Naqd pul';

            const { grand } = refreshCheckoutTotals();
            const orderId = 'AW-' + Math.floor(10000 + Math.random() * 90000);
            const nowStr = new Date().toLocaleString('uz-UZ');

            const newOrder = {
                id: orderId,
                date: nowStr,
                customerName: `${firstName} ${lastName}`.trim() || 'Mijoz',
                phone,
                region,
                address: street,
                deliveryMethod: deliveryMethodText,
                paymentMethod: paymentMethodText,
                total: grand,
                status: 'Yangi',
                itemsCount: cart.reduce((s, i) => s + i.qty, 0)
            };

            const orders = getOrders();
            orders.unshift(newOrder);
            saveOrders(orders);

            // Clear cart & promo
            saveCart([]);
            localStorage.removeItem(STORAGE_KEYS.PROMO);

            // Fill receipt modal
            const setR = (id, v) => {
                const el = document.getElementById(id);
                if (el) el.textContent = v;
            };
            setR('receiptOrderId', `#${orderId}`);
            setR('receiptOrderDate', nowStr);
            setR('receiptCustomerName', newOrder.customerName);
            setR('receiptCustomerPhone', phone);
            setR('receiptDeliveryMethod', deliveryMethodText);
            setR('receiptPaymentMethod', paymentMethodText);
            setR('receiptTotalAmount', formatPrice(grand));

            document.getElementById('stepThreeIndicator')?.classList.add('active');
            document.getElementById('orderSuccessModal')?.classList.add('open');
            showToast('Buyurtmangiz muvaffaqiyatli rasmiylashtirildi!');
        });
    }
}

// ==================== 13. LOGIN & AUTHENTICATION CONTROLLER (login.html) ====================
function initLoginPage() {
    if (!document.body.classList.contains('page-login')) return;

    // Tabs switching
    const authTabs = document.querySelectorAll('.auth-tab-btn');
    const authPanes = document.querySelectorAll('.auth-tab-pane');

    function switchAuthTab(tabName) {
        authTabs.forEach((b) => b.classList.toggle('active', b.dataset.authTab === tabName));
        authPanes.forEach((p) => p.classList.toggle('active', p.id === `pane-${tabName}`));
    }

    authTabs.forEach((btn) => btn.addEventListener('click', () => switchAuthTab(btn.dataset.authTab)));
    document.getElementById('switchToForgotBtn')?.addEventListener('click', () => switchAuthTab('forgot'));
    document.getElementById('backToLoginBtn')?.addEventListener('click', () => switchAuthTab('login'));

    // Password eye toggles
    document.querySelectorAll('.toggle-password-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const targetId = btn.dataset.target;
            const input = document.getElementById(targetId);
            if (!input) return;
            const isPass = input.type === 'password';
            input.type = isPass ? 'text' : 'password';
            btn.innerHTML = `<i class="fa-regular ${isPass ? 'fa-eye-slash' : 'fa-eye'}"></i>`;
        });
    });

    // Check active session banner
    const session = getSession();
    const sessionBox = document.getElementById('activeSessionBox');
    if (session && sessionBox) {
        sessionBox.style.display = 'block';
        const uDisp = document.getElementById('sessionUserDisplay');
        const rDisp = document.getElementById('sessionRoleDisplay');
        const admBtn = document.getElementById('sessionAdminBtn');
        if (uDisp) uDisp.textContent = session.name || session.email;
        if (rDisp) rDisp.textContent = `Rol: ${session.role === 'admin' ? 'Administrator (Admin)' : 'Foydalanuvchi'}`;
        if (admBtn && session.role === 'admin') admBtn.style.display = 'inline-flex';
    }

    document.getElementById('sessionLogoutBtn')?.addEventListener('click', () => {
        clearSession();
        updateHeaderBadges();
        showToast('Tizimdan chiqildi');
        window.location.reload();
    });

    // Fill Admin credentials helper button
    document.getElementById('fillAdminDemoBtn')?.addEventListener('click', () => {
        const em = document.getElementById('loginEmail');
        const pw = document.getElementById('loginPassword');
        if (em) em.value = ADMIN_CREDENTIALS.email;
        if (pw) pw.value = ADMIN_CREDENTIALS.password;
        showToast('Admin kirish ma\'lumotlari to\'ldirildi');
    });

    // Login Form Submit (Admin + User)
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = (document.getElementById('loginEmail')?.value || '').trim();
            const password = document.getElementById('loginPassword')?.value || '';
            const errBox = document.getElementById('loginErrorBox');
            const errText = document.getElementById('loginErrorText');

            if (!email || !password) {
                if (errBox && errText) {
                    errText.textContent = 'Iltimos, email manzil va parolni kiriting.';
                    errBox.style.display = 'flex';
                }
                return;
            }

            // Check Admin Credentials
            if (email.toLowerCase() === ADMIN_CREDENTIALS.email.toLowerCase() && password === ADMIN_CREDENTIALS.password) {
                if (errBox) errBox.style.display = 'none';
                setSession({
                    email: ADMIN_CREDENTIALS.email,
                    name: ADMIN_CREDENTIALS.name,
                    role: 'admin',
                    loginAt: Date.now()
                });
                updateHeaderBadges();
                showToast('Xush kelibsiz, Admin! Boshqaruv paneliga yo\'naltirilmoqda...');
                setTimeout(() => {
                    window.location.href = 'admin.html';
                }, 700);
                return;
            }

            // If email matches admin email but password is wrong
            if (email.toLowerCase() === ADMIN_CREDENTIALS.email.toLowerCase() && password !== ADMIN_CREDENTIALS.password) {
                if (errBox && errText) {
                    errText.textContent = 'Admin paroli noto\'g\'ri kiritildi!';
                    errBox.style.display = 'flex';
                }
                return;
            }

            // Standard user login
            if (errBox) errBox.style.display = 'none';
            const derivedName = email.split('@')[0];
            setSession({
                email,
                name: derivedName,
                role: 'user',
                loginAt: Date.now()
            });
            updateHeaderBadges();
            showToast(`Xush kelibsiz, ${derivedName}!`);
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 700);
        });
    }

    // Register Form Submit
    const regForm = document.getElementById('registerForm');
    if (regForm) {
        regForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const fName = document.getElementById('regFirstName')?.value.trim() || '';
            const lName = document.getElementById('regLastName')?.value.trim() || '';
            const email = document.getElementById('regEmail')?.value.trim() || '';
            const pass = document.getElementById('regPassword')?.value || '';
            const confPass = document.getElementById('regConfirmPassword')?.value || '';
            const errBox = document.getElementById('registerErrorBox');
            const errText = document.getElementById('registerErrorText');

            if (!fName || !email || pass.length < 6) {
                if (errBox && errText) {
                    errText.textContent = 'Ism, email va kamida 6 belgidan iborat parol kiriting.';
                    errBox.style.display = 'flex';
                }
                return;
            }
            if (pass !== confPass) {
                if (errBox && errText) {
                    errText.textContent = 'Parollar bir-biriga mos kelmadi.';
                    errBox.style.display = 'flex';
                }
                return;
            }

            if (errBox) errBox.style.display = 'none';
            setSession({
                email,
                name: `${fName} ${lName}`.trim(),
                role: 'user',
                loginAt: Date.now()
            });
            showToast('Akkaunt muvaffaqiyatli yaratildi!');
            setTimeout(() => (window.location.href = 'index.html'), 700);
        });
    }

    // Forgot Password Form Submit
    const forgotForm = document.getElementById('forgotPasswordForm');
    if (forgotForm) {
        forgotForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const em = document.getElementById('forgotEmail')?.value.trim();
            const succBox = document.getElementById('forgotSuccessBox');
            if (em && succBox) {
                succBox.style.display = 'flex';
                showToast('Tiklash havolasi yuborildi');
            }
        });
    }
}

// ==================== 14. ADMIN DASHBOARD CONTROLLER (admin.html) ====================
function initAdminPage() {
    if (!document.body.classList.contains('page-admin')) return;

    const session = getSession();
    // Strict Admin Guard
    if (!session || session.role !== 'admin' || session.email.toLowerCase() !== ADMIN_CREDENTIALS.email.toLowerCase()) {
        window.location.replace('login.html');
        return;
    }

    // Reveal protected admin body
    const bodyEl = document.getElementById('adminBodyGuard');
    if (bodyEl) bodyEl.style.display = 'block';

    // Logout
    document.getElementById('adminLogoutBtn')?.addEventListener('click', () => {
        clearSession();
        window.location.href = 'login.html';
    });

    // Mobile Admin Sidebar
    const adminSidebar = document.getElementById('adminSidebar');
    const adminBackdrop = document.getElementById('adminBackdrop');
    document.getElementById('openAdminSidebarBtn')?.addEventListener('click', () => {
        adminSidebar?.classList.add('open');
        adminBackdrop?.classList.add('open');
    });
    document.getElementById('closeAdminSidebarBtn')?.addEventListener('click', () => {
        adminSidebar?.classList.remove('open');
        adminBackdrop?.classList.remove('open');
    });
    adminBackdrop?.addEventListener('click', () => {
        adminSidebar?.classList.remove('open');
        adminBackdrop?.classList.remove('open');
    });

    // Section navigation
    const sectionMeta = {
        dashboard: { title: 'Umumiy Statistika', sub: 'AURA WEAR do\'konining joriy ko\'rsatkichlari va faolligi' },
        products: { title: 'Mahsulotlar Boshqaruvi', sub: 'Kiyim-kechak qo\'shish, tahrirlash va o\'chirish (CRUD)' },
        orders: { title: 'Buyurtmalar Boshqaruvi', sub: 'Mijoz buyurtmalari va yetkazib berish holatlari' },
        promos: { title: 'Promokodlar va Aksiyalar', sub: 'Faol chegirma kodlari ro\'yxati' },
        settings: { title: 'Tizim Sozlamalari', sub: 'Ma\'lumotlar bazasini tiklash va boshqarish' }
    };

    function switchAdminSection(secKey) {
        document.querySelectorAll('.admin-nav-link[data-admin-section]').forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.adminSection === secKey);
        });
        document.querySelectorAll('.admin-section').forEach((sec) => {
            sec.classList.toggle('active', sec.id === `section-${secKey}`);
        });
        const meta = sectionMeta[secKey];
        if (meta) {
            const tEl = document.getElementById('adminSectionTitle');
            const sEl = document.getElementById('adminSectionSubtitle');
            if (tEl) tEl.textContent = meta.title;
            if (sEl) sEl.textContent = meta.sub;
        }
        adminSidebar?.classList.remove('open');
        adminBackdrop?.classList.remove('open');
    }

    document.querySelectorAll('.admin-nav-link[data-admin-section]').forEach((btn) => {
        btn.addEventListener('click', () => switchAdminSection(btn.dataset.adminSection));
    });
    document.getElementById('jumpToOrdersBtn')?.addEventListener('click', () => switchAdminSection('orders'));

    // Product CRUD Modal
    const crudModal = document.getElementById('productCrudModal');
    const crudForm = document.getElementById('productCrudForm');

    function openProductCrudModal(editProduct = null) {
        const titleEl = document.getElementById('productCrudModalTitle');
        if (editProduct) {
            if (titleEl) titleEl.innerHTML = '<i class="fa-solid fa-pen-to-square"></i> Mahsulotni tahrirlash';
            document.getElementById('crudProductId').value = editProduct.id;
            document.getElementById('crudTitle').value = editProduct.title;
            document.getElementById('crudBrand').value = editProduct.brand || 'AURA ATELIER';
            document.getElementById('crudCategory').value = editProduct.category;
            document.getElementById('crudPrice').value = editProduct.price;
            document.getElementById('crudOldPrice').value = editProduct.oldPrice || '';
            document.getElementById('crudImage').value = editProduct.image;
            document.getElementById('crudSizes').value = (editProduct.sizes || ['S', 'M', 'L', 'XL']).join(', ');
            document.getElementById('crudColors').value = (editProduct.colors || ['Qora', 'Oq']).join(', ');
            document.getElementById('crudBadge').value = editProduct.badge || '';
            document.getElementById('crudMaterial').value = editProduct.material || '100% Yuqori sifatli mato';
            document.getElementById('crudDesc').value = editProduct.description || '';
        } else {
            if (titleEl) titleEl.innerHTML = '<i class="fa-solid fa-plus-circle"></i> Yangi mahsulot qo\'shish';
            crudForm?.reset();
            document.getElementById('crudProductId').value = '';
            document.getElementById('crudBrand').value = 'AURA ATELIER';
            document.getElementById('crudSizes').value = 'S, M, L, XL';
            document.getElementById('crudColors').value = 'Qora, Kulrang';
        }
        crudModal?.classList.add('open');
    }

    document.getElementById('openAddProductModalBtn')?.addEventListener('click', () => openProductCrudModal(null));
    document.getElementById('topAddProductBtn')?.addEventListener('click', () => {
        switchAdminSection('products');
        openProductCrudModal(null);
    });
    document.getElementById('closeProductCrudModal')?.addEventListener('click', () => crudModal?.classList.remove('open'));
    document.getElementById('cancelProductCrudBtn')?.addEventListener('click', () => crudModal?.classList.remove('open'));

    // Preset image chips in modal
    document.querySelectorAll('.mini-img-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
            const imgInp = document.getElementById('crudImage');
            if (imgInp) imgInp.value = chip.dataset.img;
        });
    });

    // Save Product (Create or Update)
    if (crudForm) {
        crudForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const existingId = document.getElementById('crudProductId')?.value;
            const title = document.getElementById('crudTitle')?.value.trim();
            const brand = document.getElementById('crudBrand')?.value.trim() || 'AURA ATELIER';
            const category = document.getElementById('crudCategory')?.value || 'erkaklar';
            const price = Number(document.getElementById('crudPrice')?.value) || 0;
            const oldPrice = Number(document.getElementById('crudOldPrice')?.value) || 0;
            const image = document.getElementById('crudImage')?.value.trim();
            const sizes = (document.getElementById('crudSizes')?.value || 'S,M,L,XL')
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean);
            const colors = (document.getElementById('crudColors')?.value || 'Qora')
                .split(',')
                .map((c) => c.trim())
                .filter(Boolean);
            const badge = document.getElementById('crudBadge')?.value || '';
            const material = document.getElementById('crudMaterial')?.value.trim() || '100% Yuqori sifatli mato';
            const description = document.getElementById('crudDesc')?.value.trim();

            if (!title || price <= 0 || !image) {
                showToast('Majburiy maydonlarni to\'g\'ri to\'ldiring', 'error');
                return;
            }

            const products = getProducts();

            if (existingId) {
                const idx = products.findIndex((p) => p.id === existingId);
                if (idx > -1) {
                    products[idx] = {
                        ...products[idx],
                        title,
                        brand,
                        category,
                        price,
                        oldPrice,
                        image,
                        gallery: [image],
                        sizes,
                        colors,
                        badge,
                        isNew: badge === 'NEW',
                        isSale: badge === 'SALE' || oldPrice > price,
                        material,
                        description
                    };
                    showToast(`"${title}" mahsuloti yangilandi!`);
                }
            } else {
                const newProd = {
                    id: 'aw-' + Math.floor(200 + Math.random() * 800),
                    title,
                    brand,
                    category,
                    type: 'umumiy',
                    price,
                    oldPrice,
                    badge,
                    isNew: badge === 'NEW',
                    isSale: badge === 'SALE' || oldPrice > price,
                    rating: 4.9,
                    reviewsCount: 1,
                    inStock: true,
                    image,
                    gallery: [image],
                    sizes,
                    colors,
                    material,
                    description
                };
                products.unshift(newProd);
                showToast(`Yangi "${title}" mahsuloti katalogga qo'shildi!`);
            }

            saveProducts(products);
            crudModal?.classList.remove('open');
            renderAdminDashboard();
        });
    }

    window.editAdminProduct = function (id) {
        const prod = getProducts().find((p) => p.id === id);
        if (prod) openProductCrudModal(prod);
    };

    window.deleteAdminProduct = function (id) {
        const products = getProducts();
        const target = products.find((p) => p.id === id);
        if (!target) return;
        const filtered = products.filter((p) => p.id !== id);
        saveProducts(filtered);
        showToast(`"${target.title}" o'chirildi`);
        renderAdminDashboard();
    };

    window.updateOrderStatus = function (orderId, newStatus) {
        const orders = getOrders();
        const idx = orders.findIndex((o) => o.id === orderId);
        if (idx > -1) {
            orders[idx].status = newStatus;
            saveOrders(orders);
            showToast(`Buyurtma #${orderId} holati "${newStatus}" ga o'zgartirildi`);
            renderAdminDashboard();
        }
    };

    // Search & filter listeners in Admin
    document.getElementById('adminProductSearch')?.addEventListener('input', renderAdminProductsTable);
    document.getElementById('adminCategoryFilter')?.addEventListener('change', renderAdminProductsTable);
    document.getElementById('adminOrderStatusFilter')?.addEventListener('change', renderAdminOrdersTable);

    // Reset & Clear buttons in Settings
    document.getElementById('resetDefaultProductsBtn')?.addEventListener('click', () => {
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(DEFAULT_PRODUCTS));
        showToast('Standart mahsulotlar bazasi tiklandi!');
        renderAdminDashboard();
    });

    document.getElementById('clearOrdersHistoryBtn')?.addEventListener('click', () => {
        localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify([]));
        showToast('Buyurtmalar tarixi tozalandi');
        renderAdminDashboard();
    });

    renderAdminDashboard();
}

function renderAdminDashboard() {
    const products = getProducts();
    const orders = getOrders();

    const totalRevenue = orders
        .filter((o) => o.status !== 'Bekor qilindi')
        .reduce((sum, o) => sum + (Number(o.total) || 0), 0);
    const saleCount = products.filter((p) => p.isSale || p.badge === 'SALE' || (p.oldPrice && p.oldPrice > p.price)).length;

    const setT = (id, v) => {
        const el = document.getElementById(id);
        if (el) el.textContent = v;
    };

    setT('kpiTotalRevenue', formatPrice(totalRevenue));
    setT('kpiTotalOrders', orders.length);
    setT('kpiTotalProducts', products.length);
    setT('kpiSaleProducts', saleCount);
    setT('sidebarProductsCount', products.length);
    setT('sidebarOrdersCount', orders.length);

    // Category bars
    const barsEl = document.getElementById('adminCategoryBars');
    if (barsEl) {
        const cats = [
            { key: 'erkaklar', label: 'Erkaklar kiyimi' },
            { key: 'ayollar', label: 'Ayollar kiyimi' },
            { key: 'poyabzal', label: 'Poyabzallar' },
            { key: 'aksessuarlar', label: 'Aksessuarlar' }
        ];
        const total = Math.max(1, products.length);
        barsEl.innerHTML = cats
            .map((c) => {
                const cnt = products.filter((p) => p.category === c.key).length;
                const pct = Math.round((cnt / total) * 100);
                return `
                <div style="margin-bottom:16px;">
                    <div style="display:flex;justify-content:space-between;font-size:0.88rem;margin-bottom:6px;">
                        <strong>${c.label}</strong>
                        <span>${cnt} ta (${pct}%)</span>
                    </div>
                    <div class="progress-track">
                        <div class="progress-fill" style="width:${pct}%;"></div>
                    </div>
                </div>
            `;
            })
            .join('');
    }

    // Recent orders mini list
    const recentEl = document.getElementById('adminRecentOrdersList');
    if (recentEl) {
        if (orders.length === 0) {
            recentEl.innerHTML = `<p class="text-muted">Hozircha buyurtmalar yo'q.</p>`;
        } else {
            recentEl.innerHTML = orders
                .slice(0, 4)
                .map(
                    (o) => `
                <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--border-color);font-size:0.88rem;">
                    <div>
                        <strong>#${o.id}</strong> • <span>${o.customerName}</span>
                        <small style="display:block;color:var(--text-muted);">${o.date}</small>
                    </div>
                    <div style="text-align:right;">
                        <strong style="color:var(--primary);display:block;">${formatPrice(o.total)}</strong>
                        <span style="font-size:0.76rem;color:var(--success);font-weight:700;">${o.status}</span>
                    </div>
                </div>
            `
                )
                .join('');
        }
    }

    renderAdminProductsTable();
    renderAdminOrdersTable();
}

function renderAdminProductsTable() {
    const tbody = document.getElementById('adminProductsTbody');
    if (!tbody) return;

    const q = (document.getElementById('adminProductSearch')?.value || '').trim().toLowerCase();
    const catFilter = document.getElementById('adminCategoryFilter')?.value || 'all';

    const filtered = getProducts().filter((p) => {
        if (catFilter !== 'all' && p.category !== catFilter) return false;
        if (q && !`${p.title} ${p.brand}`.toLowerCase().includes(q)) return false;
        return true;
    });

    tbody.innerHTML = filtered
        .map(
            (p) => `
        <tr>
            <td><img src="${p.image}" alt="${p.title}" class="admin-prod-thumb"></td>
            <td>
                <strong>${p.title}</strong>
                <small style="display:block;color:var(--text-muted);">${p.brand || 'AURA'}</small>
            </td>
            <td style="text-transform:capitalize;">${p.category}</td>
            <td><strong>${formatPrice(p.price)}</strong></td>
            <td>${p.badge ? `<span class="badge-new">${p.badge}</span>` : '<span class="text-muted">—</span>'}</td>
            <td><i class="fa-solid fa-star text-warning"></i> ${p.rating || 4.8}</td>
            <td class="text-right">
                <button type="button" class="btn btn-outline btn-sm" onclick="editAdminProduct('${p.id}')" title="Tahrirlash">
                    <i class="fa-solid fa-pen"></i>
                </button>
                <button type="button" class="btn btn-danger-soft btn-sm" onclick="deleteAdminProduct('${p.id}')" title="O'chirish">
                    <i class="fa-regular fa-trash-can"></i>
                </button>
            </td>
        </tr>
    `
        )
        .join('');
}

function renderAdminOrdersTable() {
    const tbody = document.getElementById('adminOrdersTbody');
    if (!tbody) return;

    const statusFilter = document.getElementById('adminOrderStatusFilter')?.value || 'all';
    const orders = getOrders().filter((o) => statusFilter === 'all' || o.status === statusFilter);

    if (orders.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:28px;color:var(--text-muted);">Buyurtmalar topilmadi</td></tr>`;
        return;
    }

    const statuses = ['Yangi', 'Tayyorlanmoqda', 'Yetkazilmoqda', 'Yetkazildi', 'Bekor qilindi'];

    tbody.innerHTML = orders
        .map(
            (o) => `
        <tr>
            <td><strong>#${o.id}</strong><small style="display:block;color:var(--text-muted);">${o.date}</small></td>
            <td><strong>${o.customerName}</strong><small style="display:block;color:var(--text-muted);">${o.phone}</small></td>
            <td><span>${o.region}</span><small style="display:block;color:var(--text-muted);">${o.address}</small></td>
            <td>${o.itemsCount || 1} dona</td>
            <td><strong style="color:var(--primary);">${formatPrice(o.total)}</strong></td>
            <td><span class="status-badge status-active" style="margin-top:0;">${o.status}</span></td>
            <td class="text-right">
                <select class="form-select admin-select-sm" onchange="updateOrderStatus('${o.id}', this.value)">
                    ${statuses.map((st) => `<option value="${st}" ${o.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                </select>
            </td>
        </tr>
    `
        )
        .join('');
}

// ==================== 15. APPLICATION BOOTSTRAP ====================
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initGlobalNavigationAndDrawers();
    updateHeaderBadges();
    renderCartDrawer();
    renderWishlistDrawer();

    initHomePage();
    initCatalogPage();
    initProductDetailPage();
    initCartPage();
    initCheckoutPage();
    initLoginPage();
    initAdminPage();
});