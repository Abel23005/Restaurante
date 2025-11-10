package com.example.restaurante.controller;

import com.example.restaurante.model.Platillo;
import com.example.restaurante.service.PlatilloService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/platillos")
public class PlatilloController {

    private final PlatilloService platilloService;

    @Autowired
    public PlatilloController(PlatilloService platilloService) {
        this.platilloService = platilloService;
    }

    @GetMapping
    public ResponseEntity<List<Platillo>> getAllPlatillos() {
        List<Platillo> platillos = platilloService.findAll();
        return ResponseEntity.ok(platillos);
    }

    @GetMapping("/categoria/{categoriaId}")
    public ResponseEntity<List<Platillo>> getPlatillosByCategoria(@PathVariable Long categoriaId) {
        List<Platillo> platillos = platilloService.findByCategoriaId(categoriaId);
        return ResponseEntity.ok(platillos);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Platillo> getPlatilloById(@PathVariable Long id) {
        Optional<Platillo> platillo = platilloService.findById(id);
        return platillo.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Platillo> createPlatillo(@RequestBody Platillo platillo) {
        Platillo savedPlatillo = platilloService.save(platillo);
        return ResponseEntity.created(URI.create("/api/platillos/" + savedPlatillo.getId())).body(savedPlatillo);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Platillo> updatePlatillo(@PathVariable Long id, @RequestBody Platillo platillo) {
        if (!platilloService.findById(id).isPresent()) {
            return ResponseEntity.notFound().build();
        }
        platillo.setId(id);
        Platillo updatedPlatillo = platilloService.save(platillo);
        return ResponseEntity.ok(updatedPlatillo);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePlatillo(@PathVariable Long id) {
        if (!platilloService.findById(id).isPresent()) {
            return ResponseEntity.notFound().build();
        }
        platilloService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
