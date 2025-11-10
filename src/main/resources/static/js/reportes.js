// Gestión de Reportes
let ventasChart = null;
let platillosChart = null;

async function generarReporte() {
    const tipo = document.getElementById('tipoReporte').value;
    const fecha = document.getElementById('fechaReporte').value;
    
    try {
        const response = await apiRequest('/pedidos');
        if (response) {
            const pedidos = await response.json();
            const pedidosCerrados = pedidos.filter(p => p.estado === 'CERRADO');
            
            generarGraficos(pedidosCerrados);
            generarTablaResumen(pedidosCerrados);
        }
    } catch (error) {
        console.error('Error generando reporte:', error);
    }
}

function generarGraficos(pedidos) {
    // Gráfico de ventas por día
    const ctxVentas = document.getElementById('ventasChart');
    if (ventasChart) {
        ventasChart.destroy();
    }
    
    const ventasPorDia = {};
    pedidos.forEach(p => {
        const fecha = new Date(p.fechaCierre).toLocaleDateString();
        ventasPorDia[fecha] = (ventasPorDia[fecha] || 0) + p.total;
    });
    
    ventasChart = new Chart(ctxVentas, {
        type: 'line',
        data: {
            labels: Object.keys(ventasPorDia),
            datasets: [{
                label: 'Ventas ($)',
                data: Object.values(ventasPorDia),
                borderColor: 'rgb(75, 192, 192)',
                tension: 0.1
            }]
        }
    });
    
    // Gráfico de platillos más vendidos
    const ctxPlatillos = document.getElementById('platillosChart');
    if (platillosChart) {
        platillosChart.destroy();
    }
    
    const platillosVendidos = {};
    pedidos.forEach(p => {
        if (p.detalles) {
            p.detalles.forEach(d => {
                const nombre = d.platillo ? d.platillo.nombre : 'N/A';
                platillosVendidos[nombre] = (platillosVendidos[nombre] || 0) + d.cantidad;
            });
        }
    });
    
    platillosChart = new Chart(ctxPlatillos, {
        type: 'bar',
        data: {
            labels: Object.keys(platillosVendidos),
            datasets: [{
                label: 'Cantidad Vendida',
                data: Object.values(platillosVendidos),
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            }]
        }
    });
}

function generarTablaResumen(pedidos) {
    const tbody = document.getElementById('reporteTable');
    const totalVentas = pedidos.reduce((sum, p) => sum + p.total, 0);
    const totalPedidos = pedidos.length;
    const promedioTicket = totalPedidos > 0 ? totalVentas / totalPedidos : 0;
    
    tbody.innerHTML = `
        <tr>
            <td><strong>Total de Ventas</strong></td>
            <td>$${totalVentas.toFixed(2)}</td>
        </tr>
        <tr>
            <td><strong>Total de Pedidos</strong></td>
            <td>${totalPedidos}</td>
        </tr>
        <tr>
            <td><strong>Ticket Promedio</strong></td>
            <td>$${promedioTicket.toFixed(2)}</td>
        </tr>
    `;
}

function cambiarTipoReporte() {
    const tipo = document.getElementById('tipoReporte').value;
    const fechaInput = document.getElementById('fechaReporte');
    
    if (tipo === 'diario') {
        fechaInput.type = 'date';
    } else if (tipo === 'semanal') {
        fechaInput.type = 'week';
    } else {
        fechaInput.type = 'month';
    }
}

function exportarReporte() {
    alert('Función de exportación PDF en desarrollo');
}

document.addEventListener('DOMContentLoaded', function() {
    cambiarTipoReporte();
    generarReporte();
});

