// Gestión de Compras
let compras = [];

async function loadCompras() {
    try {
        // Nota: Este endpoint necesitaría ser creado en el backend
        compras = [];
        renderCompras();
    } catch (error) {
        console.error('Error cargando compras:', error);
    }
}

function renderCompras() {
    const tbody = document.getElementById('comprasTable');
    if (compras.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center">No hay compras registradas. El módulo de compras requiere implementación en el backend.</td></tr>';
        return;
    }
    
    tbody.innerHTML = compras.map(compra => `
        <tr>
            <td>${compra.id}</td>
            <td>${new Date(compra.fecha).toLocaleString()}</td>
            <td>${compra.proveedor ? compra.proveedor.nombre : '-'}</td>
            <td>${compra.insumos ? compra.insumos.length : 0} insumo(s)</td>
            <td>$${compra.total.toFixed(2)}</td>
            <td>
                <button class="btn btn-sm btn-info" onclick="verCompra(${compra.id})">
                    <i class="bi bi-eye"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function agregarInsumoCompra() {
    alert('El módulo de compras requiere implementación en el backend');
}

async function saveCompra() {
    alert('El módulo de compras requiere implementación en el backend');
}

function verCompra(id) {
    alert('El módulo de compras requiere implementación en el backend');
}

document.addEventListener('DOMContentLoaded', loadCompras);

