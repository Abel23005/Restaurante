// Gestión de Inventario
let inventario = [];

async function loadInventario() {
    try {
        // Nota: Este endpoint necesitaría ser creado en el backend
        // Por ahora simulamos datos
        inventario = [];
        renderInventario();
        verificarStockBajo();
    } catch (error) {
        console.error('Error cargando inventario:', error);
    }
}

function renderInventario() {
    const tbody = document.getElementById('inventarioTable');
    if (inventario.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center">No hay insumos registrados. El módulo de inventario requiere implementación en el backend.</td></tr>';
        return;
    }
    
    tbody.innerHTML = inventario.map(insumo => {
        const stockBajo = insumo.stockActual <= insumo.stockMinimo;
        return `
            <tr class="${stockBajo ? 'table-warning' : ''}">
                <td>${insumo.id}</td>
                <td>${insumo.nombre}</td>
                <td>${insumo.categoria || '-'}</td>
                <td>${insumo.stockActual}</td>
                <td>${insumo.stockMinimo}</td>
                <td>${insumo.unidad}</td>
                <td><span class="badge bg-${stockBajo ? 'danger' : 'success'}">${stockBajo ? 'Bajo' : 'Normal'}</span></td>
                <td>
                    <button class="btn btn-sm btn-warning" onclick="editInsumo(${insumo.id})">
                        <i class="bi bi-pencil"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

function verificarStockBajo() {
    const stockBajo = inventario.filter(i => i.stockActual <= i.stockMinimo);
    const alerta = document.getElementById('alertasStock');
    if (stockBajo.length > 0) {
        alerta.style.display = 'block';
        alerta.textContent = `⚠️ Hay ${stockBajo.length} insumo(s) con stock bajo`;
    } else {
        alerta.style.display = 'none';
    }
}

async function saveInsumo() {
    alert('El módulo de inventario requiere implementación en el backend');
}

function editInsumo(id) {
    alert('El módulo de inventario requiere implementación en el backend');
}

document.addEventListener('DOMContentLoaded', loadInventario);

