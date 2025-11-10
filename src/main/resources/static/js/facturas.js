// Gestión de Facturas
let facturas = [];

async function loadFacturas() {
    try {
        const response = await apiRequest('/pedidos');
        if (response) {
            const todosPedidos = await response.json();
            facturas = todosPedidos.filter(p => p.estado === 'CERRADO');
            renderFacturas();
        }
    } catch (error) {
        console.error('Error cargando facturas:', error);
    }
}

function renderFacturas() {
    const tbody = document.getElementById('facturasTable');
    if (facturas.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">No hay facturas registradas</td></tr>';
        return;
    }
    
    tbody.innerHTML = facturas.map(factura => `
        <tr>
            <td>FAC-${factura.id}</td>
            <td>Pedido #${factura.id}</td>
            <td>${factura.cliente ? `${factura.cliente.nombre} ${factura.cliente.apellido}` : 'Cliente general'}</td>
            <td>${new Date(factura.fechaCierre).toLocaleString()}</td>
            <td>$${factura.total.toFixed(2)}</td>
            <td>Efectivo</td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="verFactura(${factura.id})">
                    <i class="bi bi-eye"></i> Ver
                </button>
                <button class="btn btn-sm btn-success" onclick="imprimirFactura(${factura.id})">
                    <i class="bi bi-printer"></i> Imprimir
                </button>
            </td>
        </tr>
    `).join('');
}

function verFactura(id) {
    const factura = facturas.find(f => f.id === id);
    if (factura) {
        alert(`Factura #FAC-${id}\nCliente: ${factura.cliente ? `${factura.cliente.nombre} ${factura.cliente.apellido}` : 'Cliente general'}\nTotal: $${factura.total.toFixed(2)}`);
    }
}

function imprimirFactura(id) {
    alert('Función de impresión en desarrollo');
}

document.addEventListener('DOMContentLoaded', loadFacturas);

