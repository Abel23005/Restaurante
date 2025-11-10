package com.example.restaurante.repository;

import com.example.restaurante.model.Mesa;
import com.example.restaurante.model.Mesa.EstadoMesa;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MesaRepository extends JpaRepository<Mesa, Long> {
    
    List<Mesa> findByEstado(EstadoMesa estado);
    
    boolean existsByNumero(String numero);
    
    List<Mesa> findByClienteId(Long clienteId);
    
    List<Mesa> findByCapacidadGreaterThanEqual(Integer capacidad);
}
