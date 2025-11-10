package com.example.restaurante.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class MenuController {
    
    @GetMapping({"/clientes", "/mesas", "/categorias", "/platillos", 
               "/pedidos", "/cocina", "/ventas", "/facturas", 
               "/reportes", "/inventario", "/proveedores", "/compras",
               "/usuarios", "/roles", "/bitacora"})
    public String menu() {
        // Por ahora, redirigimos todas estas rutas al dashboard
        // Más adelante puedes crear vistas específicas para cada sección
        return "dashboard";
    }
}
