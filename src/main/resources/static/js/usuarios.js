// Gestión de Usuarios
let usuarios = [];

async function loadUsuarios() {
    try {
        // Nota: Este endpoint necesitaría ser creado en el backend
        usuarios = [];
        renderUsuarios();
    } catch (error) {
        console.error('Error cargando usuarios:', error);
    }
}

function renderUsuarios() {
    const tbody = document.getElementById('usuariosTable');
    if (usuarios.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center">No hay usuarios registrados. El módulo de usuarios requiere implementación en el backend.</td></tr>';
        return;
    }
    
    tbody.innerHTML = usuarios.map(usuario => `
        <tr>
            <td>${usuario.id}</td>
            <td>${usuario.username}</td>
            <td>${usuario.email}</td>
            <td>${usuario.roles ? usuario.roles.map(r => r.nombre).join(', ') : '-'}</td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editUsuario(${usuario.id})">
                    <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteUsuario(${usuario.id})">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

async function saveUsuario() {
    alert('El módulo de usuarios requiere implementación en el backend');
}

function editUsuario(id) {
    alert('El módulo de usuarios requiere implementación en el backend');
}

function deleteUsuario(id) {
    alert('El módulo de usuarios requiere implementación en el backend');
}

document.addEventListener('DOMContentLoaded', loadUsuarios);

