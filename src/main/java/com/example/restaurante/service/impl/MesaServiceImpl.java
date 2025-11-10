package com.example.restaurante.service.impl;

import com.example.restaurante.exception.ResourceNotFoundException;
import com.example.restaurante.model.Cliente;
import com.example.restaurante.model.Mesa;
import com.example.restaurante.model.Mesa.EstadoMesa;
import com.example.restaurante.repository.ClienteRepository;
import com.example.restaurante.repository.MesaRepository;
import com.example.restaurante.service.MesaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class MesaServiceImpl implements MesaService {

    private final MesaRepository mesaRepository;
    private final ClienteRepository clienteRepository;

    @Autowired
    public MesaServiceImpl(MesaRepository mesaRepository, ClienteRepository clienteRepository) {
        this.mesaRepository = mesaRepository;
        this.clienteRepository = clienteRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public List<Mesa> obtenerTodasLasMesas() {
        return mesaRepository.findAll();
    }

    @Override
    @Transactional(readOnly = true)
    public Mesa obtenerMesaPorId(Long id) {
        return mesaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Mesa no encontrada con id: " + id));
    }

    @Override
    @Transactional(readOnly = true)
    public List<Mesa> obtenerMesasDisponibles() {
        return mesaRepository.findByEstado(EstadoMesa.DISPONIBLE);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Mesa> obtenerMesasPorEstado(EstadoMesa estado) {
        return mesaRepository.findByEstado(estado);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Mesa> obtenerMesasPorCapacidad(Integer capacidad) {
        return mesaRepository.findByCapacidadGreaterThanEqual(capacidad);
    }

    @Override
    @Transactional
    public Mesa crearMesa(Mesa mesa) {
        if (mesaRepository.existsByNumero(mesa.getNumero())) {
            throw new IllegalArgumentException("Ya existe una mesa con el número: " + mesa.getNumero());
        }
        mesa.setEstado(EstadoMesa.DISPONIBLE);
        return mesaRepository.save(mesa);
    }

    @Override
    @Transactional
    public Mesa actualizarMesa(Long id, Mesa mesaActualizada) {
        return mesaRepository.findById(id)
                .map(mesa -> {
                    if (!mesa.getNumero().equals(mesaActualizada.getNumero()) && 
                        mesaRepository.existsByNumero(mesaActualizada.getNumero())) {
                        throw new IllegalArgumentException("Ya existe otra mesa con el número: " + mesaActualizada.getNumero());
                    }
                    mesa.setNumero(mesaActualizada.getNumero());
                    mesa.setCapacidad(mesaActualizada.getCapacidad());
                    mesa.setEstado(mesaActualizada.getEstado());
                    return mesaRepository.save(mesa);
                })
                .orElseThrow(() -> new ResourceNotFoundException("Mesa no encontrada con id: " + id));
    }

    @Override
    @Transactional
    public void eliminarMesa(Long id) {
        Mesa mesa = obtenerMesaPorId(id);
        if (mesa.getEstado() == EstadoMesa.OCUPADA) {
            throw new IllegalStateException("No se puede eliminar una mesa ocupada");
        }
        mesaRepository.delete(mesa);
    }

    @Override
    @Transactional
    public Mesa cambiarEstadoMesa(Long id, EstadoMesa nuevoEstado) {
        Mesa mesa = obtenerMesaPorId(id);
        mesa.setEstado(nuevoEstado);
        if (nuevoEstado != EstadoMesa.OCUPADA) {
            mesa.setCliente(null);
        }
        return mesaRepository.save(mesa);
    }

    @Override
    @Transactional
    public Mesa asignarClienteAMesa(Long mesaId, Long clienteId) {
        Mesa mesa = obtenerMesaPorId(mesaId);
        if (mesa.getEstado() == EstadoMesa.OCUPADA) {
            throw new IllegalStateException("La mesa ya está ocupada");
        }
        
        Cliente cliente = clienteRepository.findById(clienteId)
                .orElseThrow(() -> new ResourceNotFoundException("Cliente no encontrado con id: " + clienteId));
        
        mesa.setCliente(cliente);
        mesa.setEstado(EstadoMesa.OCUPADA);
        
        return mesaRepository.save(mesa);
    }

    @Override
    @Transactional
    public void liberarMesa(Long mesaId) {
        Mesa mesa = obtenerMesaPorId(mesaId);
        mesa.setCliente(null);
        mesa.setEstado(EstadoMesa.DISPONIBLE);
        mesaRepository.save(mesa);
    }
}
