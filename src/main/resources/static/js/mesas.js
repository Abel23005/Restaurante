// Gestión de Mesas
let mesas = [];

async function loadMesas() {
    try {
        const response = await apiRequest('/mesas');
        if (response) {
            mesas = await response.json();
            renderMesas();
        }
    } catch (error) {
        console.error('Error cargando mesas:', error);
    }
}

function renderMesas() {
    const grid = document.getElementById('mesasGrid');
    if (mesas.length === 0) {
        grid.innerHTML = '<div class="col-12"><p class="text-center">No hay mesas registradas</p></div>';
        return;
    }
    
    grid.innerHTML = mesas.map(mesa => {
        const estadoClass = {
            'DISPONIBLE': 'mesa-disponible',
            'OCUPADA': 'mesa-ocupada',
            'RESERVADA': 'mesa-reservada',
            'MANTENIMIENTO': 'mesa-mantenimiento'
        }[mesa.estado] || '';
        
        const estadoIcon = {
            'DISPONIBLE': 'bi-check-circle',
            'OCUPADA': 'bi-x-circle',
            'RESERVADA': 'bi-clock',
            'MANTENIMIENTO': 'bi-tools'
        }[mesa.estado] || '';
        
        return `
            <div class="col-md-3 mb-3">
                <div class="card mesa-card ${estadoClass}" onclick="selectMesa(${mesa.id})">
                    <div class="card-body text-center">
                        <i class="bi ${estadoIcon} fs-1 mb-2"></i>
                        <h5 class="card-title">Mesa ${mesa.numero}</h5>
                        <p class="card-text">
                            <small>Capacidad: ${mesa.capacidad} personas</small><br>
                            <span class="badge bg-${mesa.estado === 'DISPONIBLE' ? 'success' : mesa.estado === 'OCUPADA' ? 'danger' : mesa.estado === 'RESERVADA' ? 'warning' : 'info'}">${mesa.estado}</span>
                        </p>
                        <div class="btn-group" role="group" onclick="event.stopPropagation()">
                            <button class="btn btn-sm btn-warning" onclick="editMesa(${mesa.id})">
                                <i class="bi bi-pencil"></i>
                            </button>
                            <button class="btn btn-sm btn-danger" onclick="deleteMesa(${mesa.id})">
                                <i class="bi bi-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

async function saveMesa() {
    const mesa = {
        id: document.getElementById('mesaId').value || null,
        numero: document.getElementById('numeroMesa').value,
        capacidad: parseInt(document.getElementById('capacidad').value),
        estado: document.getElementById('estadoMesa').value
    };
    
    try {
        const url = mesa.id ? `/mesas/${mesa.id}` : '/mesas';
        const method = mesa.id ? 'PUT' : 'POST';
        
        const response = await apiRequest(url, {
            method: method,
            body: JSON.stringify(mesa)
        });
        
        if (response && response.ok) {
            bootstrap.Modal.getInstance(document.getElementById('modalMesa')).hide();
            document.getElementById('mesaForm').reset();
            loadMesas();
        }
    } catch (error) {
        console.error('Error guardando mesa:', error);
        alert('Error al guardar la mesa');
    }
}

async function editMesa(id) {
    const mesa = mesas.find(m => m.id === id);
    if (mesa) {
        document.getElementById('mesaId').value = mesa.id;
        document.getElementById('numeroMesa').value = mesa.numero;
        document.getElementById('capacidad').value = mesa.capacidad;
        document.getElementById('estadoMesa').value = mesa.estado;
        document.getElementById('modalMesaTitle').textContent = 'Editar Mesa';
        new bootstrap.Modal(document.getElementById('modalMesa')).show();
    }
}

async function deleteMesa(id) {
    if (confirm('¿Estás seguro de eliminar esta mesa?')) {
        try {
            const response = await apiRequest(`/mesas/${id}`, { method: 'DELETE' });
            if (response && response.ok) {
                loadMesas();
            }
        } catch (error) {
            console.error('Error eliminando mesa:', error);
            alert('Error al eliminar la mesa');
        }
    }
}

function selectMesa(id) {
    // Redirigir a crear pedido con esta mesa
    window.location.href = `/pedidos?mesa=${id}`;
}

// Limpiar formulario al cerrar modal
document.getElementById('modalMesa').addEventListener('hidden.bs.modal', function() {
    document.getElementById('mesaForm').reset();
    document.getElementById('mesaId').value = '';
    document.getElementById('modalMesaTitle').textContent = 'Nueva Mesa';
});

// Cargar mesas al iniciar
document.addEventListener('DOMContentLoaded', loadMesas);

