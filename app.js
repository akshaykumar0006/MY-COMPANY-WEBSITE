/* ============================================
   MAAK INFO — Application Logic
   ============================================ */

// ── State ──
let currentPage = 'home';
let currentUser = null;
let isAdmin = false;

// Demo data
const ADMIN_CREDS = { email: 'admin@maakinfo.com', password: 'admin123' };

const customers = [
  { id: 1, name: 'Rahul Sharma', email: 'rahul@test.com', password: 'pass123', status: 'active', joined: '2026-01-15' },
  { id: 2, name: 'Priya Patel', email: 'priya@test.com', password: 'pass123', status: 'active', joined: '2026-02-03' },
  { id: 3, name: 'Amit Kumar', email: 'amit@test.com', password: 'pass123', status: 'pending', joined: '2026-03-10' },
];

const projects = [
  { id: 1, name: 'E-Commerce Dashboard', client: 'Rahul Sharma', clientId: 1, type: 'Data Analytics', status: 'active', progress: 75 },
  { id: 2, name: 'Portfolio Website', client: 'Priya Patel', clientId: 2, type: 'Web Development', status: 'completed', progress: 100 },
  { id: 3, name: 'Brand Redesign', client: 'Amit Kumar', clientId: 3, type: 'Web Designing', status: 'pending', progress: 30 },
  { id: 4, name: 'Sales Analytics Platform', client: 'Rahul Sharma', clientId: 1, type: 'Data Analytics', status: 'active', progress: 50 },
];

const messages = [
  { id: 1, from: 'Rahul Sharma', email: 'rahul@test.com', text: 'Can we add a chart for monthly revenue?', time: '2 hours ago', read: false },
  { id: 2, from: 'Priya Patel', email: 'priya@test.com', text: 'Website looks great! One small change needed.', time: '5 hours ago', read: true },
  { id: 3, from: 'Contact Form', email: 'visitor@gmail.com', text: 'Interested in data analytics services.', time: '1 day ago', read: true },
];

// ── Navigation ──
function navigateTo(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + page);
  if (target) {
    target.classList.add('active');
    currentPage = page;
  }
  // Update nav links
  document.querySelectorAll('.nav-links a[data-page]').forEach(a => {
    a.classList.toggle('active', a.dataset.page === page);
  });
  // Show/hide navbar items based on dashboard
  const isDash = page === 'admin-dashboard' || page === 'customer-dashboard';
  document.getElementById('navbar').style.display = isDash ? '' : '';
  
  // Close mobile menu
  document.getElementById('navLinks').classList.remove('open');
  window.scrollTo(0, 0);

  // Render dashboard content
  if (page === 'admin-dashboard') renderAdminDashboard('overview');
  if (page === 'customer-dashboard') renderCustomerDashboard('overview');

  runScrollAnimations();
}

function toggleMobile() {
  document.getElementById('navLinks').classList.toggle('open');
}

// ── Toast ──
function showToast(msg, type = 'success') {
  const t = document.getElementById('toast');
  t.textContent = (type === 'success' ? '✓ ' : '✗ ') + msg;
  t.className = 'toast ' + type;
  setTimeout(() => t.classList.add('show'), 10);
  setTimeout(() => t.classList.remove('show'), 3000);
}

// ── Auth ──
function handleAdminLogin(e) {
  e.preventDefault();
  const email = document.getElementById('admin-email').value;
  const password = document.getElementById('admin-password').value;
  if (email === ADMIN_CREDS.email && password === ADMIN_CREDS.password) {
    currentUser = { name: 'Admin', email };
    isAdmin = true;
    showToast('Welcome back, Admin!');
    navigateTo('admin-dashboard');
  } else {
    showToast('Invalid credentials. Try admin@maakinfo.com / admin123', 'error');
  }
}

function handleCustomerLogin(e) {
  e.preventDefault();
  const email = document.getElementById('cust-login-email').value;
  const password = document.getElementById('cust-login-password').value;
  const user = customers.find(c => c.email === email && c.password === password);
  if (user) {
    currentUser = user;
    isAdmin = false;
    showToast('Welcome, ' + user.name + '!');
    navigateTo('customer-dashboard');
  } else {
    showToast('Invalid credentials. Try rahul@test.com / pass123', 'error');
  }
}

function handleCustomerRegister(e) {
  e.preventDefault();
  const first = document.getElementById('reg-first').value;
  const last = document.getElementById('reg-last').value;
  const email = document.getElementById('reg-email').value;
  const password = document.getElementById('reg-password').value;
  const newUser = { id: customers.length + 1, name: first + ' ' + last, email, password, status: 'active', joined: new Date().toISOString().split('T')[0] };
  customers.push(newUser);
  currentUser = newUser;
  isAdmin = false;
  showToast('Account created! Welcome, ' + first + '!');
  navigateTo('customer-dashboard');
}

function showRegister() {
  document.getElementById('customer-login-card').classList.add('hidden');
  document.getElementById('customer-register-card').classList.remove('hidden');
}

function showLogin() {
  document.getElementById('customer-register-card').classList.add('hidden');
  document.getElementById('customer-login-card').classList.remove('hidden');
}

function logout() {
  currentUser = null;
  isAdmin = false;
  showToast('Logged out successfully');
  navigateTo('home');
}

// ── Contact Form ──
function handleContactForm(e) {
  e.preventDefault();
  const name = document.getElementById('contact-name').value;
  messages.push({ id: messages.length + 1, from: name, email: document.getElementById('contact-email').value, text: document.getElementById('contact-message').value, time: 'Just now', read: false });
  showToast('Message sent! We\'ll get back to you soon.');
  e.target.reset();
}

// ── Admin Dashboard Rendering ──
function showAdminTab(tab) {
  document.querySelectorAll('#page-admin-dashboard .sidebar-nav a').forEach(a => a.classList.remove('active'));
  event.currentTarget.classList.add('active');
  renderAdminDashboard(tab);
}

function renderAdminDashboard(tab) {
  const main = document.getElementById('admin-dashboard-content');
  const header = `<div class="dashboard-header"><div><h1>${getAdminTabTitle(tab)}</h1><p>Welcome back, Admin</p></div><div class="user-profile"><div class="user-avatar">A</div><span style="color:var(--text-secondary);font-size:0.9rem">Admin</span></div></div>`;

  if (tab === 'overview') {
    main.innerHTML = header + `
      <div class="overview-grid">
        <div class="overview-card"><div class="overview-card-header"><div class="overview-card-icon teal">👥</div><span class="overview-card-trend up">+12%</span></div><div class="overview-card-value">${customers.length}</div><div class="overview-card-label">Total Users</div></div>
        <div class="overview-card"><div class="overview-card-header"><div class="overview-card-icon blue">📁</div><span class="overview-card-trend up">+8%</span></div><div class="overview-card-value">${projects.filter(p=>p.status==='active').length}</div><div class="overview-card-label">Active Projects</div></div>
        <div class="overview-card"><div class="overview-card-header"><div class="overview-card-icon orange">💬</div><span class="overview-card-trend up">+3</span></div><div class="overview-card-value">${messages.filter(m=>!m.read).length}</div><div class="overview-card-label">Unread Messages</div></div>
        <div class="overview-card"><div class="overview-card-header"><div class="overview-card-icon purple">📊</div><span class="overview-card-trend up">+15%</span></div><div class="overview-card-value">${projects.length}</div><div class="overview-card-label">Total Projects</div></div>
      </div>
      <div class="chart-grid">
        <div class="chart-container"><h4>Monthly Revenue</h4><div class="chart-placeholder" id="revenueChart"></div></div>
        <div class="chart-container"><h4>Projects by Type</h4><div style="display:flex;align-items:center;justify-content:center;flex-direction:column"><div class="donut-chart" id="donutChart"><div class="donut-center"><span class="value">${projects.length}</span><span class="label">Total</span></div></div><div class="chart-legend"><div class="legend-item"><span class="legend-dot" style="background:var(--teal)"></span>Analytics</div><div class="legend-item"><span class="legend-dot" style="background:var(--blue)"></span>Development</div><div class="legend-item"><span class="legend-dot" style="background:var(--orange)"></span>Design</div></div></div></div>
      </div>
      <div class="dashboard-panel"><div class="panel-header"><h3>Recent Projects</h3></div>
        <table class="data-table"><thead><tr><th>Project</th><th>Client</th><th>Type</th><th>Status</th><th>Progress</th></tr></thead><tbody>
        ${projects.map(p => `<tr><td style="color:var(--text-primary);font-weight:500">${p.name}</td><td>${p.client}</td><td>${p.type}</td><td><span class="status-badge ${p.status}"><span class="dot"></span>${p.status}</span></td><td><div class="progress-bar" style="width:120px"><div class="progress-fill" style="width:${p.progress}%"></div></div></td></tr>`).join('')}
        </tbody></table></div>`;
    setTimeout(() => { renderBarChart(); renderDonut(); }, 100);
  } else if (tab === 'customers') {
    main.innerHTML = header + `
      <div class="dashboard-panel"><div class="panel-header"><h3>All Customers</h3><button class="btn-primary btn-sm" onclick="showToast('Feature coming soon')">+ Add Customer</button></div>
        <table class="data-table"><thead><tr><th>Name</th><th>Email</th><th>Status</th><th>Joined</th></tr></thead><tbody>
        ${customers.map(c => `<tr><td style="color:var(--text-primary);font-weight:500">${c.name}</td><td>${c.email}</td><td><span class="status-badge ${c.status}"><span class="dot"></span>${c.status}</span></td><td>${c.joined}</td></tr>`).join('')}
        </tbody></table></div>`;
  } else if (tab === 'projects') {
    main.innerHTML = header + `
      <div class="dashboard-panel"><div class="panel-header"><h3>All Projects</h3><button class="btn-primary btn-sm" onclick="showToast('Feature coming soon')">+ New Project</button></div>
        <table class="data-table"><thead><tr><th>Project</th><th>Client</th><th>Type</th><th>Status</th><th>Progress</th></tr></thead><tbody>
        ${projects.map(p => `<tr><td style="color:var(--text-primary);font-weight:500">${p.name}</td><td>${p.client}</td><td>${p.type}</td><td><span class="status-badge ${p.status}"><span class="dot"></span>${p.status}</span></td><td><div style="display:flex;align-items:center;gap:8px"><div class="progress-bar" style="width:100px"><div class="progress-fill" style="width:${p.progress}%"></div></div><span class="progress-text">${p.progress}%</span></div></td></tr>`).join('')}
        </tbody></table></div>`;
  } else if (tab === 'messages') {
    main.innerHTML = header + `
      <div class="dashboard-panel"><div class="panel-header"><h3>Messages & Queries</h3></div>
        <div class="messages-container">
        ${messages.map(m => `<div class="message-bubble received" style="max-width:100%;margin-bottom:16px;${!m.read?'border-color:var(--teal)':''}"><div style="display:flex;justify-content:space-between;margin-bottom:6px"><strong style="color:var(--text-primary);font-size:0.85rem">${m.from}</strong><span class="message-time">${m.time}</span></div><div style="font-size:0.9rem">${m.text}</div><div style="font-size:0.75rem;color:var(--text-muted);margin-top:4px">${m.email}</div></div>`).join('')}
        </div></div>
      <div class="dashboard-panel"><div class="panel-header"><h3>WhatsApp Quick Connect</h3></div><div style="padding:24px;text-align:center"><p style="color:var(--text-secondary);margin-bottom:16px">Send a WhatsApp message to customers</p><a href="https://wa.me/917386023296" target="_blank" class="btn-primary" style="text-decoration:none">Open WhatsApp 💬</a></div></div>`;
  } else if (tab === 'analytics') {
    main.innerHTML = header + `
      <div class="chart-grid">
        <div class="chart-container"><h4>Monthly Revenue (₹)</h4><div class="chart-placeholder" id="revenueChart"></div></div>
        <div class="chart-container"><h4>Client Growth</h4><div class="chart-placeholder" id="growthChart"></div></div>
      </div>
      <div class="chart-grid">
        <div class="chart-container"><h4>Project Distribution</h4><div style="display:flex;align-items:center;justify-content:center;flex-direction:column"><div class="donut-chart" id="donutChart"><div class="donut-center"><span class="value">${projects.length}</span><span class="label">Total</span></div></div><div class="chart-legend"><div class="legend-item"><span class="legend-dot" style="background:var(--teal)"></span>Analytics</div><div class="legend-item"><span class="legend-dot" style="background:var(--blue)"></span>Development</div><div class="legend-item"><span class="legend-dot" style="background:var(--orange)"></span>Design</div></div></div></div>
        <div class="chart-container"><h4>Performance Metrics</h4><div class="overview-grid" style="grid-template-columns:1fr 1fr;margin:0"><div class="overview-card" style="border:1px solid var(--border)"><div class="overview-card-value" style="font-size:1.5rem;color:var(--teal)">98%</div><div class="overview-card-label">Uptime</div></div><div class="overview-card" style="border:1px solid var(--border)"><div class="overview-card-value" style="font-size:1.5rem;color:var(--blue)">4.8★</div><div class="overview-card-label">Rating</div></div><div class="overview-card" style="border:1px solid var(--border)"><div class="overview-card-value" style="font-size:1.5rem;color:var(--orange)">24h</div><div class="overview-card-label">Avg Response</div></div><div class="overview-card" style="border:1px solid var(--border)"><div class="overview-card-value" style="font-size:1.5rem;color:var(--purple)">92%</div><div class="overview-card-label">Retention</div></div></div></div>
      </div>`;
    setTimeout(() => { renderBarChart(); renderGrowthChart(); renderDonut(); }, 100);
  }
}

function getAdminTabTitle(t) {
  return { overview: 'Dashboard Overview', customers: 'Customer Management', projects: 'Project Management', messages: 'Messages & Queries', analytics: 'Analytics' }[t] || 'Dashboard';
}

// ── Customer Dashboard Rendering ──
function showCustTab(tab) {
  document.querySelectorAll('#page-customer-dashboard .sidebar-nav a').forEach(a => a.classList.remove('active'));
  event.currentTarget.classList.add('active');
  renderCustomerDashboard(tab);
}

function renderCustomerDashboard(tab) {
  const main = document.getElementById('customer-dashboard-content');
  const name = currentUser ? currentUser.name : 'Customer';
  const initial = name.charAt(0).toUpperCase();
  const myProjects = currentUser ? projects.filter(p => p.clientId === currentUser.id) : [];
  const header = `<div class="dashboard-header"><div><h1>${getCustTabTitle(tab)}</h1><p>Welcome, ${name}</p></div><div class="user-profile"><div class="user-avatar">${initial}</div><span style="color:var(--text-secondary);font-size:0.9rem">${name}</span></div></div>`;

  if (tab === 'overview') {
    main.innerHTML = header + `
      <div class="overview-grid">
        <div class="overview-card"><div class="overview-card-header"><div class="overview-card-icon teal">📁</div></div><div class="overview-card-value">${myProjects.length}</div><div class="overview-card-label">My Projects</div></div>
        <div class="overview-card"><div class="overview-card-header"><div class="overview-card-icon blue">✅</div></div><div class="overview-card-value">${myProjects.filter(p=>p.status==='completed').length}</div><div class="overview-card-label">Completed</div></div>
        <div class="overview-card"><div class="overview-card-header"><div class="overview-card-icon orange">🔄</div></div><div class="overview-card-value">${myProjects.filter(p=>p.status==='active').length}</div><div class="overview-card-label">In Progress</div></div>
      </div>
      <div class="project-cards">${myProjects.map(p => `<div class="project-card"><div class="project-card-header"><h4>${p.name}</h4><span class="status-badge ${p.status}"><span class="dot"></span>${p.status}</span></div><p style="color:var(--text-secondary);font-size:0.9rem;margin:8px 0">${p.type}</p><div class="progress-bar"><div class="progress-fill" style="width:${p.progress}%"></div></div><span class="progress-text">${p.progress}% complete</span></div>`).join('')}</div>`;
  } else if (tab === 'projects') {
    main.innerHTML = header + `
      <div class="project-cards">${myProjects.length ? myProjects.map(p => `<div class="project-card"><div class="project-card-header"><h4>${p.name}</h4><span class="status-badge ${p.status}"><span class="dot"></span>${p.status}</span></div><p style="color:var(--text-secondary);font-size:0.9rem;margin:8px 0">Type: ${p.type}</p><div class="progress-bar"><div class="progress-fill" style="width:${p.progress}%"></div></div><span class="progress-text">${p.progress}% complete</span></div>`).join('') : '<div class="dashboard-panel" style="padding:48px;text-align:center"><p style="color:var(--text-secondary)">No projects yet. Contact us to get started!</p></div>'}</div>`;
  } else if (tab === 'upload') {
    main.innerHTML = header + `
      <div class="upload-zone" onclick="document.getElementById('fileUpload').click()"><div class="upload-icon">📤</div><h4>Upload Requirements</h4><p>Drag & drop files or click to browse<br><span style="font-size:0.8rem;color:var(--text-muted)">PDF, DOC, XLS, PNG, JPG up to 10MB</span></p><input type="file" id="fileUpload" style="display:none" onchange="handleFileUpload(event)" multiple></div>
      <div class="dashboard-panel"><div class="panel-header"><h3>Uploaded Files</h3></div><div style="padding:32px;text-align:center;color:var(--text-secondary)">No files uploaded yet.</div></div>`;
  } else if (tab === 'messages') {
    main.innerHTML = header + `
      <div class="dashboard-panel"><div class="panel-header"><h3>Chat with Admin</h3></div>
        <div class="messages-container"><div class="message-bubble received"><p>Hello ${name}! How can we help you today?</p><span class="message-time">Admin · Today</span></div></div>
        <div class="message-input-bar"><input type="text" id="custMsgInput" placeholder="Type your message..." onkeypress="if(event.key==='Enter')sendCustMessage()"><button onclick="sendCustMessage()">Send</button></div></div>`;
  } else if (tab === 'reports') {
    main.innerHTML = header + `
      <div class="dashboard-panel"><div class="panel-header"><h3>Analytics Reports</h3></div>
        ${myProjects.length ? myProjects.map(p => `<div style="padding:20px 24px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between"><div><strong style="color:var(--text-primary)">${p.name}</strong><p style="color:var(--text-secondary);font-size:0.85rem;margin-top:4px">${p.type} · Last updated 2 days ago</p></div><button class="btn-secondary btn-sm" onclick="showToast('Report downloaded!')">📥 Download</button></div>`).join('') : '<div style="padding:48px;text-align:center;color:var(--text-secondary)">No reports available yet.</div>'}</div>`;
  }
}

function getCustTabTitle(t) {
  return { overview: 'My Dashboard', projects: 'My Projects', upload: 'Upload Files', messages: 'Messages', reports: 'Reports' }[t] || 'Dashboard';
}

function sendCustMessage() {
  const input = document.getElementById('custMsgInput');
  if (!input || !input.value.trim()) return;
  const container = document.querySelector('#page-customer-dashboard .messages-container');
  const bubble = document.createElement('div');
  bubble.className = 'message-bubble sent';
  bubble.innerHTML = `<p>${input.value}</p><span class="message-time">You · Just now</span>`;
  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight;
  input.value = '';
  // Auto reply
  setTimeout(() => {
    const reply = document.createElement('div');
    reply.className = 'message-bubble received';
    reply.innerHTML = `<p>Thanks for your message! Our team will get back to you shortly.</p><span class="message-time">Admin · Just now</span>`;
    container.appendChild(reply);
    container.scrollTop = container.scrollHeight;
  }, 1500);
}

function handleFileUpload(e) {
  const files = e.target.files;
  if (files.length) showToast(files.length + ' file(s) uploaded successfully!');
}

// ── Charts ──
function renderBarChart() {
  const el = document.getElementById('revenueChart');
  if (!el) return;
  const vals = [65, 80, 55, 90, 75, 95, 85, 70, 88, 92, 78, 100];
  const months = ['J','F','M','A','M','J','J','A','S','O','N','D'];
  el.innerHTML = vals.map((v, i) => `<div class="chart-bar" style="height:${v}%;background:linear-gradient(180deg,var(--teal),var(--blue));opacity:${0.5 + v/200}"><span class="chart-bar-label">${months[i]}</span></div>`).join('');
}

function renderGrowthChart() {
  const el = document.getElementById('growthChart');
  if (!el) return;
  const vals = [20, 35, 30, 50, 45, 60, 55, 70, 65, 80, 75, 90];
  const months = ['J','F','M','A','M','J','J','A','S','O','N','D'];
  el.innerHTML = vals.map((v, i) => `<div class="chart-bar" style="height:${v}%;background:linear-gradient(180deg,var(--orange),#ff8c42);opacity:${0.5 + v/200}"><span class="chart-bar-label">${months[i]}</span></div>`).join('');
}

function renderDonut() {
  const el = document.getElementById('donutChart');
  if (!el) return;
  const analytics = projects.filter(p => p.type === 'Data Analytics').length;
  const dev = projects.filter(p => p.type === 'Web Development').length;
  const design = projects.filter(p => p.type === 'Web Designing').length;
  const total = analytics + dev + design;
  const p1 = (analytics / total) * 100;
  const p2 = (dev / total) * 100;
  const p3 = (design / total) * 100;
  el.style.background = `conic-gradient(var(--teal) 0% ${p1}%, var(--blue) ${p1}% ${p1 + p2}%, var(--orange) ${p1 + p2}% 100%)`;
}

// ── Scroll Animations ──
function runScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

// ── Navbar scroll effect ──
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
});

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  runScrollAnimations();
});
