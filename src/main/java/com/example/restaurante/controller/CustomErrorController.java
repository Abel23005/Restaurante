package com.example.restaurante.controller;

import org.springframework.boot.web.servlet.error.ErrorController;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import jakarta.servlet.RequestDispatcher;
import jakarta.servlet.http.HttpServletRequest;

@Controller
public class CustomErrorController implements ErrorController {

    @RequestMapping("/error")
    public String handleError(HttpServletRequest request) {
        // Obtener el código de estado del error
        Object status = request.getAttribute(RequestDispatcher.ERROR_STATUS_CODE);
        
        if (status != null) {
            int statusCode = Integer.parseInt(status.toString());
            
            // Manejar diferentes códigos de error
            if (statusCode == HttpStatus.NOT_FOUND.value()) {
                return "forward:/index.html";
            } else if (statusCode == HttpStatus.INTERNAL_SERVER_ERROR.value()) {
                return "forward:/index.html";
            } else if (statusCode == HttpStatus.FORBIDDEN.value()) {
                return "forward:/index.html";
            }
        }
        
        // Para cualquier otro error, redirigir a la página de inicio
        return "forward:/index.html";
    }
    
    public String getErrorPath() {
        return "/error";
    }
}
