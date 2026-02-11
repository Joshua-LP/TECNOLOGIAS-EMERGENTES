/**
 * SecureHotel - Sistema de Seguridad de Información Hotelera
 * JavaScript Principal
 * Tecnologías Emergentes 2026 - Caso: Hotel Hyatt
 */

// ==================== ESTADO DE LA APLICACIÓN ====================
const AppState = {
    currentUser: null,
    currentSection: 'dashboard',
    data: {
        huespedes: [],
        accesos: [],
        incidentes: [],
        documentos: [],
        empleados: [],
        auditoria: []
    }
};

// ==================== DATOS DE DEMOSTRACIÓN ====================
const DemoData = {
    users: [
        { username: 'admin', password: 'admin123', name: 'Administrador', role: 'Administrador de Seguridad' },
        { username: 'recepcion', password: 'recepcion123', name: 'María López', role: 'Recepcionista' },
        { username: 'gerente', password: 'gerente123', name: 'Carlos Ruiz', role: 'Gerente de Hotel' }
    ],
    
    huespedes: [
        { id: 'H001', nombre: 'María González Pérez', tipo_doc: 'DNI', num_doc: '12345678A', email: 'm.gonzalez@email.com', habitacion: '101', checkin: '2026-02-08', checkout: '2026-02-12', estado: 'Cifrado' },
        { id: 'H002', nombre: 'Juan Carlos Mendoza', tipo_doc: 'Pasaporte', num_doc: 'AB1234567', email: 'jc.mendoza@email.com', habitacion: '205', checkin: '2026-02-07', checkout: '2026-02-10', estado: 'Cifrado' },
        { id: 'H003', nombre: 'Ana Lucía Fernández', tipo_doc: 'DNI', num_doc: '87654321B', email: 'ana.fernandez@email.com', habitacion: '302', checkin: '2026-02-09', checkout: '2026-02-15', estado: 'Cifrado' },
        { id: 'H004', nombre: 'Roberto Silva Torres', tipo_doc: 'Cédula', num_doc: '1234567890', email: 'r.silva@email.com', habitacion: '410', checkin: '2026-02-08', checkout: '2026-02-11', estado: 'Cifrado' },
        { id: 'H005', nombre: 'Elena Martínez Ruiz', tipo_doc: 'Pasaporte', num_doc: 'XY9876543', email: 'e.martinez@email.com', habitacion: '502', checkin: '2026-02-10', checkout: '2026-02-14', estado: 'Cifrado' }
    ],
    
    accesos: [
        { fecha: '2026-02-09 14:32:15', usuario: 'recepcion', area: 'Sistema PMS', ip: '192.168.1.45', estado: 'Exitoso', detalle: 'Login normal' },
        { fecha: '2026-02-09 14:28:05', usuario: 'admin', area: 'Panel de Seguridad', ip: '192.168.1.10', estado: 'Exitoso', detalle: 'Revisión de logs' },
        { fecha: '2026-02-09 14:15:33', usuario: 'desconocido', area: 'Base de Datos', ip: '45.123.67.89', estado: 'Bloqueado', detalle: 'IP no autorizada' },
        { fecha: '2026-02-09 13:45:20', usuario: 'gerente', area: 'Reportes Financieros', ip: '192.168.1.20', estado: 'Exitoso', detalle: 'Consulta de reportes' },
        { fecha: '2026-02-09 13:22:18', usuario: 'recepcion', area: 'Datos de Huéspedes', ip: '192.168.1.45', estado: 'Exitoso', detalle: 'Check-in nuevo huésped' },
        { fecha: '2026-02-09 12:55:42', usuario: 'hacker_attempt', area: 'Admin Panel', ip: '103.45.67.89', estado: 'Bloqueado', detalle: '3 intentos fallidos' },
        { fecha: '2026-02-09 11:30:00', usuario: 'backup_system', area: 'Base de Datos', ip: '192.168.1.5', estado: 'Exitoso', detalle: 'Backup automático' }
    ],
    
    incidentes: [
        { 
            id: 'INC001', 
            titulo: 'Intento de acceso no autorizado', 
            tipo: 'acceso_no_autorizado', 
            severidad: 'alto', 
            descripcion: 'Se detectaron múltiples intentos de acceso desde una IP externa no reconocida.', 
            sistemas: 'Panel de Administración',
            fecha: '2026-02-09 12:55:42',
            estado: 'Investigando'
        },
        { 
            id: 'INC002', 
            titulo: 'Posible phishing a empleado', 
            tipo: 'phishing', 
            severidad: 'medio', 
            descripcion: 'Un empleado reportó un correo sospechoso solicitando credenciales.', 
            sistemas: 'Correo corporativo',
            fecha: '2026-02-08 09:15:00',
            estado: 'Resuelto'
        },
        { 
            id: 'INC003', 
            titulo: 'Vulnerabilidad en software PMS', 
            tipo: 'otro', 
            severidad: 'critico', 
            descripcion: 'Se identificó una vulnerabilidad crítica en el sistema de gestión hotelera.', 
            sistemas: 'PMS Principal',
            fecha: '2026-02-07 16:30:00',
            estado: 'En proceso'
        }
    ],
    
    documentos: [
        { id: 'DOC001', nombre: 'Política de Seguridad 2026.pdf', categoria: 'Políticas', nivel: 'Interno', fecha: '2026-01-15', cifrado: true },
        { id: 'DOC002', nombre: 'Contratos Proveedores.zip', categoria: 'Contratos', nivel: 'Confidencial', fecha: '2026-02-01', cifrado: true },
        { id: 'DOC003', nombre: 'Manual PCI-DSS.pdf', categoria: 'Compliance', nivel: 'Interno', fecha: '2026-01-20', cifrado: false },
        { id: 'DOC004', nombre: 'Datos Huéspedes Q1.xlsx', categoria: 'Huéspedes', nivel: 'Restringido', fecha: '2026-02-05', cifrado: true },
        { id: 'DOC005', nombre: 'Procedimiento Backup.docx', categoria: 'Operaciones', nivel: 'Interno', fecha: '2026-01-28', cifrado: false },
        { id: 'DOC006', nombre: 'Auditoría ISO 27001.pdf', categoria: 'Compliance', nivel: 'Confidencial', fecha: '2026-02-08', cifrado: true }
    ],
    
    empleados: [
        { id: 'EMP001', nombre: 'Carlos Ruiz', cargo: 'Gerente General', depto: 'Dirección', nivel: 'Admin Total', ultimo_acceso: '2026-02-09 08:00', estado: 'Activo' },
        { id: 'EMP002', nombre: 'María López', cargo: 'Recepcionista', depto: 'Recepción', nivel: 'Datos Huéspedes', ultimo_acceso: '2026-02-09 14:32', estado: 'Activo' },
        { id: 'EMP003', nombre: 'Pedro Sánchez', cargo: 'Jefe de Seguridad IT', depto: 'Tecnología', nivel: 'Admin Sistema', ultimo_acceso: '2026-02-09 09:15', estado: 'Activo' },
        { id: 'EMP004', nombre: 'Laura García', cargo: 'Contadora', depto: 'Finanzas', nivel: 'Financiero', ultimo_acceso: '2026-02-08 17:30', estado: 'Activo' },
        { id: 'EMP005', nombre: 'Miguel Torres', cargo: 'Mantenimiento', depto: 'Operaciones', nivel: 'Básico', ultimo_acceso: '2026-02-09 07:00', estado: 'Activo' },
        { id: 'EMP006', nombre: 'Andrea Vega', cargo: 'Ex-Empleado', depto: 'Recepción', nivel: 'Revocado', ultimo_acceso: '2026-01-15 12:00', estado: 'Inactivo' }
    ],
    
    auditoria: [
        { fecha: '2026-02-09 14:35:22', usuario: 'recepcion', accion: 'Crear', recurso: 'Huésped: María González', ip: '192.168.1.45', resultado: 'Exitoso', detalles: 'Check-in completado' },
        { fecha: '2026-02-09 14:32:15', usuario: 'recepcion', accion: 'Login', recurso: 'Sistema PMS', ip: '192.168.1.45', resultado: 'Exitoso', detalles: 'Autenticación correcta' },
        { fecha: '2026-02-09 14:28:05', usuario: 'admin', accion: 'Leer', recurso: 'Logs de Seguridad', ip: '192.168.1.10', resultado: 'Exitoso', detalles: 'Revisión diaria' },
        { fecha: '2026-02-09 14:15:33', usuario: 'desconocido', accion: 'Login', recurso: 'Base de Datos', ip: '45.123.67.89', resultado: 'Bloqueado', detalles: 'IP en lista negra' },
        { fecha: '2026-02-09 13:45:20', usuario: 'gerente', accion: 'Exportar', recurso: 'Reporte Ocupación', ip: '192.168.1.20', resultado: 'Exitoso', detalles: 'PDF generado' },
        { fecha: '2026-02-09 12:55:42', usuario: 'hacker_attempt', accion: 'Login', recurso: 'Admin Panel', ip: '103.45.67.89', resultado: 'Fallido', detalles: '3 intentos incorrectos - Cuenta bloqueada' },
        { fecha: '2026-02-09 11:30:00', usuario: 'sistema', accion: 'Backup', recurso: 'Base de Datos', ip: '192.168.1.5', resultado: 'Exitoso', detalles: 'Backup incremental completado' },
        { fecha: '2026-02-09 10:00:00', usuario: 'admin', accion: 'Actualizar', recurso: 'Política Contraseñas', ip: '192.168.1.10', resultado: 'Exitoso', detalles: 'Mínimo 12 caracteres' }
    ]
};

// ==================== INICIALIZACIÓN ====================
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    // Cargar datos de demostración
    AppState.data = { ...DemoData };
    
    // Configurar event listeners
    setupLoginForm();
    setupNavigation();
    setupModals();
    setupLogout();
    
    // Verificar si hay sesión activa (para demo, no persistimos)
    checkSession();
}

// ==================== AUTENTICACIÓN ====================
function setupLoginForm() {
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
}

function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorElement = document.getElementById('login-error');
    
    // Buscar usuario
    const user = DemoData.users.find(u => u.username === username && u.password === password);
    
    if (user) {
        AppState.currentUser = user;
        errorElement.classList.add('hidden');
        
        // Actualizar UI con info de usuario
        document.getElementById('user-name').textContent = user.name;
        document.getElementById('user-role').textContent = user.role;
        
        // Registrar en auditoría
        addAuditLog('Login', 'Sistema', 'Exitoso', 'Inicio de sesión correcto');
        
        // Mostrar pantalla principal
        showMainScreen();
        
        // Mostrar toast
        showToast('Bienvenido, ' + user.name, 'success');
    } else {
        errorElement.textContent = 'Usuario o contraseña incorrectos';
        errorElement.classList.remove('hidden');
        
        // Registrar intento fallido
        addAuditLog('Login', 'Sistema', 'Fallido', 'Credenciales incorrectas para: ' + username);
    }
}

function showMainScreen() {
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('main-screen').classList.remove('hidden');
    
    // Cargar datos iniciales
    loadDashboard();
    loadHuespedes();
    loadAccesos();
    loadIncidentes();
    loadDocumentos();
    loadEmpleados();
    loadAuditoria();
}

function setupLogout() {
    const logoutBtn = document.getElementById('btn-logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
}

function handleLogout() {
    addAuditLog('Logout', 'Sistema', 'Exitoso', 'Cierre de sesión');
    
    AppState.currentUser = null;
    
    document.getElementById('main-screen').classList.add('hidden');
    document.getElementById('login-screen').classList.remove('hidden');
    
    // Limpiar formulario
    document.getElementById('login-form').reset();
    
    showToast('Sesión cerrada correctamente', 'info');
}

function checkSession() {
    // Para demo, siempre mostrar login
    document.getElementById('login-screen').classList.remove('hidden');
    document.getElementById('main-screen').classList.add('hidden');
}

// ==================== NAVEGACIÓN ====================
function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const section = this.dataset.section;
            navigateToSection(section);
        });
    });
}

function navigateToSection(sectionName) {
    // Actualizar estado
    AppState.currentSection = sectionName;
    
    // Actualizar navegación activa
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.section === sectionName) {
            item.classList.add('active');
        }
    });
    
    // Mostrar sección correspondiente
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById('section-' + sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Actualizar título
    const titles = {
        dashboard: 'Dashboard de Seguridad',
        huespedes: 'Gestión de Datos de Huéspedes',
        accesos: 'Control de Accesos',
        incidentes: 'Gestión de Incidentes',
        documentos: 'Documentos Seguros',
        empleados: 'Gestión de Empleados',
        riesgos: 'Análisis de Riesgos',
        auditoria: 'Registro de Auditoría',
        configuracion: 'Configuración del Sistema'
    };
    
    document.getElementById('section-title').textContent = titles[sectionName] || 'SecureHotel';
}

// ==================== MODALES ====================
function setupModals() {
    // Modal Huésped
    setupModal('modal-huesped', 'btn-nuevo-huesped', 'close-modal-huesped', 'btn-cancelar-huesped');
    document.getElementById('btn-guardar-huesped')?.addEventListener('click', saveHuesped);
    
    // Modal Incidente
    setupModal('modal-incidente', 'btn-reportar-incidente', 'close-modal-incidente', 'btn-cancelar-incidente');
    document.getElementById('btn-guardar-incidente')?.addEventListener('click', saveIncidente);
    
    // Modal Documento
    setupModal('modal-documento', 'btn-subir-documento', 'close-modal-documento', 'btn-cancelar-documento');
    document.getElementById('btn-guardar-documento')?.addEventListener('click', saveDocumento);
}

function setupModal(modalId, openBtnId, closeBtnId, cancelBtnId) {
    const modal = document.getElementById(modalId);
    const openBtn = document.getElementById(openBtnId);
    const closeBtn = document.getElementById(closeBtnId);
    const cancelBtn = document.getElementById(cancelBtnId);
    
    if (openBtn) {
        openBtn.addEventListener('click', () => openModal(modalId));
    }
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => closeModal(modalId));
    }
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => closeModal(modalId));
    }
    
    // Cerrar al hacer clic fuera
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modalId);
            }
        });
    }
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        // Limpiar formulario
        const form = modal.querySelector('form');
        if (form) {
            form.reset();
        }
    }
}

// ==================== DASHBOARD ====================
function loadDashboard() {
    // Los datos estáticos ya están en el HTML
    // Aquí se podrían cargar datos dinámicos desde una API
    updateSecurityScore();
}

function updateSecurityScore() {
    // Simular cálculo de puntuación de seguridad
    const score = 75;
    const scoreElement = document.getElementById('security-score');
    if (scoreElement) {
        scoreElement.textContent = score;
    }
    
    // Actualizar el círculo del medidor
    const meterFill = document.querySelector('.meter-fill');
    if (meterFill) {
        const offset = 283 - (283 * score / 100);
        meterFill.style.strokeDashoffset = offset;
    }
}

// ==================== HUÉSPEDES ====================
function loadHuespedes() {
    const tbody = document.getElementById('huespedes-body');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    AppState.data.huespedes.forEach(huesped => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${huesped.id}</td>
            <td><strong>${huesped.nombre}</strong></td>
            <td>${huesped.tipo_doc}: ${maskData(huesped.num_doc)}</td>
            <td>${maskEmail(huesped.email)}</td>
            <td>${huesped.habitacion}</td>
            <td>${formatDate(huesped.checkin)}</td>
            <td>${formatDate(huesped.checkout)}</td>
            <td><span class="badge badge-success"><i class="fas fa-lock"></i> ${huesped.estado}</span></td>
            <td>
                <button class="btn btn-sm btn-outline" onclick="viewHuesped('${huesped.id}')" title="Ver detalles">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn btn-sm btn-outline" onclick="editHuesped('${huesped.id}')" title="Editar">
                    <i class="fas fa-edit"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function saveHuesped() {
    const form = document.getElementById('form-huesped');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    const formData = new FormData(form);
    const newHuesped = {
        id: 'H' + String(AppState.data.huespedes.length + 1).padStart(3, '0'),
        nombre: formData.get('nombre'),
        tipo_doc: formData.get('tipo_documento'),
        num_doc: formData.get('num_documento'),
        email: formData.get('email'),
        habitacion: formData.get('habitacion'),
        checkin: formData.get('checkin'),
        checkout: formData.get('checkout'),
        estado: formData.get('cifrar_datos') ? 'Cifrado' : 'Sin cifrar'
    };
    
    AppState.data.huespedes.push(newHuesped);
    loadHuespedes();
    closeModal('modal-huesped');
    
    addAuditLog('Crear', 'Huésped: ' + newHuesped.nombre, 'Exitoso', 'Check-in realizado con cifrado AES-256');
    showToast('Huésped registrado correctamente con datos cifrados', 'success');
}

function viewHuesped(id) {
    const huesped = AppState.data.huespedes.find(h => h.id === id);
    if (huesped) {
        addAuditLog('Leer', 'Huésped: ' + huesped.nombre, 'Exitoso', 'Visualización de datos');
        showToast('Acceso registrado en auditoría', 'info');
    }
}

function editHuesped(id) {
    addAuditLog('Actualizar', 'Huésped ID: ' + id, 'Exitoso', 'Edición de datos');
    showToast('Función de edición - Acceso registrado', 'info');
}

// ==================== ACCESOS ====================
function loadAccesos() {
    const tbody = document.getElementById('accesos-body');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    AppState.data.accesos.forEach(acceso => {
        const tr = document.createElement('tr');
        const statusClass = acceso.estado === 'Exitoso' ? 'success' : 
                           acceso.estado === 'Bloqueado' ? 'danger' : 'warning';
        
        tr.innerHTML = `
            <td>${acceso.fecha}</td>
            <td>${acceso.usuario}</td>
            <td>${acceso.area}</td>
            <td><code>${acceso.ip}</code></td>
            <td><span class="badge badge-${statusClass}">${acceso.estado}</span></td>
            <td>${acceso.detalle}</td>
        `;
        tbody.appendChild(tr);
    });
}

// ==================== INCIDENTES ====================
function loadIncidentes() {
    const container = document.getElementById('incidents-list');
    if (!container) return;
    
    container.innerHTML = '';
    
    AppState.data.incidentes.forEach(incidente => {
        const severityClass = incidente.severidad === 'critico' ? 'critical' :
                             incidente.severidad === 'alto' ? 'high' :
                             incidente.severidad === 'medio' ? 'medium' : 'low';
        
        const card = document.createElement('div');
        card.className = `incident-card ${severityClass}`;
        card.innerHTML = `
            <div class="incident-icon">
                <i class="fas fa-${getIncidentIcon(incidente.tipo)}"></i>
            </div>
            <div class="incident-content">
                <div class="incident-header">
                    <span class="risk-level">${incidente.severidad.toUpperCase()}</span>
                    <h4>${incidente.titulo}</h4>
                </div>
                <p>${incidente.descripcion}</p>
                <div class="incident-meta">
                    <span><i class="fas fa-clock"></i> ${incidente.fecha}</span>
                    <span><i class="fas fa-server"></i> ${incidente.sistemas}</span>
                    <span class="badge badge-${getEstadoBadge(incidente.estado)}">${incidente.estado}</span>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function getIncidentIcon(tipo) {
    const icons = {
        'brecha_datos': 'database',
        'acceso_no_autorizado': 'user-slash',
        'malware': 'virus',
        'phishing': 'envelope',
        'denegacion_servicio': 'server',
        'otro': 'exclamation-triangle'
    };
    return icons[tipo] || 'exclamation-triangle';
}

function getEstadoBadge(estado) {
    const badges = {
        'Abierto': 'danger',
        'Investigando': 'warning',
        'En proceso': 'info',
        'Resuelto': 'success'
    };
    return badges[estado] || 'info';
}

function saveIncidente() {
    const form = document.getElementById('form-incidente');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    const formData = new FormData(form);
    const newIncidente = {
        id: 'INC' + String(AppState.data.incidentes.length + 1).padStart(3, '0'),
        titulo: formData.get('titulo'),
        tipo: formData.get('tipo'),
        severidad: formData.get('severidad'),
        descripcion: formData.get('descripcion'),
        sistemas: formData.get('sistemas') || 'No especificado',
        fecha: new Date().toISOString().slice(0, 19).replace('T', ' '),
        estado: 'Abierto'
    };
    
    AppState.data.incidentes.push(newIncidente);
    loadIncidentes();
    closeModal('modal-incidente');
    
    addAuditLog('Crear', 'Incidente: ' + newIncidente.titulo, 'Exitoso', 'Severidad: ' + newIncidente.severidad);
    showToast('Incidente reportado correctamente', 'warning');
}

// ==================== DOCUMENTOS ====================
function loadDocumentos() {
    const container = document.getElementById('documents-grid');
    if (!container) return;
    
    container.innerHTML = '';
    
    AppState.data.documentos.forEach(doc => {
        const card = document.createElement('div');
        card.className = 'doc-card';
        card.innerHTML = `
            <div class="doc-icon">
                <i class="fas fa-${getDocIcon(doc.nombre)}"></i>
            </div>
            <h4>${doc.nombre}</h4>
            <div class="doc-meta">
                <span>${doc.categoria}</span> • <span>${doc.nivel}</span>
            </div>
            <div class="doc-status">
                ${doc.cifrado ? '<i class="fas fa-lock"></i> Cifrado AES-256' : '<i class="fas fa-unlock"></i> Sin cifrar'}
            </div>
        `;
        container.appendChild(card);
    });
}

function getDocIcon(filename) {
    if (filename.endsWith('.pdf')) return 'file-pdf';
    if (filename.endsWith('.xlsx') || filename.endsWith('.xls')) return 'file-excel';
    if (filename.endsWith('.docx') || filename.endsWith('.doc')) return 'file-word';
    if (filename.endsWith('.zip') || filename.endsWith('.rar')) return 'file-archive';
    return 'file-alt';
}

function saveDocumento() {
    const form = document.getElementById('form-documento');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    const formData = new FormData(form);
    const fileInput = document.getElementById('file-upload');
    const fileName = fileInput.files[0]?.name || 'documento_nuevo.pdf';
    
    const newDoc = {
        id: 'DOC' + String(AppState.data.documentos.length + 1).padStart(3, '0'),
        nombre: fileName,
        categoria: formData.get('categoria'),
        nivel: formData.get('nivel'),
        fecha: new Date().toISOString().slice(0, 10),
        cifrado: formData.get('cifrar') === 'on'
    };
    
    AppState.data.documentos.push(newDoc);
    loadDocumentos();
    closeModal('modal-documento');
    
    addAuditLog('Crear', 'Documento: ' + newDoc.nombre, 'Exitoso', 'Nivel: ' + newDoc.nivel + (newDoc.cifrado ? ' (Cifrado)' : ''));
    showToast('Documento subido correctamente', 'success');
}

// ==================== EMPLEADOS ====================
function loadEmpleados() {
    const tbody = document.getElementById('empleados-body');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    AppState.data.empleados.forEach(empleado => {
        const tr = document.createElement('tr');
        const statusClass = empleado.estado === 'Activo' ? 'success' : 'danger';
        
        tr.innerHTML = `
            <td><strong>${empleado.nombre}</strong></td>
            <td>${empleado.cargo}</td>
            <td>${empleado.depto}</td>
            <td><span class="badge badge-info">${empleado.nivel}</span></td>
            <td>${empleado.ultimo_acceso}</td>
            <td><span class="badge badge-${statusClass}">${empleado.estado}</span></td>
            <td>
                <button class="btn btn-sm btn-outline" onclick="editEmpleadoPermisos('${empleado.id}')" title="Editar permisos">
                    <i class="fas fa-key"></i>
                </button>
                <button class="btn btn-sm btn-outline" onclick="viewEmpleadoHistorial('${empleado.id}')" title="Ver historial">
                    <i class="fas fa-history"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function editEmpleadoPermisos(id) {
    addAuditLog('Leer', 'Permisos Empleado ID: ' + id, 'Exitoso', 'Acceso a gestión de permisos');
    showToast('Módulo de permisos - Acceso registrado', 'info');
}

function viewEmpleadoHistorial(id) {
    addAuditLog('Leer', 'Historial Empleado ID: ' + id, 'Exitoso', 'Consulta de historial');
    showToast('Historial de accesos consultado', 'info');
}

// ==================== AUDITORÍA ====================
function loadAuditoria() {
    const tbody = document.getElementById('auditoria-body');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    AppState.data.auditoria.forEach(log => {
        const tr = document.createElement('tr');
        const resultClass = log.resultado === 'Exitoso' ? 'success' : 
                           log.resultado === 'Fallido' ? 'danger' : 'warning';
        
        tr.innerHTML = `
            <td>${log.fecha}</td>
            <td>${log.usuario}</td>
            <td><span class="badge badge-info">${log.accion}</span></td>
            <td>${log.recurso}</td>
            <td><code>${log.ip}</code></td>
            <td><span class="badge badge-${resultClass}">${log.resultado}</span></td>
            <td>${log.detalles}</td>
        `;
        tbody.appendChild(tr);
    });
}

function addAuditLog(accion, recurso, resultado, detalles) {
    const log = {
        fecha: new Date().toISOString().slice(0, 19).replace('T', ' '),
        usuario: AppState.currentUser?.username || 'sistema',
        accion: accion,
        recurso: recurso,
        ip: '192.168.1.100', // Simulado
        resultado: resultado,
        detalles: detalles
    };
    
    AppState.data.auditoria.unshift(log);
    loadAuditoria();
}

// ==================== UTILIDADES ====================
function maskData(data) {
    if (!data) return '';
    if (data.length <= 4) return '****';
    return data.slice(0, 2) + '*'.repeat(data.length - 4) + data.slice(-2);
}

function maskEmail(email) {
    if (!email) return '';
    const [user, domain] = email.split('@');
    const maskedUser = user.slice(0, 2) + '*'.repeat(Math.max(0, user.length - 2));
    return maskedUser + '@' + domain;
}

function formatDate(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function showLoading() {
    document.getElementById('loading')?.classList.remove('hidden');
}

function hideLoading() {
    document.getElementById('loading')?.classList.add('hidden');
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: 'check-circle',
        error: 'times-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    
    toast.innerHTML = `
        <i class="fas fa-${icons[type] || 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// ==================== EVENTOS GLOBALES ====================
// Cerrar modales con Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.active').forEach(modal => {
            modal.classList.remove('active');
        });
    }
});

// Sidebar toggle para móvil
document.getElementById('sidebar-toggle')?.addEventListener('click', () => {
    document.getElementById('sidebar')?.classList.toggle('open');
});

// Búsqueda global
document.getElementById('global-search')?.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    // Implementar búsqueda global
    console.log('Buscando:', query);
});

// Filtros de accesos
document.getElementById('filtro-acceso')?.addEventListener('change', (e) => {
    const filter = e.target.value;
    // Implementar filtrado
    console.log('Filtro de accesos:', filter);
});

// Filtros de incidentes
document.getElementById('filtro-incidente')?.addEventListener('change', (e) => {
    const filter = e.target.value;
    // Implementar filtrado
    console.log('Filtro de incidentes:', filter);
});

// Botón de backup
document.getElementById('btn-backup-now')?.addEventListener('click', () => {
    showLoading();
    setTimeout(() => {
        hideLoading();
        addAuditLog('Backup', 'Base de Datos', 'Exitoso', 'Backup manual completado');
        showToast('Backup completado exitosamente', 'success');
    }, 2000);
});

// Exportar auditoría
document.getElementById('btn-exportar-auditoria')?.addEventListener('click', () => {
    addAuditLog('Exportar', 'Logs de Auditoría', 'Exitoso', 'Exportación CSV');
    showToast('Exportando registros de auditoría...', 'info');
});

// ==================== EXPOSICIÓN GLOBAL ====================
// Hacer funciones disponibles globalmente para eventos onclick en HTML
window.viewHuesped = viewHuesped;
window.editHuesped = editHuesped;
window.editEmpleadoPermisos = editEmpleadoPermisos;
window.viewEmpleadoHistorial = viewEmpleadoHistorial;
