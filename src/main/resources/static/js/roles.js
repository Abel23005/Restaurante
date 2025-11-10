// Gestión de Roles
let roles = [];

async function loadRoles() {
    try {
        // Nota: Este endpoint necesitaría ser creado en el backend
        roles = [
            { id: 1, nombre: 'ROLE_USER', descripcion: 'Usuario estándar', usuarios: 0 },
            { id: 2, nombre: 'ROLE_MODERATOR', descripcion: 'Moderador', usuarios: 0 },
            { id: 3, nombre: 'ROLE_ADMIN', descripcion: 'Administrador', usuarios: 0 }
        ];
        renderRoles();
    } catch (error) {
        console.error('Error cargando roles:', error);
    }
}

function renderRoles() {
    const tbody = document.getElementById('rolesTable');
    if (roles.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="text-center">No hay roles registrados</td></tr>';
        return;
    }
    
    tbody.innerHTML = roles.map(rol => `
        <tr>
            <td>${rol.id}</td>
            <td>${rol.nombre}</td>
            <td>${rol.descripcion || '-'}</td>
            <td>${rol.usuarios || 0} usuario(s)</td>
        </tr>
    `).join('');
}

document.addEventListener('DOMContentLoaded', loadRoles);

