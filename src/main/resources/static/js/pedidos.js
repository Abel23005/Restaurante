// Gestión de Pedidos
let pedidos = [];
let mesas = [];
let clientes = [];
let platillos = [];

async function loadPedidos() {
    try {
        const response = await apiRequest('/pedidos');
        if (response) {
            pedidos = await response.json();
            renderPedidos();
        }
    } catch (error) {
        console.error('Error cargando pedidos:', error);
    }
}

async function loadMesas() {
    try {
        const response = await apiRequest('/mesas');
        if (response) {
            mesas = await response.json();
            const select = document.getElementById('mesaPedido');
            if (select) {
                select.innerHTML = '<option value="">Seleccionar mesa...</option>' +
                    mesas.map(m => `<option value="${m.id}">Mesa ${m.numero} - ${m.estado}</option>`).join('');
            }
        }
    } catch (error) {
        console.error('Error cargando mesas:', error);
    }
}

async function loadClientes() {
    try {
        const response = await apiRequest('/clientes');
        if (response) {
            clientes = await response.json();
            const select = document.getElementById('clientePedido');
            if (select) {
                select.innerHTML = '<option value="">Seleccionar cliente...</option>' +
                    clientes.map(c => `<option value="${c.id}">${c.nombre} ${c.apellido}</option>`).join('');
            }
        }
    } catch (error) {
        console.error('Error cargando clientes:', error);
    }
}

async function loadPlatillos() {
    try {
        const response = await apiRequest('/platillos');
        if (response) {
            platillos = await response.json();
            const select = document.getElementById('platillosPedido');
            if (select) {
                select.innerHTML = platillos.map(p => `<option value="${p.id}">${p.nombre} - $${p.precio}</option>`).join('');
            }
        }
    } catch (error) {
        console.error('Error cargando platillos:', error);
    }
}

function renderPedidos() {
    const tbody = document.getElementById('pedidosTable');
    if (pedidos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">No hay pedidos registrados</td></tr>';
        return;
    }
    
    tbody.innerHTML = pedidos.map(pedido => {
        const estadoBadge = {
            'PENDIENTE': 'warning',
            'EN_PREPARACION': 'info',
            'LISTO_PARA_SERVIR': 'success',
            'SERVIDO': 'primary',
            'CERRADO': 'secondary',
            'CANCELADO': 'danger'
        }[pedido.estado] || 'secondary';
        
        return `
            <tr>
                <td>${pedido.id}</td>
                <td>${pedido.mesa ? `Mesa ${pedido.mesa.numero}` : '-'}</td>
                <td>${pedido.cliente ? `${pedido.cliente.nombre} ${pedido.cliente.apellido}` : '-'}</td>
                <td><span class="badge bg-${estadoBadge}">${pedido.estado}</span></td>
                <td>$${pedido.total.toFixed(2)}</td>
                <td>${new Date(pedido.fechaCreacion).toLocaleString()}</td>
                <td>
                    <button class="btn btn-sm btn-info" onclick="viewPedido(${pedido.id})">
                        <i class="bi bi-eye"></i>
                    </button>
                    <button class="btn btn-sm btn-warning" onclick="updateEstadoPedido(${pedido.id})">
                        <i class="bi bi-arrow-repeat"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

async function savePedido() {
    const mesaId = document.getElementById('mesaPedido').value;
    const clienteId = document.getElementById('clientePedido').value;
    const platillosIds = Array.from(document.getElementById('platillosPedido').selectedOptions).map(o => o.value);
    const notas = document.getElementById('notasPedido').value;
    
    if (!mesaId) {
        alert('Debes seleccionar una mesa');
        return;
    }
    
    if (platillosIds.length === 0) {
        alert('Debes seleccionar al menos un platillo');
        return;
    }
    
    const pedido = {
        mesa: { id: parseInt(mesaId) },
        cliente: clienteId ? { id: parseInt(clienteId) } : null,
        notas: notas,
        detalles: platillosIds.map(pid => {
            const platillo = platillos.find(p => p.id == pid);
            return {
                platillo: { id: parseInt(pid) },
                cantidad: 1,
                precio: platillo.precio
            };
        })
    };
    
    try {
        const response = await apiRequest('/pedidos', {
            method: 'POST',
            body: JSON.stringify(pedido)
        });
        
        if (response && response.ok) {
            bootstrap.Modal.getInstance(document.getElementById('modalPedido')).hide();
            document.getElementById('pedidoForm').reset();
            loadPedidos();
        }
    } catch (error) {
        console.error('Error guardando pedido:', error);
        alert('Error al guardar el pedido');
    }
}

async function updateEstadoPedido(id) {
    const pedido = pedidos.find(p => p.id === id);
    if (!pedido) return;
    
    const estados = ['PENDIENTE', 'EN_PREPARACION', 'LISTO_PARA_SERVIR', 'SERVIDO', 'CERRADO', 'CANCELADO'];
    const estadoActual = pedido.estado;
    const indiceActual = estados.indexOf(estadoActual);
    const siguienteEstado = estados[indiceActual + 1] || estados[0];
    
    try {
        const response = await apiRequest(`/pedidos/${id}/estado/${siguienteEstado}`, {
            method: 'PUT'
        });
        
        if (response && response.ok) {
            loadPedidos();
        }
    } catch (error) {
        console.error('Error actualizando estado:', error);
        alert('Error al actualizar el estado del pedido');
    }
}

// Cargar datos al iniciar
document.addEventListener('DOMContentLoaded', function() {
    loadPedidos();
    loadMesas();
    loadClientes();
    loadPlatillos();
    
    // Actualizar cada 30 segundos
    setInterval(loadPedidos, 30000);
});

