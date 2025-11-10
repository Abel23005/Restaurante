package com.example.restaurante.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "pedidos")
public class Pedido {
    
    public enum EstadoPedido {
        PENDIENTE, EN_PREPARACION, LISTO_PARA_SERVIR, SERVIDO, CERRADO, CANCELADO
    }
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "mesa_id")
    private Mesa mesa;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "cliente_id")
    private Cliente cliente;
    
    @Column(name = "notas", length = 500)
    private String notas;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private EstadoPedido estado = EstadoPedido.PENDIENTE;
    
    @NotNull
    @DecimalMin(value = "0.00")
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal subtotal = BigDecimal.ZERO;
    
    @NotNull
    @DecimalMin(value = "0.00")
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal impuestos = BigDecimal.ZERO;
    
    @NotNull
    @DecimalMin(value = "0.00")
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal total = BigDecimal.ZERO;
    
    @CreationTimestamp
    @Column(name = "fecha_creacion", nullable = false, updatable = false)
    private LocalDateTime fechaCreacion;
    
    @UpdateTimestamp
    @Column(name = "fecha_actualizacion")
    private LocalDateTime fechaActualizacion;
    
    @Column(name = "fecha_cierre")
    private LocalDateTime fechaCierre;
    
    @OneToMany(mappedBy = "pedido", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<DetallePedido> detalles = new ArrayList<>();
    
    // Métodos de ayuda
    public void agregarDetalle(DetallePedido detalle) {
        detalles.add(detalle);
        detalle.setPedido(this);
        calcularTotales();
    }
    
    public void removerDetalle(DetallePedido detalle) {
        if (detalles.remove(detalle)) {
            detalle.setPedido(null);
            calcularTotales();
        }
    }
    
    public void calcularTotales() {
        this.subtotal = detalles.stream()
                .map(DetallePedido::getSubtotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
                
        // Ejemplo de cálculo de impuestos (16%)
        this.impuestos = this.subtotal.multiply(new BigDecimal("0.16"));
        this.total = this.subtotal.add(this.impuestos);
    }
    
    public boolean puedeModificarse() {
        return this.estado != EstadoPedido.CERRADO && 
               this.estado != EstadoPedido.CANCELADO;
    }
    
    public boolean puedeCancelarse() {
        return this.estado != EstadoPedido.CERRADO && 
               this.estado != EstadoPedido.CANCELADO;
    }
    
    // Método para marcar el pedido como listo para servir
    public void marcarComoListoParaServir() {
        if (this.estado == EstadoPedido.EN_PREPARACION) {
            this.estado = EstadoPedido.LISTO_PARA_SERVIR;
            this.fechaActualizacion = LocalDateTime.now();
        } else {
            throw new IllegalStateException("El pedido debe estar en preparación para marcarlo como listo para servir");
        }
    }
    
    // Método para marcar el pedido como servido
    public void marcarComoServido() {
        if (this.estado == EstadoPedido.LISTO_PARA_SERVIR) {
            this.estado = EstadoPedido.SERVIDO;
            this.fechaActualizacion = LocalDateTime.now();
        } else {
            throw new IllegalStateException("El pedido debe estar listo para servir para marcarlo como servido");
        }
    }
    
    // Método para cerrar el pedido
    public void cerrar() {
        if (this.estado == EstadoPedido.SERVIDO || this.estado == EstadoPedido.PENDIENTE) {
            this.estado = EstadoPedido.CERRADO;
            this.fechaCierre = LocalDateTime.now();
            this.fechaActualizacion = this.fechaCierre;
        } else {
            throw new IllegalStateException("El pedido debe estar servido o pendiente para cerrarlo");
        }
    }
    
    // Método para cancelar el pedido
    public void cancelar() {
        if (this.estado != EstadoPedido.CERRADO && this.estado != EstadoPedido.CANCELADO) {
            this.estado = EstadoPedido.CANCELADO;
            this.fechaActualizacion = LocalDateTime.now();
        } else {
            throw new IllegalStateException("No se puede cancelar un pedido que ya está cerrado o cancelado");
        }
    }
    
    // Getters y Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public Mesa getMesa() {
        return mesa;
    }
    
    public void setMesa(Mesa mesa) {
        this.mesa = mesa;
    }
    
    public Cliente getCliente() {
        return cliente;
    }
    
    public void setCliente(Cliente cliente) {
        this.cliente = cliente;
    }
    
    public String getNotas() {
        return notas;
    }
    
    public void setNotas(String notas) {
        this.notas = notas;
    }
    
    public EstadoPedido getEstado() {
        return estado;
    }
    
    public void setEstado(EstadoPedido estado) {
        this.estado = estado;
    }
    
    public BigDecimal getSubtotal() {
        return subtotal;
    }
    
    public void setSubtotal(BigDecimal subtotal) {
        this.subtotal = subtotal;
    }
    
    public BigDecimal getImpuestos() {
        return impuestos;
    }
    
    public void setImpuestos(BigDecimal impuestos) {
        this.impuestos = impuestos;
    }
    
    public BigDecimal getTotal() {
        return total;
    }
    
    public void setTotal(BigDecimal total) {
        this.total = total;
    }
    
    public LocalDateTime getFechaCreacion() {
        return fechaCreacion;
    }
    
    public void setFechaCreacion(LocalDateTime fechaCreacion) {
        this.fechaCreacion = fechaCreacion;
    }
    
    public LocalDateTime getFechaActualizacion() {
        return fechaActualizacion;
    }
    
    public void setFechaActualizacion(LocalDateTime fechaActualizacion) {
        this.fechaActualizacion = fechaActualizacion;
    }
    
    public LocalDateTime getFechaCierre() {
        return fechaCierre;
    }
    
    public void setFechaCierre(LocalDateTime fechaCierre) {
        this.fechaCierre = fechaCierre;
    }
    
    public List<DetallePedido> getDetalles() {
        return detalles;
    }
    
    public void setDetalles(List<DetallePedido> detalles) {
        this.detalles = detalles;
    }
}
