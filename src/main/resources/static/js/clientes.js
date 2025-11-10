// Gestión de Clientes
let clientes = [];

async function loadClientes() {
    try {
        const response = await apiRequest('/clientes');
        if (response) {
            clientes = await response.json();
            renderClientes();
        }
    } catch (error) {
        console.error('Error cargando clientes:', error);
    }
}

function renderClientes() {
    const tbody = document.getElementById('clientesTable');
    if (clientes.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center">No hay clientes registrados</td></tr>';
        return;
    }
    
    tbody.innerHTML = clientes.map(cliente => `
        <tr>
            <td>${cliente.id}</td>
            <td>${cliente.nombre}</td>
            <td>${cliente.apellido}</td>
            <td>${cliente.email}</td>
            <td>${cliente.telefono || '-'}</td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editCliente(${cliente.id})">
                    <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteCliente(${cliente.id})">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

async function saveCliente() {
    const cliente = {
        id: document.getElementById('clienteId').value || null,
        nombre: document.getElementById('nombre').value,
        apellido: document.getElementById('apellido').value,
        email: document.getElementById('email').value,
        telefono: document.getElementById('telefono').value
    };
    
    try {
        const url = cliente.id ? `/clientes/${cliente.id}` : '/clientes';
        const method = cliente.id ? 'PUT' : 'POST';
        
        const response = await apiRequest(url, {
            method: method,
            body: JSON.stringify(cliente)
        });
        
        if (response && response.ok) {
            bootstrap.Modal.getInstance(document.getElementById('modalCliente')).hide();
            document.getElementById('clienteForm').reset();
            loadClientes();
        }
    } catch (error) {
        console.error('Error guardando cliente:', error);
        alert('Error al guardar el cliente');
    }
}

async function editCliente(id) {
    const cliente = clientes.find(c => c.id === id);
    if (cliente) {
        document.getElementById('clienteId').value = cliente.id;
        document.getElementById('nombre').value = cliente.nombre;
        document.getElementById('apellido').value = cliente.apellido;
        document.getElementById('email').value = cliente.email;
        document.getElementById('telefono').value = cliente.telefono || '';
        document.getElementById('modalClienteTitle').textContent = 'Editar Cliente';
        new bootstrap.Modal(document.getElementById('modalCliente')).show();
    }
}

async function deleteCliente(id) {
    if (confirm('¿Estás seguro de eliminar este cliente?')) {
        try {
            const response = await apiRequest(`/clientes/${id}`, { method: 'DELETE' });
            if (response && response.ok) {
                loadClientes();
            }
        } catch (error) {
            console.error('Error eliminando cliente:', error);
            alert('Error al eliminar el cliente');
        }
    }
}

// Limpiar formulario al cerrar modal
document.getElementById('modalCliente').addEventListener('hidden.bs.modal', function() {
    document.getElementById('clienteForm').reset();
    document.getElementById('clienteId').value = '';
    document.getElementById('modalClienteTitle').textContent = 'Nuevo Cliente';
});

// Cargar clientes al iniciar
document.addEventListener('DOMContentLoaded', loadClientes);

