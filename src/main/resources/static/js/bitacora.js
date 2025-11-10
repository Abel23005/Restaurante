// Gestión de Bitácora
let bitacora = [];

async function loadBitacora() {
    try {
        // Nota: Este endpoint necesitaría ser creado en el backend
        bitacora = [];
        renderBitacora();
    } catch (error) {
        console.error('Error cargando bitácora:', error);
    }
}

function filtrarBitacora() {
    const fechaInicio = document.getElementById('fechaInicioBitacora').value;
    const fechaFin = document.getElementById('fechaFinBitacora').value;
    const usuario = document.getElementById('usuarioBitacora').value.toLowerCase();
    
    let bitacoraFiltrada = bitacora;
    
    if (fechaInicio) {
        bitacoraFiltrada = bitacoraFiltrada.filter(b => 
            new Date(b.fecha) >= new Date(fechaInicio)
        );
    }
    
    if (fechaFin) {
        bitacoraFiltrada = bitacoraFiltrada.filter(b => 
            new Date(b.fecha) <= new Date(fechaFin + 'T23:59:59')
        );
    }
    
    if (usuario) {
        bitacoraFiltrada = bitacoraFiltrada.filter(b => 
            b.usuario.toLowerCase().includes(usuario)
        );
    }
    
    renderBitacora(bitacoraFiltrada);
}

function renderBitacora(bitacoraMostrar = bitacora) {
    const tbody = document.getElementById('bitacoraTable');
    if (bitacoraMostrar.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center">No hay registros en la bitácora. El módulo de bitácora requiere implementación en el backend.</td></tr>';
        return;
    }
    
    tbody.innerHTML = bitacoraMostrar.map(registro => `
        <tr>
            <td>${registro.id}</td>
            <td>${new Date(registro.fecha).toLocaleString()}</td>
            <td>${registro.usuario}</td>
            <td>${registro.accion}</td>
            <td>${registro.entidad}</td>
            <td>${registro.detalles || '-'}</td>
        </tr>
    `).join('');
}

document.addEventListener('DOMContentLoaded', loadBitacora);

