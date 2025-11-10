package com.example.restaurante.repository;

import com.example.restaurante.model.Pedido;
import com.example.restaurante.model.Pedido.EstadoPedido;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PedidoRepository extends JpaRepository<Pedido, Long> {
    /**
     * Busca pedidos por estado
     * @param estado Estado del pedido a buscar
     * @return Lista de pedidos con el estado especificado
     */
    List<Pedido> findByEstado(EstadoPedido estado);
    
    /**
     * Busca pedidos por ID de cliente
     * @param clienteId ID del cliente
     * @return Lista de pedidos del cliente
     */
    List<Pedido> findByClienteId(Long clienteId);
    
    /**
     * Busca pedidos por ID de mesa
     * @param mesaId ID de la mesa
     * @return Lista de pedidos de la mesa
     */
    List<Pedido> findByMesaId(Long mesaId);
    
    /**
     * Busca pedidos por rango de fechas
     * @param fechaInicio Fecha de inicio
     * @param fechaFin Fecha de fin
     * @return Lista de pedidos dentro del rango de fechas
     */
    List<Pedido> findByFechaCreacionBetween(java.time.LocalDateTime fechaInicio, java.time.LocalDateTime fechaFin);
}
