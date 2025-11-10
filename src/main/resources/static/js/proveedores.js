// Gestión de Proveedores
let proveedores = [];

async function loadProveedores() {
    try {
        // Nota: Este endpoint necesitaría ser creado en el backend
        proveedores = [];
        renderProveedores();
    } catch (error) {
        console.error('Error cargando proveedores:', error);
    }
}

function renderProveedores() {
    const tbody = document.getElementById('proveedoresTable');
    if (proveedores.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center">No hay proveedores registrados. El módulo de proveedores requiere implementación en el backend.</td></tr>';
        return;
    }
    
    tbody.innerHTML = proveedores.map(proveedor => `
        <tr>
            <td>${proveedor.id}</td>
            <td>${proveedor.nombre}</td>
            <td>${proveedor.contacto}</td>
            <td>${proveedor.telefono}</td>
            <td>${proveedor.email}</td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editProveedor(${proveedor.id})">
                    <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteProveedor(${proveedor.id})">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

async function saveProveedor() {
    alert('El módulo de proveedores requiere implementación en el backend');
}

function editProveedor(id) {
    alert('El módulo de proveedores requiere implementación en el backend');
}

function deleteProveedor(id) {
    alert('El módulo de proveedores requiere implementación en el backend');
}

document.addEventListener('DOMContentLoaded', loadProveedores);

