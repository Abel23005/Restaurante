package com.example.restaurante.repository;

import com.example.restaurante.model.Platillo;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PlatilloRepository extends JpaRepository<Platillo, Long> {
    List<Platillo> findByCategoriaId(Long categoriaId);
}
