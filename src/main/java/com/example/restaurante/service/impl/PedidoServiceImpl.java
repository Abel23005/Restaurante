package com.example.restaurante.service.impl;

import com.example.restaurante.exception.ResourceNotFoundException;
import com.example.restaurante.model.DetallePedido;
import com.example.restaurante.model.Pedido;
import com.example.restaurante.model.Pedido.EstadoPedido;
import com.example.restaurante.repository.PedidoRepository;
import com.example.restaurante.service.PedidoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@Transactional
public class PedidoServiceImpl implements PedidoService {

    private final PedidoRepository pedidoRepository;

    @Autowired
    public PedidoServiceImpl(PedidoRepository pedidoRepository) {
        this.pedidoRepository = pedidoRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public List<Pedido> findAll() {
        return pedidoRepository.findAll();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Pedido> findByEstado(EstadoPedido estado) {
        return pedidoRepository.findByEstado(estado);
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Pedido> findById(Long id) {
        return pedidoRepository.findById(id);
    }

    @Override
    @Transactional
    public Pedido save(Pedido pedido) {
        // Si es un pedido nuevo
        if (pedido.getId() == null) {
            pedido.setEstado(EstadoPedido.PENDIENTE);
            pedido.setFechaCreacion(LocalDateTime.now());
        }
        
        // Actualizar la fecha de actualización
        pedido.setFechaActualizacion(LocalDateTime.now());
        
        // Calcular totales si hay detalles
        if (pedido.getDetalles() != null && !pedido.getDetalles().isEmpty()) {
            pedido.calcularTotales();
        } else {
            pedido.setSubtotal(BigDecimal.ZERO);
            pedido.setImpuestos(BigDecimal.ZERO);
            pedido.setTotal(BigDecimal.ZERO);
        }
        
        return pedidoRepository.save(pedido);
    }

    @Override
    @Transactional
    public void deleteById(Long id) {
        Pedido pedido = pedidoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Pedido no encontrado con id: " + id));
        
        if (pedido.getEstado() == EstadoPedido.CERRADO || pedido.getEstado() == EstadoPedido.CANCELADO) {
            throw new IllegalStateException("No se puede eliminar un pedido que ya está cerrado o cancelado");
        }
        
        pedidoRepository.delete(pedido);
    }
    
    @Override
    @Transactional
    public Pedido agregarDetalleAPedido(Long pedidoId, DetallePedido detalle) {
        Pedido pedido = pedidoRepository.findById(pedidoId)
                .orElseThrow(() -> new ResourceNotFoundException("Pedido no encontrado con id: " + pedidoId));
        
        if (!pedido.puedeModificarse()) {
            throw new IllegalStateException("No se puede modificar un pedido que está cerrado o cancelado");
        }
        
        pedido.agregarDetalle(detalle);
        return pedidoRepository.save(pedido);
    }
    
    @Override
    @Transactional
    public Pedido removerDetalleDePedido(Long pedidoId, Long detalleId) {
        Pedido pedido = pedidoRepository.findById(pedidoId)
                .orElseThrow(() -> new ResourceNotFoundException("Pedido no encontrado con id: " + pedidoId));
        
        if (!pedido.puedeModificarse()) {
            throw new IllegalStateException("No se puede modificar un pedido que está cerrado o cancelado");
        }
        
        DetallePedido detalle = pedido.getDetalles().stream()
                .filter(d -> d.getId().equals(detalleId))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Detalle no encontrado con id: " + detalleId));
        
        pedido.removerDetalle(detalle);
        return pedidoRepository.save(pedido);
    }
    
    @Override
    @Transactional
    public Pedido actualizarEstadoPedido(Long id, EstadoPedido nuevoEstado) {
        Pedido pedido = pedidoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Pedido no encontrado con id: " + id));
        
        // Validar transición de estado
        switch (nuevoEstado) {
            case PENDIENTE:
                // Solo se puede volver a pendiente si está en preparación
                if (pedido.getEstado() != EstadoPedido.EN_PREPARACION) {
                    throw new IllegalStateException("Solo se puede marcar como pendiente un pedido que esté en preparación");
                }
                break;
                
            case EN_PREPARACION:
                if (pedido.getEstado() != EstadoPedido.PENDIENTE) {
                    throw new IllegalStateException("Solo se puede poner en preparación un pedido que esté pendiente");
                }
                break;
                
            case LISTO_PARA_SERVIR:
                if (pedido.getEstado() != EstadoPedido.EN_PREPARACION) {
                    throw new IllegalStateException("Solo se puede marcar como listo un pedido que esté en preparación");
                }
                break;
                
            case SERVIDO:
                if (pedido.getEstado() != EstadoPedido.LISTO_PARA_SERVIR) {
                    throw new IllegalStateException("Solo se puede marcar como servido un pedido que esté listo para servir");
                }
                break;
                
            case CERRADO:
                if (pedido.getEstado() != EstadoPedido.SERVIDO && pedido.getEstado() != EstadoPedido.PENDIENTE) {
                    throw new IllegalStateException("Solo se puede cerrar un pedido que esté servido o pendiente");
                }
                pedido.setFechaCierre(LocalDateTime.now());
                break;
                
            case CANCELADO:
                if (pedido.getEstado() == EstadoPedido.CERRADO || pedido.getEstado() == EstadoPedido.CANCELADO) {
                    throw new IllegalStateException("No se puede cancelar un pedido que ya está cerrado o cancelado");
                }
                break;
        }
        
        pedido.setEstado(nuevoEstado);
        pedido.setFechaActualizacion(LocalDateTime.now());
        
        return pedidoRepository.save(pedido);
    }
}
