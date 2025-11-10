package com.example.restaurante.service;

import com.example.restaurante.model.DetallePedido;
import com.example.restaurante.model.Pedido;
import com.example.restaurante.model.Pedido.EstadoPedido;

import java.util.List;
import java.util.Optional;

public interface PedidoService {
    List<Pedido> findAll();
    List<Pedido> findByEstado(EstadoPedido estado);
    Optional<Pedido> findById(Long id);
    Pedido save(Pedido pedido);
    void deleteById(Long id);
    
    /**
     * Agrega un detalle a un pedido existente
     * @param pedidoId ID del pedido al que se agregará el detalle
     * @param detalle Detalle del pedido a agregar
     * @return El pedido actualizado
     */
    Pedido agregarDetalleAPedido(Long pedidoId, DetallePedido detalle);
    
    /**
     * Elimina un detalle de un pedido existente
     * @param pedidoId ID del pedido del que se eliminará el detalle
     * @param detalleId ID del detalle a eliminar
     * @return El pedido actualizado
     */
    Pedido removerDetalleDePedido(Long pedidoId, Long detalleId);
    
    /**
     * Actualiza el estado de un pedido
     * @param id ID del pedido a actualizar
     * @param nuevoEstado Nuevo estado del pedido
     * @return El pedido actualizado
     */
    Pedido actualizarEstadoPedido(Long id, EstadoPedido nuevoEstado);
}
