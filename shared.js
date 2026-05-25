// shared.js - Navbar y utilidades compartidas para Panadería Don Freddy

function initShared() {
  // Verificar sesión
  const user = JSON.parse(localStorage.getItem('dfUser') || 'null');
  if (!user && !window.location.pathname.endsWith('index.html') && window.location.pathname !== '/') {
    // Allow access for demo
  }

  // Inicializar datos si no existen
  if (!localStorage.getItem('df_productos')) {
    localStorage.setItem('df_productos', JSON.stringify([
      { id: 1, nombre: 'Pan Blanco', precio: 2.50, categoria: 'Pan', emoji: '🍞', stock: 100 },
      { id: 2, nombre: 'Pan Integral', precio: 3.00, categoria: 'Pan', emoji: '🍞', stock: 80 },
      { id: 3, nombre: 'Croissant', precio: 5.00, categoria: 'Hojaldres', emoji: '🥐', stock: 40 },
      { id: 4, nombre: 'Empanada de Queso', precio: 4.50, categoria: 'Empanadas', emoji: '🥟', stock: 50 },
      { id: 5, nombre: 'Empanada de Carne', precio: 5.00, categoria: 'Empanadas', emoji: '🥟', stock: 50 },
      { id: 6, nombre: 'Torta de Chocolate', precio: 35.00, categoria: 'Tortas', emoji: '🎂', stock: 10 },
      { id: 7, nombre: 'Torta de Vainilla', precio: 32.00, categoria: 'Tortas', emoji: '🎂', stock: 10 },
      { id: 8, nombre: 'Galletas de Avena', precio: 8.00, categoria: 'Galletas', emoji: '🍪', stock: 60 },
      { id: 9, nombre: 'Galletas de Choco', precio: 9.00, categoria: 'Galletas', emoji: '🍪', stock: 60 },
      { id: 10, nombre: 'Pan de Yema', precio: 3.50, categoria: 'Pan', emoji: '🍞', stock: 70 },
      { id: 11, nombre: 'Rosquillas', precio: 4.00, categoria: 'Dulces', emoji: '🍩', stock: 45 },
      { id: 12, nombre: 'Bizcocho', precio: 12.00, categoria: 'Dulces', emoji: '🧁', stock: 30 },
    ]));
  }
  if (!localStorage.getItem('df_clientes')) {
    localStorage.setItem('df_clientes', JSON.stringify([
      { id: 1, nombre: 'María González', ci: '12345678', telefono: '77712345', email: 'maria@gmail.com', direccion: 'Av. Cristo Redentor #123', fecha_registro: '2024-01-15' },
      { id: 2, nombre: 'Carlos Pérez', ci: '87654321', telefono: '76698765', email: 'carlos@gmail.com', direccion: 'Barrio Las Palmas #45', fecha_registro: '2024-02-20' },
      { id: 3, nombre: 'Ana Rodríguez', ci: '11223344', telefono: '71111234', email: 'ana@gmail.com', direccion: 'Av. Banzer #789', fecha_registro: '2024-03-10' },
    ]));
  }
  if (!localStorage.getItem('df_ventas')) {
    const hoy = new Date().toISOString().split('T')[0];
    localStorage.setItem('df_ventas', JSON.stringify([
      { id: 1, cliente_id: 1, cliente_nombre: 'María González', fecha: hoy, items: [{producto:'Pan Blanco',cantidad:5,precio:2.50},{producto:'Croissant',cantidad:2,precio:5.00}], total: 22.50, pago: 'efectivo', estado: 'pagado' },
      { id: 2, cliente_id: 2, cliente_nombre: 'Carlos Pérez', fecha: hoy, items: [{producto:'Empanada de Carne',cantidad:3,precio:5.00},{producto:'Galletas de Avena',cantidad:2,precio:8.00}], total: 31.00, pago: 'qr', estado: 'pagado' },
      { id: 3, cliente_id: 3, cliente_nombre: 'Ana Rodríguez', fecha: hoy, items: [{producto:'Torta de Chocolate',cantidad:1,precio:35.00}], total: 35.00, pago: 'pendiente', estado: 'pendiente' },
    ]));
  }

  return user;
}

function renderNavbar(paginaActiva) {
  const user = JSON.parse(localStorage.getItem('dfUser') || '{"nombre":"Usuario","rol":"ventas"}');
  const esAdmin = user.rol === 'admin';
  
  const navItems = [
    { id: 'dashboard', href: 'dashboard.html', icon: '🏠', label: 'Inicio' },
    { id: 'productos', href: 'productos.html', icon: '🛒', label: 'Productos' },
    { id: 'clientes', href: 'clientes.html', icon: '👥', label: 'Clientes' },
    { id: 'ventas', href: 'ventas.html', icon: '📋', label: 'Ventas' },
    ...(esAdmin ? [{ id: 'resultados', href: 'resultados.html', icon: '📊', label: 'Resultados' }] : []),
  ];

  const html = `
  <nav class="navbar">
    <div class="nav-brand">
      <span class="nav-logo">🍞</span>
      <div>
        <div class="nav-name">Don Freddy</div>
        <div class="nav-sub">Panadería</div>
      </div>
    </div>
    <div class="nav-links">
      ${navItems.map(item => `
        <a href="${item.href}" class="nav-link ${paginaActiva === item.id ? 'active' : ''}">
          <span class="nav-icon">${item.icon}</span>
          <span>${item.label}</span>
        </a>
      `).join('')}
    </div>
    <div class="nav-user">
      <div class="nav-user-info">
        <div class="nav-user-name">${user.nombre}</div>
        <div class="nav-user-role">${esAdmin ? '👑 Admin' : '🧑‍💼 Ventas'}</div>
      </div>
      <button class="btn-logout" onclick="cerrarSesion()" title="Salir">⏻</button>
    </div>
  </nav>`;
  return html;
}

function cerrarSesion() {
  if(confirm('¿Cerrar sesión?')) {
    localStorage.removeItem('dfUser');
    window.location.href = 'index.html';
  }
}

const NAV_CSS = `
  .navbar {
    position: fixed; top: 0; left: 0; right: 0;
    height: 64px; z-index: 100;
    display: flex; align-items: center;
    padding: 0 24px; gap: 24px;
    background: var(--dark);
    box-shadow: 0 2px 20px rgba(0,0,0,0.3);
  }
  .nav-brand {
    display: flex; align-items: center; gap: 10px;
    text-decoration: none; margin-right: 8px;
  }
  .nav-logo { font-size: 28px; }
  .nav-name { color: var(--golden); font-family:'Playfair Display',serif; font-weight:700; font-size:16px; line-height:1.2; }
  .nav-sub { color: rgba(255,255,255,0.4); font-size:11px; letter-spacing:1px; text-transform:uppercase; }
  .nav-links { display:flex; gap:4px; flex:1; }
  .nav-link {
    display:flex; align-items:center; gap:6px;
    padding:8px 14px; border-radius:8px;
    color: rgba(255,255,255,0.6); text-decoration:none;
    font-size:13px; font-weight:600;
    transition: all 0.2s;
  }
  .nav-link:hover { background: rgba(255,255,255,0.08); color:white; }
  .nav-link.active { background: var(--golden); color: var(--dark); }
  .nav-icon { font-size:16px; }
  .nav-user { display:flex; align-items:center; gap:12px; margin-left:auto; }
  .nav-user-name { color:white; font-size:13px; font-weight:700; }
  .nav-user-role { color: var(--golden); font-size:11px; }
  .btn-logout {
    width:36px; height:36px;
    background: rgba(255,255,255,0.08);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius:8px; color:rgba(255,255,255,0.6);
    font-size:16px; cursor:pointer;
    transition:all 0.2s;
  }
  .btn-logout:hover { background:rgba(192,82,43,0.3); color:#ff6b6b; }
  .page-content { padding-top: 80px; }

  /* ================= RESPONSIVO PARA CELULARES ================= */
  @media (max-width: 768px) {
    .navbar {
      top: auto; bottom: 0; height: 60px;
      padding: 0 8px; gap: 0;
      justify-content: space-around;
    }
    .nav-brand, .nav-user-info { display: none; }
    .nav-links { width: 100%; justify-content: space-around; gap: 0; }
    .nav-link {
      flex-direction: column; gap: 2px;
      padding: 6px 0; font-size: 10px;
      flex: 1; text-align: center;
    }
    .nav-icon { font-size: 18px; }
    .nav-user { margin-left: 0; }
    .btn-logout { width: 32px; height: 32px; font-size: 14px; }
    .page-content { padding-top: 16px !important; padding-bottom: 80px !important; }
  }
`;