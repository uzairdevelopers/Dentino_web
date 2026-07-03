/* ─── Data Store ─── */
const DB = {
    get(key, def = []) {
        try { const d = localStorage.getItem('dentino_' + key); return d ? JSON.parse(d) : def; }
        catch { return def; }
    },
    set(key, val) { localStorage.setItem('dentino_' + key, JSON.stringify(val)); },
};

/* ─── Seed Demo Data ─── */
(function seed() {
    if (!DB.get('_seeded')) {
        const now = Date.now();
        const daysAgo = (n) => now - n * 86400000;

        DB.set('appointments', [
            { id: 1, patient: 'Sarah Johnson', email: 'sarah@example.com', phone: '+1 234 567 890', service: 'Teeth Whitening', date: new Date(now).toISOString().slice(0,10), time: '10:00 AM', status: 'approved', amount: 350, createdAt: daysAgo(2) },
            { id: 2, patient: 'Michael Chen', email: 'michael@example.com', phone: '+1 234 567 891', service: 'Dental Implant', date: new Date(now + 86400000).toISOString().slice(0,10), time: '2:30 PM', status: 'pending', amount: 1200, createdAt: daysAgo(1) },
            { id: 3, patient: 'Emily Davis', email: 'emily@example.com', phone: '+1 234 567 892', service: 'Root Canal', date: new Date(now + 172800000).toISOString().slice(0,10), time: '11:15 AM', status: 'approved', amount: 800, createdAt: daysAgo(3) },
            { id: 4, patient: 'James Wilson', email: 'james@example.com', phone: '+1 234 567 893', service: 'Braces Consultation', date: new Date(now - 86400000).toISOString().slice(0,10), time: '9:00 AM', status: 'cancelled', amount: 150, createdAt: daysAgo(5) },
            { id: 5, patient: 'Olivia Brown', email: 'olivia@example.com', phone: '+1 234 567 894', service: 'Teeth Cleaning', date: new Date(now + 259200000).toISOString().slice(0,10), time: '3:45 PM', status: 'pending', amount: 200, createdAt: daysAgo(0) },
        ]);

        DB.set('invoices', [
            { id: 1, appointmentId: 1, patient: 'Sarah Johnson', amount: 350, paid: true, method: 'Credit Card', date: daysAgo(1), note: 'Full payment' },
            { id: 2, appointmentId: 3, patient: 'Emily Davis', amount: 800, paid: false, method: '', date: now, note: 'Pending insurance' },
        ]);

        DB.set('patients', [
            { id: 1, name: 'Sarah Johnson', email: 'sarah@example.com', phone: '+1 234 567 890', age: 29, gender: 'Female', lastVisit: daysAgo(1), totalVisits: 8, condition: 'Teeth Whitening' },
            { id: 2, name: 'Michael Chen', email: 'michael@example.com', phone: '+1 234 567 891', age: 35, gender: 'Male', lastVisit: daysAgo(0), totalVisits: 3, condition: 'Dental Implant' },
            { id: 3, name: 'Emily Davis', email: 'emily@example.com', phone: '+1 234 567 892', age: 42, gender: 'Female', lastVisit: daysAgo(3), totalVisits: 12, condition: 'Root Canal' },
            { id: 4, name: 'James Wilson', email: 'james@example.com', phone: '+1 234 567 893', age: 55, gender: 'Male', lastVisit: daysAgo(5), totalVisits: 6, condition: 'Braces' },
            { id: 5, name: 'Olivia Brown', email: 'olivia@example.com', phone: '+1 234 567 894', age: 24, gender: 'Female', lastVisit: daysAgo(0), totalVisits: 2, condition: 'Teeth Cleaning' },
        ]);

        DB.set('blogs', [
            { id: 1, title: '10 Tips for Healthy Teeth', author: 'Dr. Sarah', category: 'Oral Health', status: 'published', date: daysAgo(4), content: '<p>Taking care of your teeth is essential for overall health. Here are 10 expert tips...</p>' },
            { id: 2, title: 'Invisalign vs Braces', author: 'Dr. James', category: 'Orthodontics', status: 'draft', date: daysAgo(1), content: '<p>Comparing the two most popular orthodontic treatments...</p>' },
        ]);

        DB.set('contacts', [
            { id: 1, name: 'Robert Kim', email: 'robert@example.com', phone: '+1 234 567 895', message: 'Hi, I would like to schedule a consultation for dental implants. Please contact me.', date: daysAgo(0), read: false },
            { id: 2, name: 'Lisa Wang', email: 'lisa@example.com', phone: '+1 234 567 896', message: 'Do you offer payment plans for braces treatment? Looking for options for my teenager.', date: daysAgo(1), read: false },
            { id: 3, name: 'Carlos Mendez', email: 'carlos@example.com', phone: '+1 234 567 897', message: 'I have a toothache that has been bothering me for a few days. Can I get an emergency appointment?', date: daysAgo(4), read: true },
        ]);

        DB.set('inbox', [
            { id: 1, from: 'Sarah Johnson', email: 'sarah@example.com', subject: 'Appointment Reschedule', body: 'Hi, I need to reschedule my teeth whitening appointment next week. Is Thursday available? Thanks!', date: daysAgo(0), read: false },
            { id: 2, from: 'Michael Chen', email: 'michael@example.com', subject: 'Insurance Question', body: 'Hello, I wanted to check if my insurance covers the dental implant procedure. My provider is BlueCross. Regards, Michael', date: daysAgo(1), read: false },
            { id: 3, from: 'Emily Davis', email: 'emily@example.com', subject: 'Thank You', body: 'Thank you for the wonderful root canal treatment. The team was very professional and made me feel comfortable throughout.', date: daysAgo(3), read: true },
        ]);

        DB.set('trash', []);
        DB.set('_seeded', true);
        DB.set('settings', {
            clinicName: 'Dentino Dental Care',
            theme: 'default',
            primaryColor: '#1f53dd',
            twoFA: false,
            users: [
                { id: 1, name: 'Admin', email: 'admin@dentino.com', role: 'admin', password: 'admin123' },
                { id: 2, name: 'Dr. Sarah', email: 'sarah@dentino.com', role: 'doctor', password: 'doctor123' },
            ]
        });
        DB.set('_nextId', { appointment: 6, invoice: 3, patient: 6, blog: 3, inbox: 4, contacts: 4, trash: 1 });
    }
})();

function nextId(key) {
    const ids = DB.get('_nextId', { appointment: 1, invoice: 1, patient: 1, blog: 1, inbox: 1, contacts: 1, trash: 1 });
    const id = ids[key] || 1;
    ids[key] = id + 1;
    DB.set('_nextId', ids);
    return id;
}

function toast(msg, type = 'success') {
    const el = document.getElementById('dbToast');
    el.textContent = msg;
    el.className = 'db-toast ' + type;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 3000);
}

/* ─── Navigation ─── */
function navigateTo(page) {
    document.querySelectorAll('.db-page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.db-nav-item').forEach(n => n.classList.remove('active'));
    const target = document.getElementById('page-' + page);
    if (target) target.classList.add('active');
    const nav = document.querySelector(`.db-nav-item[data-page="${page}"]`);
    if (nav) nav.classList.add('active');

    const titles = { dashboard: 'Dashboard', appointments: 'Appointments', patients: 'Patients', earnings: 'Earnings', blog: 'Blog Posts', inbox: 'Inbox', trash: 'Trash', settings: 'Settings' };
    document.getElementById('pageTitle').textContent = titles[page] || 'Dashboard';

    if (page === 'dashboard') renderDashboard();
    if (page === 'appointments') renderAppointments();
    if (page === 'patients') renderPatients();
    if (page === 'earnings') renderEarnings();
    if (page === 'blog') renderBlog();
    if (page === 'inbox') renderInbox();
    if (page === 'trash') renderTrash();

    if (window.innerWidth <= 768) document.getElementById('dbSidebar').classList.remove('open');
}

/* ─── Appointment Modal ─── */
function openAppointmentModal(data) {
    const m = document.getElementById('appointmentModal');
    document.getElementById('apptId').value = data ? data.id : '';
    document.getElementById('apptPatient').value = data ? data.patient : '';
    document.getElementById('apptEmail').value = data ? data.email : '';
    document.getElementById('apptPhone').value = data ? data.phone : '';
    document.getElementById('apptService').value = data ? data.service : '';
    document.getElementById('apptDate').value = data ? data.date : '';
    document.getElementById('apptTime').value = data ? data.time : '';
    document.getElementById('apptAmount').value = data ? data.amount : '';
    document.getElementById('apptStatus').value = data ? data.status : 'pending';
    m.classList.add('open');
}

function closeAppointmentModal() {
    document.getElementById('appointmentModal').classList.remove('open');
}

function saveAppointment() {
    const id = document.getElementById('apptId').value;
    const data = {
        patient: document.getElementById('apptPatient').value,
        email: document.getElementById('apptEmail').value,
        phone: document.getElementById('apptPhone').value,
        service: document.getElementById('apptService').value,
        date: document.getElementById('apptDate').value,
        time: document.getElementById('apptTime').value,
        amount: parseFloat(document.getElementById('apptAmount').value) || 0,
        status: document.getElementById('apptStatus').value,
    };
    if (!data.patient || !data.service || !data.date) { toast('Please fill required fields', 'error'); return; }

    let apps = DB.get('appointments');
    if (id) {
        const idx = apps.findIndex(a => a.id == id);
        if (idx > -1) { apps[idx] = { ...apps[idx], ...data }; }
    } else {
        data.id = nextId('appointment');
        data.createdAt = Date.now();
        apps.push(data);
    }
    DB.set('appointments', apps);
    closeAppointmentModal();
    renderAppointments();
    toast(id ? 'Appointment updated' : 'Appointment created');
}

function deleteAppointment(id) {
    if (!confirm('Move this appointment to trash?')) return;
    let apps = DB.get('appointments');
    const idx = apps.findIndex(a => a.id === id);
    if (idx > -1) {
        const trash = DB.get('trash');
        apps[idx].deletedAt = Date.now();
        trash.push({ ...apps[idx], type: 'appointment' });
        DB.set('trash', trash);
        apps.splice(idx, 1);
        DB.set('appointments', apps);
        renderAppointments();
        renderTrash();
        toast('Moved to trash');
    }
}

function approveAppointment(id) {
    let apps = DB.get('appointments');
    const idx = apps.findIndex(a => a.id === id);
    if (idx > -1) {
        apps[idx].status = 'approved';
        DB.set('appointments', apps);
        renderAppointments();
        toast('Appointment approved');
    }
}

function unapproveAppointment(id) {
    let apps = DB.get('appointments');
    const idx = apps.findIndex(a => a.id === id);
    if (idx > -1) {
        apps[idx].status = 'pending';
        DB.set('appointments', apps);
        renderAppointments();
        toast('Appointment unapproved');
    }
}

/* ─── Render: Appointments ─── */
function renderAppointments() {
    const apps = DB.get('appointments');
    const tbody = document.getElementById('apptTableBody');
    if (!tbody) return;

    const filter = document.getElementById('apptFilter')?.value || 'all';
    const search = (document.getElementById('apptSearch')?.value || '').toLowerCase();

    let filtered = apps;
    if (filter !== 'all') filtered = filtered.filter(a => a.status === filter);
    if (search) filtered = filtered.filter(a => a.patient.toLowerCase().includes(search) || a.service.toLowerCase().includes(search));

    tbody.innerHTML = filtered.map(a => {
        const statusClass = a.status === 'approved' ? 'approved' : a.status === 'pending' ? 'pending' : 'cancelled';
        return `<tr>
            <td><strong>${a.patient}</strong><br><small style="color:var(--db-text-muted)">${a.email || ''}</small></td>
            <td>${a.service}</td>
            <td>${a.date}</td>
            <td>${a.time}</td>
            <td>$${a.amount}</td>
            <td><span class="status ${statusClass}">${a.status}</span></td>
            <td>
                <div class="actions">
                    ${a.status !== 'approved' ? `<button class="btn-approve" onclick="approveAppointment(${a.id})" title="Approve"><i class="fas fa-check"></i></button>` : ''}
                    ${a.status !== 'pending' ? `<button class="btn-unapprove" onclick="unapproveAppointment(${a.id})" title="Unapprove"><i class="fas fa-undo"></i></button>` : ''}
                    <button class="btn-edit" onclick="openAppointmentModal(${JSON.stringify(a).replace(/"/g, "'")})" title="Edit"><i class="fas fa-pen"></i></button>
                    <button class="btn-delete" onclick="deleteAppointment(${a.id})" title="Delete"><i class="fas fa-trash"></i></button>
                </div>
            </td>
        </tr>`;
    }).join('');
    document.getElementById('apptCount').textContent = filtered.length;
}

/* ─── Render: Patients ─── */
function renderPatients() {
    const patients = DB.get('patients');
    const tbody = document.getElementById('patientTableBody');
    if (!tbody) return;

    const search = (document.getElementById('patientSearch')?.value || '').toLowerCase();
    let filtered = patients;
    if (search) filtered = filtered.filter(p => p.name.toLowerCase().includes(search) || p.email.toLowerCase().includes(search) || p.phone.includes(search));

    tbody.innerHTML = filtered.map(p => `<tr>
        <td><strong>${p.name}</strong><br><small style="color:var(--db-text-muted)">ID: #${p.id}</small></td>
        <td>${p.email}</td>
        <td>${p.phone}</td>
        <td>${p.age}</td>
        <td>${p.gender}</td>
        <td>${p.condition}</td>
        <td>${new Date(p.lastVisit).toLocaleDateString()}</td>
        <td>${p.totalVisits}</td>
    </tr>`).join('');
    document.getElementById('patientCount').textContent = filtered.length;
}

function exportPatients(format) {
    const patients = DB.get('patients');
    if (format === 'csv') {
        let csv = 'Name,Email,Phone,Age,Gender,Condition,Last Visit,Total Visits\n';
        patients.forEach(p => { csv += `"${p.name}","${p.email}","${p.phone}",${p.age},"${p.gender}","${p.condition}","${new Date(p.lastVisit).toLocaleDateString()}",${p.totalVisits}\n`; });
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a'); a.href = url; a.download = 'dentino_patients.csv'; a.click();
        URL.revokeObjectURL(url);
        toast('Patients exported as CSV');
    } else {
        let html = '<table border="1" cellpadding="6"><tr><th>Name</th><th>Email</th><th>Phone</th><th>Age</th><th>Gender</th><th>Condition</th><th>Last Visit</th><th>Visits</th></tr>';
        patients.forEach(p => { html += `<tr><td>${p.name}</td><td>${p.email}</td><td>${p.phone}</td><td>${p.age}</td><td>${p.gender}</td><td>${p.condition}</td><td>${new Date(p.lastVisit).toLocaleDateString()}</td><td>${p.totalVisits}</td></tr>`; });
        html += '</table>';
        const blob = new Blob([html], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a'); a.href = url; a.download = 'dentino_patients.xls'; a.click();
        URL.revokeObjectURL(url);
        toast('Patients exported as Excel');
    }
}

/* ─── Render: Earnings ─── */
function renderEarnings() {
    const invoices = DB.get('invoices');
    const apps = DB.get('appointments');
    const tbody = document.getElementById('invoiceTableBody');
    if (!tbody) return;

    const totalEarnings = invoices.filter(i => i.paid).reduce((s, i) => s + i.amount, 0);
    const pendingAmt = invoices.filter(i => !i.paid).reduce((s, i) => s + i.amount, 0);
    const totalAppts = apps.length;
    const completedAppts = apps.filter(a => a.status === 'approved').length;

    document.getElementById('totalEarnings').textContent = '$' + totalEarnings.toLocaleString();
    document.getElementById('pendingEarnings').textContent = '$' + pendingAmt.toLocaleString();
    document.getElementById('totalApptsCount').textContent = totalAppts;
    document.getElementById('completedApptsCount').textContent = completedAppts;

    tbody.innerHTML = invoices.map(i => `<tr>
        <td>#${i.id}</td>
        <td>${i.patient}</td>
        <td>$${i.amount}</td>
        <td><span class="status ${i.paid ? 'approved' : 'pending'}">${i.paid ? 'Paid' : 'Unpaid'}</span></td>
        <td>${i.paid ? i.method : '-'}</td>
        <td>${i.note || '-'}</td>
        <td>${new Date(i.date).toLocaleDateString()}</td>
    </tr>`).join('');
}

function openInvoiceModal() {
    document.getElementById('invoiceModal').classList.add('open');
}

function closeInvoiceModal() {
    document.getElementById('invoiceModal').classList.remove('open');
}

function saveInvoice() {
    const data = {
        patient: document.getElementById('invPatient').value,
        amount: parseFloat(document.getElementById('invAmount').value) || 0,
        paid: document.getElementById('invPaid').value === 'true',
        method: document.getElementById('invMethod').value,
        note: document.getElementById('invNote').value,
        appointmentId: 0,
        date: Date.now(),
    };
    if (!data.patient || !data.amount) { toast('Patient and amount required', 'error'); return; }
    data.id = nextId('invoice');
    const invoices = DB.get('invoices');
    invoices.push(data);
    DB.set('invoices', invoices);
    closeInvoiceModal();
    renderEarnings();
    toast('Invoice added');
}

/* ─── Count-up Animation ─── */
function animateCountUp(el, target, prefix = '', suffix = '', duration = 800) {
    const start = performance.now();
    const from = 0;
    function tick(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(from + (target - from) * eased);
        el.textContent = prefix + current.toLocaleString() + suffix;
        if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
}

/* ─── Render: Dashboard / Analytics ─── */
function renderDashboard() {
    const apps = DB.get('appointments');
    const invoices = DB.get('invoices');
    const patients = DB.get('patients');
    const blogs = DB.get('blogs');

    const totalEarnings = invoices.filter(i => i.paid).reduce((s, i) => s + i.amount, 0);
    const pendingApps = apps.filter(a => a.status === 'pending').length;
    const approvedApps = apps.filter(a => a.status === 'approved').length;
    const cancelledApps = apps.filter(a => a.status === 'cancelled').length;

    animateCountUp(document.getElementById('statEarnings'), totalEarnings, '$');
    animateCountUp(document.getElementById('statAppointments'), apps.length);
    animateCountUp(document.getElementById('statPatients'), patients.length);
    animateCountUp(document.getElementById('statPending'), pendingApps);

    const trendEl = document.getElementById('statEarningsTrend');
    if (totalEarnings > 500) { trendEl.textContent = '↑ 12% from last month'; trendEl.className = 'trend up'; }
    else { trendEl.textContent = '↓ 3% from last month'; trendEl.className = 'trend down'; }

    const unread = DB.get('inbox').filter(m => !m.read).length;
    document.querySelectorAll('.badge').forEach(b => { if (b.dataset.key === 'inbox') b.textContent = unread; });
    document.querySelectorAll('.badge').forEach(b => { if (b.dataset.key === 'pending') b.textContent = pendingApps; });

    const recentApps = apps.slice(-5).reverse();
    const tbody = document.getElementById('recentApptsBody');
    if (tbody) {
        tbody.innerHTML = recentApps.map(a => `<tr>
            <td>${a.patient}</td>
            <td>${a.service}</td>
            <td>${a.date}</td>
            <td><span class="status ${a.status === 'approved' ? 'approved' : a.status === 'pending' ? 'pending' : 'cancelled'}">${a.status}</span></td>
        </tr>`).join('');
    }

    /* ── Animated Bar Chart ── */
    const chartCtx = document.getElementById('analyticsChart');
    if (chartCtx) {
        const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
        const data = [65, 78, 82, 91, 88, 95, 102, 98, 110, 120, 135, 140];
        chartCtx.innerHTML = `<div class="chart-bars" id="chartBars">${data.map((v, i) => `
            <div class="chart-bar-wrap">
                <div class="chart-bar" style="height:${v * 1.5}px;animation-delay:${i * 0.03}s" data-height="${v * 1.5}">
                    <span class="chart-bar-value">${v}</span>
                </div>
                <span class="chart-bar-label">${months[i]}</span>
            </div>
        `).join('')}</div>`;
    }

    /* ── Conic Gradient Donut ── */
    const donut = document.getElementById('apptDonut');
    if (donut) {
        const total = apps.length || 1;
        const ap = approvedApps / total;
        const pp = pendingApps / total;
        const cp = cancelledApps / total;

        const colors = ['#10b981', '#f59e0b', '#ef4444'];
        const pcts = [ap, pp, cp];
        let conicParts = [];
        let cumulative = 0;
        pcts.forEach((p, i) => {
            if (p > 0) {
                const deg = p * 360;
                conicParts.push(`${colors[i]} ${cumulative}deg ${cumulative + deg}deg`);
                cumulative += deg;
            }
        });
        if (conicParts.length === 0) conicParts.push('#e2e8f0 0deg 360deg');
        const conicValue = conicParts.join(', ');

        donut.innerHTML = `
            <div class="donut-ring" style="background: conic-gradient(${conicValue})">
                <div class="donut-ring-inner">
                    <strong>${apps.length}</strong>
                    <span>Total</span>
                </div>
            </div>
            <div class="donut-legend">
                <div class="donut-legend-item"><span class="dot" style="background:#10b981"></span> Approved <span class="count">${approvedApps} (${Math.round(ap * 100)}%)</span></div>
                <div class="donut-legend-item"><span class="dot" style="background:#f59e0b"></span> Pending <span class="count">${pendingApps} (${Math.round(pp * 100)}%)</span></div>
                <div class="donut-legend-item"><span class="dot" style="background:#ef4444"></span> Cancelled <span class="count">${cancelledApps} (${Math.round(cp * 100)}%)</span></div>
            </div>
        `;
    }

    /* ── Re-trigger entry animations by removing and re-adding animation ── */
    document.querySelectorAll('.db-stat-card, .db-card, .db-row').forEach(el => {
        el.style.animation = 'none';
        void el.offsetHeight;
        el.style.animation = '';
    });
}

/* ─── Render: Blog ─── */
function renderBlog() {
    const blogs = DB.get('blogs');
    const tbody = document.getElementById('blogTableBody');
    if (!tbody) return;
    tbody.innerHTML = blogs.map(b => `<tr>
        <td><strong>${b.title}</strong></td>
        <td>${b.author || 'Admin'}</td>
        <td>${b.category || 'General'}</td>
        <td><span class="status ${b.status === 'published' ? 'approved' : 'pending'}">${b.status}</span></td>
        <td>${new Date(b.date).toLocaleDateString()}</td>
        <td>
            <div class="actions">
                <button class="btn-edit" onclick="openBlogEditor(${b.id})" title="Edit"><i class="fas fa-pen"></i></button>
                ${b.status === 'draft' ? `<button class="btn-approve" onclick="publishBlog(${b.id})" title="Publish"><i class="fas fa-check"></i></button>` : `<button class="btn-unapprove" onclick="draftBlog(${b.id})" title="Unpublish"><i class="fas fa-undo"></i></button>`}
                <button class="btn-delete" onclick="deleteBlog(${b.id})" title="Delete"><i class="fas fa-trash"></i></button>
            </div>
        </td>
    </tr>`).join('');
}

function openBlogEditor(id) {
    const m = document.getElementById('blogModal');
    const blog = id ? DB.get('blogs').find(b => b.id === id) : null;
    document.getElementById('blogId').value = blog ? blog.id : '';
    document.getElementById('blogTitle').value = blog ? blog.title : '';
    document.getElementById('blogAuthor').value = blog ? blog.author : '';
    document.getElementById('blogCategory').value = blog ? blog.category : '';
    document.getElementById('blogStatus').value = blog ? blog.status : 'draft';
    document.getElementById('blogContent').innerHTML = blog ? blog.content : '';
    m.classList.add('open');
}

function closeBlogModal() {
    document.getElementById('blogModal').classList.remove('open');
}

function saveBlog() {
    const id = document.getElementById('blogId').value;
    const data = {
        title: document.getElementById('blogTitle').value,
        author: document.getElementById('blogAuthor').value || 'Admin',
        category: document.getElementById('blogCategory').value || 'General',
        status: document.getElementById('blogStatus').value,
        content: document.getElementById('blogContent').innerHTML,
        date: Date.now(),
    };
    if (!data.title) { toast('Title is required', 'error'); return; }

    let blogs = DB.get('blogs');
    if (id) {
        const idx = blogs.findIndex(b => b.id == id);
        if (idx > -1) blogs[idx] = { ...blogs[idx], ...data };
    } else {
        data.id = nextId('blog');
        blogs.push(data);
    }
    DB.set('blogs', blogs);
    closeBlogModal();
    renderBlog();
    toast(id ? 'Blog updated' : 'Blog created');
}

function publishBlog(id) {
    let blogs = DB.get('blogs');
    const idx = blogs.findIndex(b => b.id === id);
    if (idx > -1) { blogs[idx].status = 'published'; DB.set('blogs', blogs); renderBlog(); toast('Blog published'); }
}

function draftBlog(id) {
    let blogs = DB.get('blogs');
    const idx = blogs.findIndex(b => b.id === id);
    if (idx > -1) { blogs[idx].status = 'draft'; DB.set('blogs', blogs); renderBlog(); toast('Blog moved to draft'); }
}

function deleteBlog(id) {
    if (!confirm('Move this blog to trash?')) return;
    let blogs = DB.get('blogs');
    const idx = blogs.findIndex(b => b.id === id);
    if (idx > -1) {
        const trash = DB.get('trash');
        blogs[idx].deletedAt = Date.now();
        trash.push({ ...blogs[idx], type: 'blog' });
        DB.set('trash', trash);
        blogs.splice(idx, 1);
        DB.set('blogs', blogs);
        renderBlog();
        renderTrash();
        toast('Blog moved to trash');
    }
}

/* ─── Blog Editor Toolbar ─── */
function execCmd(cmd, val = null) {
    document.getElementById('blogContent').focus();
    document.execCommand(cmd, false, val);
}

/* ─── Render: Inbox ─── */
function renderInbox() {
    const messages = DB.get('inbox');
    const list = document.getElementById('inboxList');
    const detail = document.getElementById('inboxDetail');
    if (!list) return;

    const unread = messages.filter(m => !m.read).length;
    document.querySelectorAll('.badge').forEach(b => { if (b.dataset.key === 'inbox') b.textContent = unread; });

    list.innerHTML = messages.map(m => `<div class="inbox-item ${m.read ? '' : 'unread'}" onclick="viewMessage(${m.id})">
        <div class="from">${m.from}</div>
        <div class="subject">${m.subject}</div>
        <div class="time">${timeAgo(m.date)}</div>
    </div>`).join('');

    if (messages.length) viewMessage(messages[0].id);
    else detail.innerHTML = '<p style="color:var(--db-text-muted);padding:40px;text-align:center">No messages</p>';
}

function viewMessage(id) {
    const msgs = DB.get('inbox');
    const m = msgs.find(msg => msg.id === id);
    if (!m) return;

    if (!m.read) {
        m.read = true;
        DB.set('inbox', msgs);
        renderInbox();
    }

    document.querySelectorAll('.inbox-item').forEach(el => el.classList.remove('active'));
    const items = document.querySelectorAll('.inbox-item');
    const idx = msgs.findIndex(msg => msg.id === id);
    if (items[idx]) items[idx].classList.add('active');

    const detail = document.getElementById('inboxDetail');
    detail.innerHTML = `
        <div class="detail-header">
            <h3>${m.subject}</h3>
            <div class="meta">From: ${m.from} (${m.email}) — ${timeAgo(m.date)}</div>
        </div>
        <div class="detail-body">${m.body}</div>
        <div class="reply-box">
            <div class="db-form-group">
                <label>Reply</label>
                <textarea id="replyText" rows="3" placeholder="Write your reply..."></textarea>
            </div>
            <button class="db-btn db-btn-primary" onclick="sendReply(${m.id})"><i class="fas fa-reply"></i> Send Reply</button>
        </div>
    `;
}

function sendReply(id) {
    const text = document.getElementById('replyText')?.value;
    if (!text) { toast('Write a reply first', 'error'); return; }
    toast('Reply sent successfully');
    document.getElementById('replyText').value = '';
}

function openComposeModal() {
    document.getElementById('composeModal').classList.add('open');
}

function closeComposeModal() {
    document.getElementById('composeModal').classList.remove('open');
}

function sendEmail() {
    const to = document.getElementById('composeTo').value;
    const subject = document.getElementById('composeSubject').value;
    const body = document.getElementById('composeBody').value;
    if (!to || !subject || !body) { toast('Fill all fields', 'error'); return; }

    const inbox = DB.get('inbox');
    inbox.push({
        id: nextId('inbox'),
        from: 'You',
        email: 'admin@dentino.com',
        subject: subject,
        body: 'Sent to ' + to + ':\n\n' + body,
        date: Date.now(),
        read: true
    });
    DB.set('inbox', inbox);
    closeComposeModal();
    renderInbox();
    toast('Email sent');
}

function timeAgo(date) {
    const diff = Date.now() - date;
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return mins + 'm ago';
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return hrs + 'h ago';
    const days = Math.floor(hrs / 24);
    return days + 'd ago';
}

/* ─── Render: Trash ─── */
function renderTrash() {
    const trash = DB.get('trash');
    const tbody = document.getElementById('trashTableBody');
    if (!tbody) return;

    const now = Date.now();
    const THIRTY_DAYS = 30 * 86400000;

    const activeTrash = trash.filter(t => now - t.deletedAt < THIRTY_DAYS);
    const expiredTrash = trash.filter(t => now - t.deletedAt >= THIRTY_DAYS);

    activeTrash.forEach(t => {
        if (!t._marked) { t._marked = true; }
    });

    tbody.innerHTML = activeTrash.map(t => `<tr>
        <td>${t.type === 'appointment' ? 'Appointment' : 'Blog'}</td>
        <td>${t.patient || t.title || 'Unknown'}</td>
        <td>${new Date(t.deletedAt).toLocaleDateString()}</td>
        <td>${timeAgo(t.deletedAt)}</td>
        <td>${Math.max(0, Math.ceil((THIRTY_DAYS - (now - t.deletedAt)) / 86400000))} days</td>
        <td>
            <div class="actions">
                <button class="btn-approve" onclick="restoreFromTrash(${t.id})" title="Restore"><i class="fas fa-undo"></i></button>
                <button class="btn-delete" onclick="permanentDelete(${t.id})" title="Delete Permanently"><i class="fas fa-times"></i></button>
            </div>
        </td>
    </tr>`).join('');

    if (expiredTrash.length > 0) {
        const remaining = trash.filter(t => now - t.deletedAt < THIRTY_DAYS);
        DB.set('trash', remaining);
    }

    document.getElementById('trashCount').textContent = activeTrash.length;
}

function restoreFromTrash(id) {
    let trash = DB.get('trash');
    const idx = trash.findIndex(t => t.id === id);
    if (idx === -1) return;
    const item = trash[idx];
    trash.splice(idx, 1);
    DB.set('trash', trash);

    if (item.type === 'appointment') {
        let apps = DB.get('appointments');
        delete item.deletedAt; delete item.type; delete item._marked;
        apps.push(item);
        DB.set('appointments', apps);
        renderAppointments();
    } else if (item.type === 'blog') {
        let blogs = DB.get('blogs');
        delete item.deletedAt; delete item.type; delete item._marked;
        blogs.push(item);
        DB.set('blogs', blogs);
        renderBlog();
    }
    renderTrash();
    toast('Item restored');
}

function permanentDelete(id) {
    if (!confirm('Permanently delete this item? This cannot be undone.')) return;
    let trash = DB.get('trash');
    trash = trash.filter(t => t.id !== id);
    DB.set('trash', trash);
    renderTrash();
    toast('Permanently deleted');
}

function emptyTrash() {
    if (!confirm('Permanently delete all trash items?')) return;
    DB.set('trash', []);
    renderTrash();
    toast('Trash emptied');
}

/* ─── Settings ─── */
function saveSettings() {
    const settings = DB.get('settings');
    settings.clinicName = document.getElementById('setClinicName').value;
    settings.twoFA = document.getElementById('setTwoFA').checked;
    if (document.getElementById('setPrimaryColor')) {
        settings.primaryColor = document.getElementById('setPrimaryColor').value;
    }
    DB.set('settings', settings);
    applyTheme(settings);
    toast('Settings saved');
}

function applyTheme(settings) {
    const root = document.documentElement;
    if (settings.primaryColor) {
        root.style.setProperty('--db-primary', settings.primaryColor);
        root.style.setProperty('--db-sidebar-active', settings.primaryColor);
    }
}

function switchSettingsTab(tab) {
    document.querySelectorAll('.settings-tab-content').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.settings-tab').forEach(t => t.classList.remove('active'));
    document.getElementById('settings-' + tab).classList.add('active');
    document.querySelector(`.settings-tab[data-tab="${tab}"]`).classList.add('active');
}

function addUser() {
    const name = document.getElementById('newUserName').value;
    const email = document.getElementById('newUserEmail').value;
    const role = document.getElementById('newUserRole').value;
    const pass = document.getElementById('newUserPass').value;
    if (!name || !email || !pass) { toast('Fill all fields', 'error'); return; }

    const settings = DB.get('settings');
    settings.users.push({ id: nextId('_userId'), name, email, role, password: pass });
    DB.set('settings', settings);
    renderUsers();
    document.getElementById('newUserName').value = '';
    document.getElementById('newUserEmail').value = '';
    document.getElementById('newUserPass').value = '';
    toast('User added');
}

function renderUsers() {
    const settings = DB.get('settings');
    const tbody = document.getElementById('usersTableBody');
    if (!tbody) return;
    tbody.innerHTML = (settings.users || []).map(u => `<tr>
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td><span class="status approved">${u.role}</span></td>
        <td>
            <button class="btn-delete" onclick="deleteUser(${u.id})"><i class="fas fa-trash"></i></button>
        </td>
    </tr>`).join('');
}

function deleteUser(id) {
    if (!confirm('Remove this user?')) return;
    const settings = DB.get('settings');
    settings.users = settings.users.filter(u => u.id !== id);
    DB.set('settings', settings);
    renderUsers();
    toast('User removed');
}

function setThemeColor(color) {
    document.querySelectorAll('.theme-color').forEach(c => c.classList.remove('active'));
    document.querySelector(`.theme-color[data-color="${color}"]`)?.classList.add('active');
    const settings = DB.get('settings');
    settings.primaryColor = color;
    DB.set('settings', settings);
    applyTheme(settings);
    toast('Theme color updated');
}

function setupTwoFA() {
    const settings = DB.get('settings');
    settings.twoFA = !settings.twoFA;
    DB.set('settings', settings);
    document.getElementById('setTwoFA').checked = settings.twoFA;
    toast(settings.twoFA ? 'Two-factor authentication enabled' : 'Two-factor authentication disabled');
}

/* ─── Notifications ─── */
function timeAgo(ts) {
    const diff = Date.now() - ts;
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return mins + 'm ago';
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return hrs + 'h ago';
    const days = Math.floor(hrs / 24);
    if (days < 7) return days + 'd ago';
    return new Date(ts).toLocaleDateString();
}

function getNotifications() {
    const items = [];
    const apps = DB.get('appointments');
    apps.forEach(a => {
        if (a.status === 'pending') {
            items.push({ id: 'appt-' + a.id, type: 'appointment', icon: 'fa-calendar-check', title: 'New Appointment Request', desc: a.patient + ' — ' + a.service, time: a.createdAt || Date.now(), read: false, action: 'appointments' });
        }
    });
    const contacts = DB.get('contacts');
    contacts.forEach(c => {
        if (!c.read) {
            items.push({ id: 'contact-' + c.id, type: 'contact', icon: 'fa-envelope-open-text', title: 'New Contact Form', desc: c.name + ': ' + c.message.slice(0, 60), time: c.date, read: false, action: null });
        }
    });
    const inbox = DB.get('inbox');
    inbox.forEach(m => {
        if (!m.read) {
            items.push({ id: 'inbox-' + m.id, type: 'message', icon: 'fa-envelope', title: m.subject, desc: m.from, time: m.date, read: false, action: 'inbox' });
        }
    });
    items.sort((a, b) => b.time - a.time);
    return items;
}

function renderNotifications() {
    const list = document.getElementById('notifList');
    const countEl = document.getElementById('notifCount');
    const dot = document.querySelector('#notificationBtn .dot');
    const items = getNotifications();
    const unreadCount = items.length;

    if (countEl) countEl.textContent = unreadCount > 99 ? '99+' : unreadCount;
    if (countEl) countEl.style.display = unreadCount > 0 ? 'flex' : 'none';
    if (dot) dot.style.display = unreadCount > 0 ? 'block' : 'none';

    if (!list) return;
    if (!items.length) {
        list.innerHTML = '<div class="notif-empty"><i class="fas fa-check-circle"></i>All caught up! No new notifications.</div>';
        return;
    }

    list.innerHTML = items.map(n => `
        <div class="notif-item unread" data-id="${n.id}" data-action="${n.action || ''}">
            <div class="notif-icon ${n.type}"><i class="fas ${n.icon}"></i></div>
            <div class="notif-body">
                <div class="notif-title">${n.title}</div>
                <div class="notif-desc">${n.desc}</div>
                <div class="notif-time">${timeAgo(n.time)}</div>
            </div>
        </div>
    `).join('');
}

function markAllNotificationsRead() {
    const contacts = DB.get('contacts');
    contacts.forEach(c => { c.read = true; });
    DB.set('contacts', contacts);
    const inbox = DB.get('inbox');
    inbox.forEach(m => { m.read = true; });
    DB.set('inbox', inbox);
    renderNotifications();
}

/* ─── Init ─── */
document.addEventListener('DOMContentLoaded', function() {
    /* Navigation clicks */
    document.querySelectorAll('.db-nav-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.dataset.page;
            if (page) navigateTo(page);
        });
    });

    /* Hamburger toggle */
    const hamburger = document.getElementById('dbHamburger');
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            document.getElementById('dbSidebar').classList.toggle('open');
        });
    }

    /* Filter / Search for appointments */
    const apptFilter = document.getElementById('apptFilter');
    if (apptFilter) apptFilter.addEventListener('change', renderAppointments);

    const apptSearch = document.getElementById('apptSearch');
    if (apptSearch) apptSearch.addEventListener('input', renderAppointments);

    /* Patient search */
    const patientSearch = document.getElementById('patientSearch');
    if (patientSearch) patientSearch.addEventListener('input', renderPatients);

    /* Notifications */
    renderNotifications();
    const notifBtn = document.getElementById('notificationBtn');
    const notifDropdown = document.getElementById('notifDropdown');
    if (notifBtn && notifDropdown) {
        notifBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            notifDropdown.classList.toggle('open');
        });
        document.addEventListener('click', function(e) {
            if (!notifDropdown.contains(e.target) && e.target !== notifBtn && !notifBtn.contains(e.target)) {
                notifDropdown.classList.remove('open');
            }
        });
        notifDropdown.addEventListener('click', function(e) {
            const item = e.target.closest('.notif-item');
            if (item) {
                const parts = item.dataset.id.split('-');
                const type = parts[0];
                const id = parseInt(parts[1]);
                if (type === 'contact') {
                    const contacts = DB.get('contacts');
                    const c = contacts.find(x => x.id === id);
                    if (c) c.read = true;
                    DB.set('contacts', contacts);
                }
                if (type === 'inbox') {
                    const inbox = DB.get('inbox');
                    const m = inbox.find(x => x.id === id);
                    if (m) m.read = true;
                    DB.set('inbox', inbox);
                }
                renderNotifications();
                const action = item.dataset.action;
                if (action) { notifDropdown.classList.remove('open'); navigateTo(action); }
            }
        });
    }
    const markAllBtn = document.getElementById('markAllRead');
    if (markAllBtn) {
        markAllBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            markAllNotificationsRead();
            toast('All notifications marked as read');
        });
    }

    /* Default page */
    navigateTo('dashboard');

    /* Load settings */
    const settings = DB.get('settings');
    const clinicNameInput = document.getElementById('setClinicName');
    if (clinicNameInput) clinicNameInput.value = settings.clinicName || 'Dentino Dental Care';
    const twoFACheck = document.getElementById('setTwoFA');
    if (twoFACheck) twoFACheck.checked = settings.twoFA || false;
    if (document.getElementById('setPrimaryColor')) {
        document.getElementById('setPrimaryColor').value = settings.primaryColor || '#1f53dd';
    }
    applyTheme(settings);
    renderUsers();
});
