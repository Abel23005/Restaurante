package com.example.restaurante.service.impl;

import com.example.restaurante.model.Platillo;
import com.example.restaurante.repository.PlatilloRepository;
import com.example.restaurante.service.PlatilloService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PlatilloServiceImpl implements PlatilloService {

    private final PlatilloRepository platilloRepository;

    @Autowired
    public PlatilloServiceImpl(PlatilloRepository platilloRepository) {
        this.platilloRepository = platilloRepository;
    }

    @Override
    public List<Platillo> findAll() {
        return platilloRepository.findAll();
    }

    @Override
    public List<Platillo> findByCategoriaId(Long categoriaId) {
        return platilloRepository.findByCategoriaId(categoriaId);
    }

    @Override
    public Optional<Platillo> findById(Long id) {
        return platilloRepository.findById(id);
    }

    @Override
    public Platillo save(Platillo platillo) {
        return platilloRepository.save(platillo);
    }

    @Override
    public void deleteById(Long id) {
        platilloRepository.deleteById(id);
    }
}
