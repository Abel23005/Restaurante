package com.example.restaurante.config;

import com.example.restaurante.model.ERol;
import com.example.restaurante.model.Rol;
import com.example.restaurante.model.Usuario;
import com.example.restaurante.repository.RolRepository;
import com.example.restaurante.repository.UsuarioRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.HashSet;
import java.util.Set;

@Configuration
public class DefaultAdminConfig {

    @Bean
    public CommandLineRunner initDatabase(UsuarioRepository usuarioRepository, 
                                        RolRepository rolRepository,
                                        PasswordEncoder passwordEncoder) {
        return args -> {
            // Verificar si ya existe el rol de administrador
            if (rolRepository.findByNombre(ERol.ROLE_ADMIN).isEmpty()) {
                Rol adminRol = new Rol(ERol.ROLE_ADMIN);
                rolRepository.save(adminRol);
                
                // Crear roles adicionales si no existen
                if (rolRepository.findByNombre(ERol.ROLE_MODERATOR).isEmpty()) {
                    rolRepository.save(new Rol(ERol.ROLE_MODERATOR));
                }
                if (rolRepository.findByNombre(ERol.ROLE_USER).isEmpty()) {
                    rolRepository.save(new Rol(ERol.ROLE_USER));
                }
            }

            // Verificar si ya existe un usuario administrador
            if (!usuarioRepository.existsByUsername("admin")) {
                // Crear el usuario administrador
                Usuario admin = new Usuario(
                    "admin",
                    "admin@restaurante.com",
                    passwordEncoder.encode("Admin123")  // Contraseña segura
                );

                // Asignar rol de administrador
                Set<Rol> roles = new HashSet<>();
                Rol adminRole = rolRepository.findByNombre(ERol.ROLE_ADMIN)
                    .orElseThrow(() -> new RuntimeException("Error: Rol no encontrado."));
                roles.add(adminRole);
                admin.setRoles(roles);

                usuarioRepository.save(admin);
                System.out.println("Usuario administrador creado exitosamente!");
                System.out.println("Usuario: admin");
                System.out.println("Contraseña: Admin123");
            }
        };
    }
}
