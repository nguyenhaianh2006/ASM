const auth = {
    currentUser: null,
    
    init() {
        const user = localStorage.getItem('luxury_currentUser');
        if (user) {
            this.currentUser = JSON.parse(user);
        }
        this.updateAuthUI();
    },

    register(fullname, username, password) {
        const users = JSON.parse(localStorage.getItem('luxury_users')) || [];
        
        if (users.find(u => u.username === username)) {
            return { success: false, message: 'Tên đăng nhập đã tồn tại!' };
        }

        const newUser = { id: Date.now().toString(), fullname, username, password };
        users.push(newUser);
        localStorage.setItem('luxury_users', JSON.stringify(users));
        
        // Auto login after register
        this.login(username, password);
        return { success: true };
    },

    login(username, password) {
        const users = JSON.parse(localStorage.getItem('luxury_users')) || [];
        const user = users.find(u => u.username === username && u.password === password);
        
        if (user) {
            // Don't save password in session
            const sessionUser = { id: user.id, fullname: user.fullname, username: user.username };
            this.currentUser = sessionUser;
            localStorage.setItem('luxury_currentUser', JSON.stringify(sessionUser));
            
            this.updateAuthUI();
            
            // Dispatch event for other modules
            document.dispatchEvent(new CustomEvent('auth:login', { detail: sessionUser }));
            return { success: true };
        }
        
        return { success: false, message: 'Tên đăng nhập hoặc mật khẩu không chính xác!' };
    },

    logout() {
        this.currentUser = null;
        localStorage.removeItem('luxury_currentUser');
        this.updateAuthUI();
        document.dispatchEvent(new Event('auth:logout'));
    },

    updateAuthUI() {
        const userBtn = document.getElementById('nav-user');
        const logoutBtn = document.getElementById('nav-logout');
        const userNameDisplay = document.getElementById('user-display-name');
        
        if (this.currentUser) {
            // Logged in
            userNameDisplay.textContent = this.currentUser.fullname;
            userNameDisplay.style.display = 'inline';
            userBtn.querySelector('i').style.display = 'none'; // hide icon
            userBtn.onclick = null; // disable going to login
            logoutBtn.classList.remove('hidden');
        } else {
            // Not logged in
            userNameDisplay.textContent = '';
            userNameDisplay.style.display = 'none';
            userBtn.querySelector('i').style.display = 'inline'; // show icon
            userBtn.onclick = () => app.switchView('login');
            logoutBtn.classList.add('hidden');
        }
    },
    
    requireAuth(callback) {
        if (this.currentUser) {
            callback();
        } else {
            app.showToast('Vui lòng đăng nhập để thực hiện chức năng này', 'error');
            app.switchView('login');
        }
    }
};
