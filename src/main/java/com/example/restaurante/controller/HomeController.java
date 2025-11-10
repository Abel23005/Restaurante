package com.example.restaurante.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

@Controller
public class HomeController {
    
    @GetMapping("/")
    public String home() {
        return "forward:/index.html";
    }
    
    @GetMapping("/login")
    public String showLoginPage() {
        return "forward:/index.html";
    }
    
    @PostMapping("/login")
    public String login(
        @RequestParam String username,
        @RequestParam String password) {
        
        // La autenticación real la manejará Spring Security
        // Este método solo redirige a la página de inicio de sesión de React
        return "forward:/index.html";
    }
    
    @GetMapping("/logout")
    public String logout() {
        return "redirect:/login?logout";
    }
}
