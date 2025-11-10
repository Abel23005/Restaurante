// Gestión de Categorías
let categorias = [];

async function loadCategorias() {
    try {
        const response = await apiRequest('/categorias');
        if (response) {
            categorias = await response.json();
            renderCategorias();
        }
    } catch (error) {
        console.error('Error cargando categorías:', error);
    }
}

function renderCategorias() {
    const tbody = document.getElementById('categoriasTable');
    if (categorias.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="text-center">No hay categorías registradas</td></tr>';
        return;
    }
    
    tbody.innerHTML = categorias.map(categoria => `
        <tr>
            <td>${categoria.id}</td>
            <td>${categoria.nombre}</td>
            <td>${categoria.fechaCreacion ? new Date(categoria.fechaCreacion).toLocaleDateString() : '-'}</td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editCategoria(${categoria.id})">
                    <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteCategoria(${categoria.id})">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

async function saveCategoria() {
    const categoria = {
        id: document.getElementById('categoriaId').value || null,
        nombre: document.getElementById('nombreCategoria').value
    };
    
    try {
        const url = categoria.id ? `/categorias/${categoria.id}` : '/categorias';
        const method = categoria.id ? 'PUT' : 'POST';
        
        const response = await apiRequest(url, {
            method: method,
            body: JSON.stringify(categoria)
        });
        
        if (response && response.ok) {
            bootstrap.Modal.getInstance(document.getElementById('modalCategoria')).hide();
            document.getElementById('categoriaForm').reset();
            loadCategorias();
        }
    } catch (error) {
        console.error('Error guardando categoría:', error);
        alert('Error al guardar la categoría');
    }
}

async function editCategoria(id) {
    const categoria = categorias.find(c => c.id === id);
    if (categoria) {
        document.getElementById('categoriaId').value = categoria.id;
        document.getElementById('nombreCategoria').value = categoria.nombre;
        document.getElementById('modalCategoriaTitle').textContent = 'Editar Categoría';
        new bootstrap.Modal(document.getElementById('modalCategoria')).show();
    }
}

async function deleteCategoria(id) {
    if (confirm('¿Estás seguro de eliminar esta categoría?')) {
        try {
            const response = await apiRequest(`/categorias/${id}`, { method: 'DELETE' });
            if (response && response.ok) {
                loadCategorias();
            }
        } catch (error) {
            console.error('Error eliminando categoría:', error);
            alert('Error al eliminar la categoría');
        }
    }
}

// Limpiar formulario al cerrar modal
document.getElementById('modalCategoria').addEventListener('hidden.bs.modal', function() {
    document.getElementById('categoriaForm').reset();
    document.getElementById('categoriaId').value = '';
    document.getElementById('modalCategoriaTitle').textContent = 'Nueva Categoría';
});

// Cargar categorías al iniciar
document.addEventListener('DOMContentLoaded', loadCategorias);

