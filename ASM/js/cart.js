const cart = {
    items: [],
    
    init() {
        document.addEventListener('auth:login', () => this.loadCart());
        document.addEventListener('auth:logout', () => {
            this.items = [];
            this.updateCartUI();
        });
        
        if (auth.currentUser) {
            this.loadCart();
        }
    },

    getCartKey() {
        return auth.currentUser ? `luxury_cart_${auth.currentUser.id}` : null;
    },

    loadCart() {
        const key = this.getCartKey();
        if (key) {
            this.items = JSON.parse(localStorage.getItem(key)) || [];
            this.updateCartUI();
        }
    },

    saveCart() {
        const key = this.getCartKey();
        if (key) {
            localStorage.setItem(key, JSON.stringify(this.items));
            this.updateCartUI();
        }
    },

    addItem(productId) {
        auth.requireAuth(() => {
            const product = products.find(p => p.id === productId);
            if (!product) return;

            const existingItem = this.items.find(item => item.id === productId);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                this.items.push({ ...product, quantity: 1 });
            }

            this.saveCart();
            app.showToast(`Đã thêm ${product.name} vào giỏ hàng`);
        });
    },

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = parseInt(quantity);
            if (item.quantity <= 0) {
                this.removeItem(productId);
            } else {
                this.saveCart();
            }
        }
    },

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
    },

    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    },

    updateCartUI() {
        // Update badge
        const badge = document.getElementById('cart-badge');
        const count = this.items.reduce((sum, item) => sum + item.quantity, 0);
        
        badge.textContent = count;
        if (count > 0) {
            badge.classList.remove('hidden');
        } else {
            badge.classList.add('hidden');
        }

        // Render Cart View if active
        if (document.getElementById('view-cart').classList.contains('active')) {
            this.renderCartView();
        }
    },

    renderCartView() {
        const container = document.getElementById('cart-items-container');
        
        if (this.items.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-shopping-cart"></i>
                    <p>Giỏ hàng của bạn đang trống</p>
                    <button class="btn btn-outline" style="margin-top: 20px" onclick="app.switchView('products')">Tiếp tục mua sắm</button>
                </div>
            `;
            document.getElementById('cart-subtotal').textContent = '0 ₫';
            document.getElementById('cart-total').textContent = '0 ₫';
            document.getElementById('checkout-btn').disabled = true;
            return;
        }

        container.innerHTML = this.items.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img" onclick="app.showProductDetail('${item.id}')">
                <div class="cart-item-info">
                    <h4 class="cart-item-title" onclick="app.showProductDetail('${item.id}')">${item.name}</h4>
                    <span class="product-brand">${item.brand}</span>
                    <div class="cart-item-price">${formatPrice(item.price)}</div>
                </div>
                <div class="cart-item-qty">
                    <button class="qty-btn" onclick="cart.updateQuantity('${item.id}', ${item.quantity - 1})">-</button>
                    <input type="number" class="qty-input" value="${item.quantity}" min="1" onchange="cart.updateQuantity('${item.id}', this.value)">
                    <button class="qty-btn" onclick="cart.updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
                </div>
                <button class="cart-item-remove" onclick="cart.removeItem('${item.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');

        const total = formatPrice(this.getTotal());
        document.getElementById('cart-subtotal').textContent = total;
        document.getElementById('cart-total').textContent = total;
        document.getElementById('checkout-btn').disabled = false;
    }
};
