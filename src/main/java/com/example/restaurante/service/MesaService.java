package com.example.restaurante.service;

import com.example.restaurante.model.Mesa;
import com.example.restaurante.model.Mesa.EstadoMesa;

import java.util.List;

public interface MesaService {
    List<Mesa> obtenerTodasLasMesas();
    Mesa obtenerMesaPorId(Long id);
    List<Mesa> obtenerMesasDisponibles();
    List<Mesa> obtenerMesasPorEstado(EstadoMesa estado);
    List<Mesa> obtenerMesasPorCapacidad(Integer capacidad);
    Mesa crearMesa(Mesa mesa);
    Mesa actualizarMesa(Long id, Mesa mesa);
    void eliminarMesa(Long id);
    Mesa cambiarEstadoMesa(Long id, EstadoMesa nuevoEstado);
    Mesa asignarClienteAMesa(Long mesaId, Long clienteId);
    void liberarMesa(Long mesaId);
}
