const favorites = {
    items: [],

    init() {
        document.addEventListener('auth:login', () => this.loadFavorites());
        document.addEventListener('auth:logout', () => {
            this.items = [];
            this.updateFavoritesUI();
        });
        
        if (auth.currentUser) {
            this.loadFavorites();
        }
    },

    getFavKey() {
        return auth.currentUser ? `luxury_fav_${auth.currentUser.id}` : null;
    },

    loadFavorites() {
        const key = this.getFavKey();
        if (key) {
            this.items = JSON.parse(localStorage.getItem(key)) || [];
            this.updateFavoritesUI();
        }
    },

    saveFavorites() {
        const key = this.getFavKey();
        if (key) {
            localStorage.setItem(key, JSON.stringify(this.items));
            this.updateFavoritesUI();
        }
    },

    toggleFavorite(productId) {
        auth.requireAuth(() => {
            const index = this.items.indexOf(productId);
            if (index > -1) {
                this.items.splice(index, 1);
                app.showToast('Đã bỏ khỏi danh sách yêu thích');
            } else {
                this.items.push(productId);
                app.showToast('Đã thêm vào danh sách yêu thích');
            }
            this.saveFavorites();
            
            // Re-render product grids to update heart icons
            if (document.getElementById('view-home').classList.contains('active')) {
                app.renderFeaturedProducts();
            } else if (document.getElementById('view-products').classList.contains('active')) {
                app.renderAllProducts(document.getElementById('searchInput').value.trim().toLowerCase());
            } else if (document.getElementById('view-detail').classList.contains('active')) {
                // simple re-render of detail, actual update logic is handled in app.showProductDetail
            }
        });
    },

    isFavorite(productId) {
        return this.items.includes(productId);
    },

    updateFavoritesUI() {
        const badge = document.getElementById('fav-badge');
        const count = this.items.length;
        
        badge.textContent = count;
        if (count > 0) {
            badge.classList.remove('hidden');
        } else {
            badge.classList.add('hidden');
        }

        if (document.getElementById('view-favorites').classList.contains('active')) {
            this.renderFavoritesView();
        }
    },

    renderFavoritesView() {
        const container = document.getElementById('favorites-grid');
        
        if (this.items.length === 0) {
            container.innerHTML = `
                <div class="empty-state" style="grid-column: 1/-1">
                    <i class="far fa-heart"></i>
                    <p>Chưa có sản phẩm yêu thích nào</p>
                    <button class="btn btn-outline" style="margin-top: 20px" onclick="app.switchView('products')">Khám phá sản phẩm</button>
                </div>
            `;
            container.style.display = 'block';
            return;
        }

        container.style.display = 'grid';
        const favProducts = products.filter(p => this.items.includes(p.id));
        
        container.innerHTML = favProducts.map(product => app.renderProductCard(product)).join('');
    }
};
