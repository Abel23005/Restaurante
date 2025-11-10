package com.example.restaurante.config;

import com.example.restaurante.model.Categoria;
import com.example.restaurante.model.ERol;
import com.example.restaurante.model.Platillo;
import com.example.restaurante.model.Rol;
import com.example.restaurante.model.Usuario;
import com.example.restaurante.repository.RolRepository;
import com.example.restaurante.repository.UsuarioRepository;
import com.example.restaurante.service.CategoriaService;
import com.example.restaurante.service.PlatilloService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.util.HashSet;
import java.util.Set;

@Configuration
@Profile("!test")
public class DataInitializer {

    @Bean
    public CommandLineRunner cargarDatosIniciales(
            CategoriaService categoriaService,
            PlatilloService platilloService,
            UsuarioRepository usuarioRepository,
            RolRepository rolRepository,
            PasswordEncoder passwordEncoder) {
        return args -> {
            // Asegurar que los roles existan
            if (rolRepository.count() == 0) {
                Rol roleUser = new Rol();
                roleUser.setNombre(ERol.ROLE_USER);
                rolRepository.save(roleUser);
                
                Rol roleMod = new Rol();
                roleMod.setNombre(ERol.ROLE_MODERATOR);
                rolRepository.save(roleMod);
                
                Rol roleAdmin = new Rol();
                roleAdmin.setNombre(ERol.ROLE_ADMIN);
                rolRepository.save(roleAdmin);
                System.out.println("Roles creados: ROLE_USER, ROLE_MODERATOR, ROLE_ADMIN");
            }
            
            // Crear superusuario admin si no existe
            if (!usuarioRepository.existsByUsername("admin")) {
                Usuario adminUser = new Usuario();
                adminUser.setUsername("admin");
                adminUser.setEmail("admin@restaurante.com");
                adminUser.setPassword(passwordEncoder.encode("admin123"));
                
                Rol adminRole = rolRepository.findAllByNombre(ERol.ROLE_ADMIN)
                        .stream()
                        .findFirst()
                        .orElseGet(() -> {
                            Rol newRole = new Rol();
                            newRole.setNombre(ERol.ROLE_ADMIN);
                            return rolRepository.save(newRole);
                        });
                
                Set<Rol> adminRoles = new HashSet<>();
                adminRoles.add(adminRole);
                adminUser.setRoles(adminRoles);
                
                usuarioRepository.save(adminUser);
                System.out.println("========================================");
                System.out.println("SUPERUSUARIO CREADO:");
                System.out.println("Usuario: admin");
                System.out.println("Contraseña: admin123");
                System.out.println("========================================");
            }
            
            // Crear usuario de prueba si no existe
            if (!usuarioRepository.existsByUsername("test")) {
                Usuario testUser = new Usuario();
                testUser.setUsername("test");
                testUser.setEmail("test@restaurante.com");
                testUser.setPassword(passwordEncoder.encode("test123"));
                
                Rol adminRole = rolRepository.findAllByNombre(ERol.ROLE_ADMIN)
                        .stream()
                        .findFirst()
                        .orElseGet(() -> {
                            Rol newRole = new Rol();
                            newRole.setNombre(ERol.ROLE_ADMIN);
                            return rolRepository.save(newRole);
                        });
                
                Set<Rol> roles = new HashSet<>();
                roles.add(adminRole);
                testUser.setRoles(roles);
                
                usuarioRepository.save(testUser);
                System.out.println("Usuario de prueba creado: test / test123");
            }
            
            // Solo cargar datos si no existen categorías
            if (categoriaService.findAll().isEmpty()) {
                // Crear categorías
                Categoria entradas = new Categoria();
                entradas.setNombre("Entradas");
                entradas = categoriaService.save(entradas);

                Categoria platosFuertes = new Categoria();
                platosFuertes.setNombre("Platos Fuertes");
                platosFuertes = categoriaService.save(platosFuertes);

                Categoria postres = new Categoria();
                postres.setNombre("Postres");
                postres = categoriaService.save(postres);

                Categoria bebidas = new Categoria();
                bebidas.setNombre("Bebidas");
                bebidas = categoriaService.save(bebidas);

                // Crear platillos de ejemplo
                Platillo platillo1 = new Platillo();
                platillo1.setNombre("Sopa del día");
                platillo1.setDescripcion("Sopa casera preparada diariamente");
                platillo1.setPrecio(new BigDecimal("45.00"));
                platillo1.setCategoria(entradas);
                platilloService.save(platillo1);

                Platillo platillo2 = new Platillo();
                platillo2.setNombre("Pasta Alfredo");
                platillo2.setDescripcion("Pasta con salsa alfredo y pollo");
                platillo2.setPrecio(new BigDecimal("120.00"));
                platillo2.setCategoria(platosFuertes);
                platilloService.save(platillo2);

                Platillo platillo3 = new Platillo();
                platillo3.setNombre("Flan napolitano");
                platillo3.setDescripcion("Delicioso flan casero con caramelo");
                platillo3.setPrecio(new BigDecimal("55.00"));
                platillo3.setCategoria(postres);
                platilloService.save(platillo3);

                Platillo platillo4 = new Platillo();
                platillo4.setNombre("Limonada natural");
                platillo4.setDescripcion("Limonada fresca natural");
                platillo4.setPrecio(new BigDecimal("35.00"));
                platillo4.setCategoria(bebidas);
                platilloService.save(platillo4);
            }
        };
    }
}
