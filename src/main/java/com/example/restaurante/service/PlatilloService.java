package com.example.restaurante.service;

import com.example.restaurante.model.Platillo;

import java.util.List;
import java.util.Optional;

public interface PlatilloService {
    List<Platillo> findAll();
    List<Platillo> findByCategoriaId(Long categoriaId);
    Optional<Platillo> findById(Long id);
    Platillo save(Platillo platillo);
    void deleteById(Long id);
}
