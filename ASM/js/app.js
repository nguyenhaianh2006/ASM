const app = {
    currentView: 'home',

    init() {
        // Init sub-modules
        auth.init();
        favorites.init();
        cart.init();
        chatbot.init();

        this.bindEvents();
        this.renderFeaturedProducts();

        if (!products || products.length === 0) {
            console.error("Products data not loaded");
        }

        // Start auth slideshow
        setInterval(() => {
            const slides = document.querySelectorAll('.auth-slide');
            if (slides.length === 0) return;
            let activeIdx = 0;
            slides.forEach((s, idx) => {
                if (s.classList.contains('active')) activeIdx = idx;
                s.classList.remove('active');
            });
            const nextIdx = (activeIdx + 1) % slides.length;
            slides[nextIdx].classList.add('active');
        }, 5000);
    },

    bindEvents() {
        // Mobile Menu Toggle
        const hamburgerBtn = document.getElementById('hamburger-btn');
        const navLinks = document.querySelector('.nav-links');
        if (hamburgerBtn) {
            hamburgerBtn.addEventListener('click', () => {
                hamburgerBtn.classList.toggle('active');
                navLinks.classList.toggle('active');
            });
        }

        // Mobile Dropdown toggles
        document.querySelectorAll('.dropdown-trigger, .contact-trigger').forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                if (window.innerWidth <= 768) {
                    const isLinkClick = e.target.tagName.toLowerCase() === 'a' || e.target.closest('a');
                    if (!isLinkClick) {
                        e.preventDefault();
                        trigger.classList.toggle('active');
                    }
                }
            });
        });

        // Navigation clicks
        document.querySelectorAll('.nav-link[data-view], .icon-btn[data-view]').forEach(el => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                const view = el.getAttribute('data-view');
                if (!view) return;
                
                // Đóng menu di động khi nhấn link
                if (window.innerWidth <= 768 && navLinks.classList.contains('active')) {
                    hamburgerBtn.classList.remove('active');
                    navLinks.classList.remove('active');
                    document.querySelectorAll('.dropdown-trigger.active, .contact-trigger.active').forEach(t => t.classList.remove('active'));
                }

                if (view === 'cart' || view === 'favorites') {
                    auth.requireAuth(() => this.switchView(view));
                } else if (view === 'login' && auth.currentUser) {
                    // Do nothing or handle profile
                } else {
                    this.switchView(view);
                }
            });
        });

        // Logout
        document.getElementById('nav-logout').addEventListener('click', () => {
            auth.logout();
            this.switchView('home');
            this.showToast('Đã đăng xuất thành công');
        });

        // Search
        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const query = searchInput.value.trim().toLowerCase();
                if (query) {
                    this.switchView('products');
                    this.renderAllProducts(query);
                } else {
                    this.renderAllProducts();
                }
            }
        });

        // Search Icon click
        document.querySelector('.search-bar i').addEventListener('click', () => {
            const query = searchInput.value.trim().toLowerCase();
            this.switchView('products');
            this.renderAllProducts(query);
        });

        // Login Form
        document.getElementById('login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const user = document.getElementById('login-username').value;
            const pass = document.getElementById('login-password').value;

            const result = auth.login(user, pass);
            if (result.success) {
                this.switchView('home');
                this.showToast('Đăng nhập thành công');
                document.getElementById('login-form').reset();
                document.getElementById('login-error').textContent = '';
            } else {
                document.getElementById('login-error').textContent = result.message;
            }
        });

        // Register Form
        document.getElementById('register-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('reg-fullname').value;
            const user = document.getElementById('reg-username').value;
            const pass = document.getElementById('reg-password').value;

            const result = auth.register(name, user, pass);
            if (result.success) {
                this.switchView('home');
                this.showToast('Đăng ký và đăng nhập thành công');
                document.getElementById('register-form').reset();
                document.getElementById('reg-error').textContent = '';
            } else {
                document.getElementById('reg-error').textContent = result.message;
            }
        });

        // Checkout logic
        document.getElementById('checkout-btn').addEventListener('click', () => {
            if (cart.items.length > 0) {
                this.showToast('Tính năng thanh toán đang được phát triển', 'info');
            }
        });

        // Logo click
        document.querySelector('.logo').addEventListener('click', () => {
            this.switchView('home');
        });

        // Scroll Top
        const scrollTopBtn = document.getElementById('scroll-top-btn');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollTopBtn.classList.add('show');
            } else {
                scrollTopBtn.classList.remove('show');
            }
        });
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        // Newsletter
        const newsletterForm = document.getElementById('newsletter-form');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = newsletterForm.querySelector('input').value;
                if (email) {
                    newsletterForm.reset();
                    this.showToast('Cảm ơn bạn đã đăng ký bản tin!');
                }
            });
        }
    },

    switchView(viewName) {
        // Hide all views
        document.querySelectorAll('.view-section').forEach(section => {
            section.classList.remove('active');
            setTimeout(() => {
                if (!section.classList.contains('active')) section.classList.add('hidden');
            }, 300); // match transition
        });

        // Show target view
        const targetSection = document.getElementById(`view-${viewName}`);
        targetSection.classList.remove('hidden');
        // trigger reflow
        void targetSection.offsetWidth;
        targetSection.classList.add('active');

        // Handle navbar visibility
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (viewName === 'login') {
                navbar.classList.add('hidden');
            } else {
                navbar.classList.remove('hidden');
            }
        }

        // Update Nav links (only desktop texts)
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-view') === viewName) {
                link.classList.add('active');
            }
        });

        this.currentView = viewName;

        // View specific logic
        if (viewName === 'products') {
            this.renderAllProducts(document.getElementById('searchInput').value.trim().toLowerCase());
        } else if (viewName === 'cart') {
            cart.renderCartView();
        } else if (viewName === 'favorites') {
            favorites.renderFavoritesView();
        }

        window.scrollTo(0, 0);
    },

    toggleAuth(type, event) {
        if (event) event.preventDefault();
        const loginBox = document.getElementById('login-box');
        const regBox = document.getElementById('register-box');

        document.getElementById('login-error').textContent = '';
        document.getElementById('reg-error').textContent = '';

        if (type === 'register') {
            loginBox.classList.add('hidden');
            regBox.classList.remove('hidden');
        } else {
            regBox.classList.add('hidden');
            loginBox.classList.remove('hidden');
        }
    },

    renderProductCard(product) {
        const isFav = favorites.isFavorite(product.id);
        const favClass = isFav ? 'active' : '';
        const favIcon = isFav ? 'fas fa-heart' : 'far fa-heart';
        const favText = isFav ? 'Đã Yêu Thích' : 'Yêu Thích';

        return `
            <div class="product-card">
                <div class="product-img-container" onclick="app.showProductDetail('${product.id}')">
                    <img src="${product.image}" alt="${product.name}" class="product-img">
                    <div class="product-actions">
                        <button class="btn-icon ${favClass}" onclick="event.stopPropagation(); favorites.toggleFavorite('${product.id}')">
                            <i class="${favIcon}"></i>
                        </button>
                    </div>
                </div>
                
                <div class="product-info">
                    <div>
                        <div class="product-brand">${product.brand}</div>
                        <h3 class="product-title" onclick="app.showProductDetail('${product.id}')">${product.name}</h3>
                        <div class="product-price">${formatPrice(product.price)}</div>
                    </div>
                    <div class="product-bottom-actions">
                        <button class="btn-add-cart" onclick="cart.addItem('${product.id}')">Thêm Vào Giỏ</button>
                        <button class="btn-add-fav ${favClass}" onclick="favorites.toggleFavorite('${product.id}')">
                            <i class="${favIcon}"></i> ${favText}
                        </button>
                    </div>
                </div>
            </div>
        `;
    },

    renderFeaturedProducts() {
        const grid = document.getElementById('featured-grid');
        // Show 1 product from each top brand for variety
        const featuredBrands = ['Rolex', 'Patek Philippe', 'Audemars Piguet', 'Omega', 'Cartier', 'Hublot'];
        const featured = featuredBrands.map(brand => products.find(p => p.brand === brand)).filter(Boolean);
        grid.innerHTML = featured.map(p => this.renderProductCard(p)).join('');
    },

    renderAllProducts(query = '') {
        const grid = document.getElementById('all-products-grid');
        let filteredProducts = products;

        if (query) {
            filteredProducts = products.filter(p =>
                p.name.toLowerCase().includes(query) ||
                p.brand.toLowerCase().includes(query)
            );
        }

        if (filteredProducts.length === 0) {
            grid.innerHTML = `<div class="empty-state" style="grid-column: 1/-1">Không tìm thấy sản phẩm nào phù hợp với '${query}'.</div>`;
            return;
        }

        grid.innerHTML = filteredProducts.map(p => this.renderProductCard(p)).join('');
    },

    showProductDetail(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;

        const container = document.getElementById('product-detail-content');
        const isFav = favorites.isFavorite(product.id);
        const favClass = isFav ? 'btn-primary' : 'btn-outline';
        const favText = isFav ? 'Đã Yêu Thích' : 'Yêu Thích';
        const favIcon = isFav ? 'fas fa-heart' : 'far fa-heart';

        container.innerHTML = `
            <div class="detail-img-container">
                <img src="${product.image}" alt="${product.name}" class="detail-img">
            </div>
            <div class="detail-info">
                <div class="detail-brand">${product.brand}</div>
                <h2>${product.name}</h2>
                <div class="detail-price">${formatPrice(product.price)}</div>
                <p class="detail-desc">${product.description}</p>
                
                <div class="detail-actions">
                    <button class="btn btn-primary" onclick="cart.addItem('${product.id}')" style="flex: 2">
                        Thêm Vào Giỏ Hàng
                    </button>
                    <button class="btn ${favClass}" onclick="favorites.toggleFavorite('${product.id}'); app.showProductDetail('${product.id}')" style="flex: 1; display:flex; align-items:center; justify-content:center; gap: 8px">
                        <i class="${favIcon}"></i> <span class="fav-text-span">${favText}</span>
                    </button>
                </div>
            </div>
        `;

        this.switchView('detail');
    },

    filterByBrand(brand, event) {
        if (event) event.preventDefault();
        this.switchView('products');
        const grid = document.getElementById('all-products-grid');
        const header = document.querySelector('#view-products .page-header h2');

        if (brand === 'all') {
            header.textContent = 'Tất cả Sản phẩm';
            this.renderAllProducts();
        } else {
            header.textContent = `Sản phẩm ${brand}`;
            const filtered = products.filter(p => p.brand === brand);
            if (filtered.length === 0) {
                grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">Không tìm thấy sản phẩm nào từ ${brand}.</div>`;
            } else {
                grid.innerHTML = filtered.map(p => this.renderProductCard(p)).join('');
            }
        }
    },

    showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        const msg = document.getElementById('toast-message');

        msg.textContent = message;

        if (type === 'error') {
            toast.style.backgroundColor = 'var(--danger)';
            toast.style.color = 'white';
        } else if (type === 'info') {
            toast.style.backgroundColor = '#3498db';
            toast.style.color = 'white';
        } else {
            toast.style.backgroundColor = 'var(--primary-color)';
            toast.style.color = 'var(--bg-dark)';
        }

        toast.classList.remove('hidden');
        // trigger reflow for animation
        void toast.offsetWidth;
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                if (!toast.classList.contains('show')) {
                    toast.classList.add('hidden');
                }
            }, 400); // match transition
        }, 3000);
    }
};

document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
