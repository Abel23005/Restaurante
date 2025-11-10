package com.example.restaurante.repository;

import com.example.restaurante.model.ERol;
import com.example.restaurante.model.Rol;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface RolRepository extends JpaRepository<Rol, Integer> {
    Optional<Rol> findByNombre(ERol nombre);
    List<Rol> findAllByNombre(ERol nombre);
}
