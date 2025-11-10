// Gestión de Platillos
let platillos = [];
let categorias = [];

async function loadPlatillos() {
    try {
        const response = await apiRequest('/platillos');
        if (response) {
            platillos = await response.json();
            renderPlatillos();
        }
    } catch (error) {
        console.error('Error cargando platillos:', error);
    }
}

async function loadCategorias() {
    try {
        const response = await apiRequest('/categorias');
        if (response) {
            categorias = await response.json();
            const select = document.getElementById('categoriaPlatillo');
            if (select) {
                select.innerHTML = '<option value="">Seleccionar categoría...</option>' +
                    categorias.map(c => `<option value="${c.id}">${c.nombre}</option>`).join('');
            }
        }
    } catch (error) {
        console.error('Error cargando categorías:', error);
    }
}

function renderPlatillos() {
    const tbody = document.getElementById('platillosTable');
    if (platillos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">No hay platillos registrados</td></tr>';
        return;
    }
    
    tbody.innerHTML = platillos.map(platillo => `
        <tr>
            <td>${platillo.id}</td>
            <td>${platillo.nombre}</td>
            <td>${platillo.descripcion || '-'}</td>
            <td>$${platillo.precio.toFixed(2)}</td>
            <td>${platillo.categoria ? platillo.categoria.nombre : '-'}</td>
            <td><span class="badge bg-${platillo.estado ? 'success' : 'danger'}">${platillo.estado ? 'Activo' : 'Inactivo'}</span></td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editPlatillo(${platillo.id})">
                    <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deletePlatillo(${platillo.id})">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

async function savePlatillo() {
    const platillo = {
        id: document.getElementById('platilloId').value || null,
        nombre: document.getElementById('nombrePlatillo').value,
        descripcion: document.getElementById('descripcionPlatillo').value,
        precio: parseFloat(document.getElementById('precioPlatillo').value),
        imagen: document.getElementById('imagenPlatillo').value,
        estado: document.getElementById('estadoPlatillo').checked,
        categoria: { id: parseInt(document.getElementById('categoriaPlatillo').value) }
    };
    
    try {
        const url = platillo.id ? `/platillos/${platillo.id}` : '/platillos';
        const method = platillo.id ? 'PUT' : 'POST';
        
        const response = await apiRequest(url, {
            method: method,
            body: JSON.stringify(platillo)
        });
        
        if (response && response.ok) {
            bootstrap.Modal.getInstance(document.getElementById('modalPlatillo')).hide();
            document.getElementById('platilloForm').reset();
            loadPlatillos();
        }
    } catch (error) {
        console.error('Error guardando platillo:', error);
        alert('Error al guardar el platillo');
    }
}

async function editPlatillo(id) {
    const platillo = platillos.find(p => p.id === id);
    if (platillo) {
        document.getElementById('platilloId').value = platillo.id;
        document.getElementById('nombrePlatillo').value = platillo.nombre;
        document.getElementById('descripcionPlatillo').value = platillo.descripcion || '';
        document.getElementById('precioPlatillo').value = platillo.precio;
        document.getElementById('imagenPlatillo').value = platillo.imagen || '';
        document.getElementById('estadoPlatillo').checked = platillo.estado;
        document.getElementById('categoriaPlatillo').value = platillo.categoria ? platillo.categoria.id : '';
        document.getElementById('modalPlatilloTitle').textContent = 'Editar Platillo';
        new bootstrap.Modal(document.getElementById('modalPlatillo')).show();
    }
}

async function deletePlatillo(id) {
    if (confirm('¿Estás seguro de eliminar este platillo?')) {
        try {
            const response = await apiRequest(`/platillos/${id}`, { method: 'DELETE' });
            if (response && response.ok) {
                loadPlatillos();
            }
        } catch (error) {
            console.error('Error eliminando platillo:', error);
            alert('Error al eliminar el platillo');
        }
    }
}

// Limpiar formulario al cerrar modal
document.getElementById('modalPlatillo').addEventListener('hidden.bs.modal', function() {
    document.getElementById('platilloForm').reset();
    document.getElementById('platilloId').value = '';
    document.getElementById('modalPlatilloTitle').textContent = 'Nuevo Platillo';
});

// Cargar datos al iniciar
document.addEventListener('DOMContentLoaded', function() {
    loadPlatillos();
    loadCategorias();
});

