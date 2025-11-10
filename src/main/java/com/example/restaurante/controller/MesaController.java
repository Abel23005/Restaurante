package com.example.restaurante.controller;

import com.example.restaurante.model.Mesa;
import com.example.restaurante.model.Mesa.EstadoMesa;
import com.example.restaurante.service.MesaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/mesas")
public class MesaController {

    private final MesaService mesaService;

    @Autowired
    public MesaController(MesaService mesaService) {
        this.mesaService = mesaService;
    }

    @GetMapping
    public ResponseEntity<List<Mesa>> listarTodasLasMesas() {
        return ResponseEntity.ok(mesaService.obtenerTodasLasMesas());
    }

    @GetMapping("/disponibles")
    public ResponseEntity<List<Mesa>> listarMesasDisponibles() {
        return ResponseEntity.ok(mesaService.obtenerMesasDisponibles());
    }

    @GetMapping("/estado/{estado}")
    public ResponseEntity<List<Mesa>> listarMesasPorEstado(@PathVariable EstadoMesa estado) {
        return ResponseEntity.ok(mesaService.obtenerMesasPorEstado(estado));
    }

    @GetMapping("/capacidad/{capacidad}")
    public ResponseEntity<List<Mesa>> listarMesasPorCapacidad(@PathVariable Integer capacidad) {
        return ResponseEntity.ok(mesaService.obtenerMesasPorCapacidad(capacidad));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Mesa> obtenerMesa(@PathVariable Long id) {
        return ResponseEntity.ok(mesaService.obtenerMesaPorId(id));
    }

    @PostMapping
    public ResponseEntity<Mesa> crearMesa(@RequestBody Mesa mesa) {
        Mesa nuevaMesa = mesaService.crearMesa(mesa);
        return ResponseEntity
                .created(URI.create("/api/mesas/" + nuevaMesa.getId()))
                .body(nuevaMesa);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Mesa> actualizarMesa(@PathVariable Long id, @RequestBody Mesa mesa) {
        return ResponseEntity.ok(mesaService.actualizarMesa(id, mesa));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarMesa(@PathVariable Long id) {
        mesaService.eliminarMesa(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{id}/estado/{nuevoEstado}")
    public ResponseEntity<Mesa> cambiarEstadoMesa(
            @PathVariable Long id,
            @PathVariable EstadoMesa nuevoEstado) {
        return ResponseEntity.ok(mesaService.cambiarEstadoMesa(id, nuevoEstado));
    }

    @PostMapping("/{mesaId}/asignar-cliente/{clienteId}")
    public ResponseEntity<Mesa> asignarClienteAMesa(
            @PathVariable Long mesaId,
            @PathVariable Long clienteId) {
        return ResponseEntity.ok(mesaService.asignarClienteAMesa(mesaId, clienteId));
    }

    @PostMapping("/{id}/liberar")
    public ResponseEntity<Void> liberarMesa(@PathVariable Long id) {
        mesaService.liberarMesa(id);
        return ResponseEntity.ok().build();
    }
}
