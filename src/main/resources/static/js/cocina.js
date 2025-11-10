// Vista de Cocina
let pedidosCocina = [];

async function loadPedidosCocina() {
    try {
        const response = await apiRequest('/pedidos');
        if (response) {
            const todosPedidos = await response.json();
            pedidosCocina = todosPedidos.filter(p => 
                p.estado === 'PENDIENTE' || p.estado === 'EN_PREPARACION' || p.estado === 'LISTO_PARA_SERVIR'
            );
            renderPedidosCocina();
        }
    } catch (error) {
        console.error('Error cargando pedidos de cocina:', error);
    }
}

function renderPedidosCocina() {
    const grid = document.getElementById('pedidosCocina');
    if (pedidosCocina.length === 0) {
        grid.innerHTML = '<div class="col-12"><p class="text-center">No hay pedidos pendientes</p></div>';
        return;
    }
    
    grid.innerHTML = pedidosCocina.map(pedido => {
        const estadoClass = {
            'PENDIENTE': 'pedido-pendiente',
            'EN_PREPARACION': 'pedido-preparacion',
            'LISTO_PARA_SERVIR': 'pedido-listo'
        }[pedido.estado] || '';
        
        const detalles = pedido.detalles || [];
        
        return `
            <div class="card pedido-card ${estadoClass}">
                <div class="card-header d-flex justify-content-between">
                    <h5>Pedido #${pedido.id}</h5>
                    <span class="badge bg-${pedido.estado === 'PENDIENTE' ? 'warning' : pedido.estado === 'EN_PREPARACION' ? 'info' : 'success'}">${pedido.estado}</span>
                </div>
                <div class="card-body">
                    <p><strong>Mesa:</strong> ${pedido.mesa ? `Mesa ${pedido.mesa.numero}` : 'Para llevar'}</p>
                    <p><strong>Cliente:</strong> ${pedido.cliente ? `${pedido.cliente.nombre} ${pedido.cliente.apellido}` : 'Cliente general'}</p>
                    <hr>
                    <h6>Platillos:</h6>
                    <ul>
                        ${detalles.map(d => `<li>${d.platillo ? d.platillo.nombre : 'N/A'} x ${d.cantidad}</li>`).join('')}
                    </ul>
                    <hr>
                    <p><strong>Total:</strong> $${pedido.total.toFixed(2)}</p>
                    <div class="btn-group w-100" role="group">
                        ${pedido.estado === 'PENDIENTE' ? 
                            `<button class="btn btn-info" onclick="updateEstadoPedido(${pedido.id}, 'EN_PREPARACION')">En Preparación</button>` : 
                            pedido.estado === 'EN_PREPARACION' ?
                            `<button class="btn btn-success" onclick="updateEstadoPedido(${pedido.id}, 'LISTO_PARA_SERVIR')">Listo para Servir</button>` :
                            `<button class="btn btn-primary" onclick="updateEstadoPedido(${pedido.id}, 'SERVIDO')">Marcar como Servido</button>`
                        }
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

async function updateEstadoPedido(id, nuevoEstado) {
    try {
        const response = await apiRequest(`/pedidos/${id}/estado/${nuevoEstado}`, {
            method: 'PUT'
        });
        
        if (response && response.ok) {
            loadPedidosCocina();
        }
    } catch (error) {
        console.error('Error actualizando estado:', error);
        alert('Error al actualizar el estado del pedido');
    }
}

// Cargar pedidos al iniciar y actualizar cada 10 segundos
document.addEventListener('DOMContentLoaded', function() {
    loadPedidosCocina();
    setInterval(loadPedidosCocina, 10000);
});

