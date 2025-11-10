// Gestión de Ventas
let ventas = [];

async function loadVentas() {
    try {
        const response = await apiRequest('/pedidos');
        if (response) {
            const todosPedidos = await response.json();
            ventas = todosPedidos.filter(p => p.estado === 'CERRADO');
            renderVentas();
            calcularTotalVentas();
        }
    } catch (error) {
        console.error('Error cargando ventas:', error);
    }
}

function filtrarVentas() {
    const fechaInicio = document.getElementById('fechaInicio').value;
    const fechaFin = document.getElementById('fechaFin').value;
    
    let ventasFiltradas = ventas;
    
    if (fechaInicio) {
        ventasFiltradas = ventasFiltradas.filter(v => 
            new Date(v.fechaCierre) >= new Date(fechaInicio)
        );
    }
    
    if (fechaFin) {
        ventasFiltradas = ventasFiltradas.filter(v => 
            new Date(v.fechaCierre) <= new Date(fechaFin + 'T23:59:59')
        );
    }
    
    renderVentas(ventasFiltradas);
    calcularTotalVentas(ventasFiltradas);
}

function renderVentas(ventasMostrar = ventas) {
    const tbody = document.getElementById('ventasTable');
    if (ventasMostrar.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center">No hay ventas registradas</td></tr>';
        return;
    }
    
    tbody.innerHTML = ventasMostrar.map(venta => `
        <tr>
            <td>${venta.id}</td>
            <td>${new Date(venta.fechaCierre).toLocaleString()}</td>
            <td>${venta.mesa ? `Mesa ${venta.mesa.numero}` : '-'}</td>
            <td>${venta.cliente ? `${venta.cliente.nombre} ${venta.cliente.apellido}` : '-'}</td>
            <td>$${venta.subtotal.toFixed(2)}</td>
            <td>$${venta.impuestos.toFixed(2)}</td>
            <td>$${venta.total.toFixed(2)}</td>
            <td><span class="badge bg-success">${venta.estado}</span></td>
        </tr>
    `).join('');
}

function calcularTotalVentas(ventasMostrar = ventas) {
    const total = ventasMostrar.reduce((sum, v) => sum + v.total, 0);
    document.getElementById('totalVentas').textContent = `$${total.toFixed(2)}`;
}

function exportarVentas() {
    alert('Función de exportación en desarrollo');
}

document.addEventListener('DOMContentLoaded', loadVentas);

