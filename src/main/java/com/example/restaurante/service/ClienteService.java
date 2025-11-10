package com.example.restaurante.service;

import com.example.restaurante.model.Cliente;

import java.util.List;

public interface ClienteService {
    List<Cliente> obtenerTodosLosClientes();
    Cliente obtenerClientePorId(Long id);
    Cliente obtenerClientePorEmail(String email);
    List<Cliente> buscarClientesPorNombreOApellido(String busqueda);
    Cliente crearCliente(Cliente cliente);
    Cliente actualizarCliente(Long id, Cliente cliente);
    void eliminarCliente(Long id);
}
