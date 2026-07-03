(function() {
    'use strict';

    const DB = {
        get(key, def) {
            try { const d = localStorage.getItem('dentino_' + key); return d ? JSON.parse(d) : def; }
            catch { return def; }
        },
        set(key, val) { localStorage.setItem('dentino_' + key, JSON.stringify(val)); },
    };

    const els = {
        tabs: document.querySelectorAll('.dc-tab'),
        forms: document.querySelectorAll('.dc-form'),
        tabLinks: document.querySelectorAll('[data-switch]'),
        loginBtn: document.getElementById('dcLoginBtn'),
        signupBtn: document.getElementById('dcSignupBtn'),
        toast: document.getElementById('dcToast'),
        toastMsg: document.getElementById('dcToastMsg'),
        toastIcon: document.getElementById('dcToastIcon'),
        loginSuccess: document.getElementById('dcLoginSuccess'),
        signupSuccess: document.getElementById('dcSignupSuccess'),
        loginForm: document.getElementById('dcLoginForm'),
        signupForm: document.getElementById('dcSignupForm'),
    };

    const loginInputs = {
        email: document.getElementById('dcLoginEmail'),
        password: document.getElementById('dcLoginPassword'),
        remember: document.getElementById('dcRemember'),
    };

    const signupInputs = {
        name: document.getElementById('dcSignupName'),
        email: document.getElementById('dcSignupEmail'),
        password: document.getElementById('dcSignupPassword'),
        confirm: document.getElementById('dcSignupConfirm'),
        agree: document.getElementById('dcAgree'),
    };

    /* ── Tab Switching ── */
    function switchTab(tab) {
        els.tabs.forEach(t => t.classList.remove('active'));
        els.forms.forEach(f => f.classList.remove('active'));
        const activeTab = document.querySelector(`.dc-tab[data-tab="${tab}"]`);
        const activeForm = document.getElementById(`dcForm${tab}`);
        if (activeTab) activeTab.classList.add('active');
        if (activeForm) activeForm.classList.add('active');
        clearErrors();
    }

    els.tabs.forEach(tab => {
        tab.addEventListener('click', () => switchTab(tab.dataset.tab));
    });

    els.tabLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            switchTab(link.dataset.switch);
        });
    });

    /* ── Password Toggle ── */
    document.querySelectorAll('.dc-toggle-pw').forEach(btn => {
        btn.addEventListener('click', function() {
            const input = this.parentElement.querySelector('input');
            const icon = this.querySelector('i');
            if (input.type === 'password') {
                input.type = 'text';
                icon.className = 'fas fa-eye-slash';
            } else {
                input.type = 'password';
                icon.className = 'fas fa-eye';
            }
        });
    });

    /* ── Toast ── */
    let toastTimer;

    function showToast(msg, type) {
        els.toast.className = 'dc-toast ' + type;
        els.toastMsg.textContent = msg;
        els.toastIcon.className = type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle';
        els.toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => els.toast.classList.remove('show'), 3500);
    }

    /* ── Field Errors ── */
    function setError(input, msg) {
        const wrapper = input.closest('.dc-input-wrapper');
        const errorEl = wrapper.parentElement.querySelector('.dc-field-error');
        wrapper.classList.add('error');
        if (errorEl) {
            errorEl.textContent = msg;
            errorEl.classList.add('show');
        }
    }

    function clearError(input) {
        const wrapper = input.closest('.dc-input-wrapper');
        const errorEl = wrapper.parentElement.querySelector('.dc-field-error');
        wrapper.classList.remove('error');
        if (errorEl) {
            errorEl.textContent = '';
            errorEl.classList.remove('show');
        }
    }

    function clearErrors() {
        document.querySelectorAll('.dc-input-wrapper.error').forEach(w => w.classList.remove('error'));
        document.querySelectorAll('.dc-field-error.show').forEach(e => e.classList.remove('show'));
    }

    document.querySelectorAll('.dc-input-wrapper input').forEach(input => {
        input.addEventListener('input', () => clearError(input));
    });

    /* ── LOGIN ── */
    els.loginBtn.addEventListener('click', function(e) {
        e.preventDefault();
        if (this.classList.contains('loading')) return;

        clearErrors();
        let valid = true;

        const email = loginInputs.email.value.trim();
        const password = loginInputs.password.value;

        if (!email) { setError(loginInputs.email, 'Email is required'); valid = false; }
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError(loginInputs.email, 'Invalid email address'); valid = false; }

        if (!password) { setError(loginInputs.password, 'Password is required'); valid = false; }
        else if (password.length < 6) { setError(loginInputs.password, 'Password must be at least 6 characters'); valid = false; }

        if (!valid) return;

        this.classList.add('loading');

        setTimeout(() => {
            const settings = DB.get('settings', {});
            const users = settings.users || [];
            const user = users.find(u => u.email === email && u.password === password);

            if (user) {
                const session = {
                    userId: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    loggedInAt: Date.now(),
                    remember: loginInputs.remember.checked,
                };
                localStorage.setItem('dentino_session', JSON.stringify(session));
                showToast('Welcome back, ' + user.name + '!', 'success');
                setTimeout(() => { window.location.href = 'dashboard.html'; }, 800);
            } else {
                this.classList.remove('loading');
                setError(loginInputs.email, 'Invalid email or password');
                showToast('Invalid email or password', 'error');
            }
        }, 1200);
    });

    /* ── SIGNUP ── */
    els.signupBtn.addEventListener('click', function(e) {
        e.preventDefault();
        if (this.classList.contains('loading')) return;

        clearErrors();
        let valid = true;

        const name = signupInputs.name.value.trim();
        const email = signupInputs.email.value.trim();
        const password = signupInputs.password.value;
        const confirm = signupInputs.confirm.value;

        if (!name) { setError(signupInputs.name, 'Full name is required'); valid = false; }
        else if (name.length < 2) { setError(signupInputs.name, 'Name must be at least 2 characters'); valid = false; }

        if (!email) { setError(signupInputs.email, 'Email is required'); valid = false; }
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError(signupInputs.email, 'Invalid email address'); valid = false; }

        if (!password) { setError(signupInputs.password, 'Password is required'); valid = false; }
        else if (password.length < 6) { setError(signupInputs.password, 'Minimum 6 characters'); valid = false; }

        if (!confirm) { setError(signupInputs.confirm, 'Please confirm your password'); valid = false; }
        else if (password !== confirm) { setError(signupInputs.confirm, 'Passwords do not match'); valid = false; }

        if (!signupInputs.agree.checked) {
            showToast('Please agree to the Terms of Service', 'error');
            valid = false;
        }

        if (!valid) return;

        const settings = DB.get('settings', {});
        const users = settings.users || [];
        if (users.some(u => u.email === email)) {
            setError(signupInputs.email, 'Email already registered');
            showToast('Email already registered', 'error');
            return;
        }

        this.classList.add('loading');

        setTimeout(() => {
            const nextId = (users.length > 0 ? Math.max(...users.map(u => u.id)) : 0) + 1;
            users.push({
                id: nextId,
                name,
                email,
                role: 'editor',
                password,
            });
            settings.users = users;
            DB.set('settings', settings);

            this.classList.remove('loading');
            els.signupForm.style.display = 'none';
            els.signupSuccess.classList.add('show');

            setTimeout(() => {
                els.signupSuccess.classList.remove('show');
                els.signupForm.style.display = 'block';
                signupInputs.name.value = '';
                signupInputs.email.value = '';
                signupInputs.password.value = '';
                signupInputs.confirm.value = '';
                signupInputs.agree.checked = false;
                switchTab('Login');
            }, 3000);
        }, 1000);
    });

    /* ── Enter Key Support ── */
    loginInputs.password.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') els.loginBtn.click();
    });

    signupInputs.confirm.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') els.signupBtn.click();
    });

    /* ── Auto-redirect if already logged in ── */
    const session = localStorage.getItem('dentino_session');
    if (session) {
        try {
            const s = JSON.parse(session);
            if (s.remember || (Date.now() - s.loggedInAt < 3600000)) {
                window.location.href = 'dashboard.html';
            }
        } catch {}
    }

})();
