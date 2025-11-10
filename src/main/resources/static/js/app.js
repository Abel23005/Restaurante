// Funciones generales de la aplicación
const API_BASE_URL = '/api';

// Verificar autenticación
function checkAuth() {
    const token = localStorage.getItem('token');
    if (!token && window.location.pathname !== '/login') {
        window.location.href = '/login';
    }
}

// Función para hacer peticiones autenticadas
async function apiRequest(url, options = {}) {
    const token = localStorage.getItem('token');
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };
    
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    
    const response = await fetch(`${API_BASE_URL}${url}`, {
        ...options,
        headers
    });
    
    if (response.status === 401) {
        logout();
        return null;
    }
    
    return response;
}

// Cargar estadísticas del dashboard
async function loadDashboardStats() {
    try {
        // Cargar mesas ocupadas
        const mesasResponse = await apiRequest('/mesas');
        if (mesasResponse) {
            const mesas = await mesasResponse.json();
            const ocupadas = mesas.filter(m => m.estado === 'OCUPADA').length;
            document.getElementById('mesasOcupadas').textContent = ocupadas;
        }
        
        // Cargar pedidos pendientes
        const pedidosResponse = await apiRequest('/pedidos');
        if (pedidosResponse) {
            const pedidos = await pedidosResponse.json();
            const pendientes = pedidos.filter(p => p.estado === 'PENDIENTE' || p.estado === 'EN_PREPARACION').length;
            document.getElementById('pedidosPendientes').textContent = pendientes;
        }
    } catch (error) {
        console.error('Error cargando estadísticas:', error);
    }
}

// Función global para logout
window.logout = function() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('roles');
    window.location.href = '/login';
};

// Inicializar cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    if (window.location.pathname === '/dashboard') {
        loadDashboardStats();
        setInterval(loadDashboardStats, 30000); // Actualizar cada 30 segundos
    }
});

