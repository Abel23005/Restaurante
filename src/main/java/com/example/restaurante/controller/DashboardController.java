package com.example.restaurante.controller;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class DashboardController {

    @GetMapping("/dashboard")
    public String dashboard(Model model) {
        // Obtener el usuario autenticado
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        
        // Si no hay usuario autenticado, redirigir al login
        if (username.equals("anonymousUser")) {
            return "redirect:/login";
        }
        
        model.addAttribute("username", username);
        return "forward:/index.html";
    }
}
