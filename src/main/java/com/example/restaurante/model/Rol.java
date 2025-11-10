package com.example.restaurante.model;

import jakarta.persistence.*;

@Entity
@Table(name = "roles")
public class Rol {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private ERol nombre;

    public Rol() {
    }

    public Rol(ERol nombre) {
        this.nombre = nombre;
    }
    
    // Getters y Setters
    public Integer getId() {
        return id;
    }
    
    public void setId(Integer id) {
        this.id = id;
    }
    
    public ERol getNombre() {
        return nombre;
    }
    
    public void setNombre(ERol nombre) {
        this.nombre = nombre;
    }
}
