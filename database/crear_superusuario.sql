-- Script para crear/actualizar superusuario admin
USE restaurante_nueva;

-- Asegurar que los roles existan
INSERT IGNORE INTO roles (nombre) VALUES 
('ROLE_USER'),
('ROLE_MODERATOR'),
('ROLE_ADMIN');

-- Eliminar usuario admin existente si hay problemas
DELETE FROM usuarios_roles WHERE usuario_id IN (SELECT id FROM usuarios WHERE username = 'admin');
DELETE FROM usuarios WHERE username = 'admin';

-- Crear superusuario admin
-- Hash BCrypt para "admin123" generado con Spring Security
INSERT INTO usuarios (username, email, password) VALUES
('admin', 'admin@restaurante.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy')
ON DUPLICATE KEY UPDATE 
    password = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
    email = 'admin@restaurante.com';

-- Asignar rol de administrador
INSERT IGNORE INTO usuarios_roles (usuario_id, rol_id) 
SELECT u.id, r.id 
FROM usuarios u, roles r 
WHERE u.username = 'admin' AND r.nombre = 'ROLE_ADMIN';

-- Mostrar el usuario creado
SELECT u.id, u.username, u.email, r.nombre as rol
FROM usuarios u
LEFT JOIN usuarios_roles ur ON u.id = ur.usuario_id
LEFT JOIN roles r ON ur.rol_id = r.id
WHERE u.username = 'admin';

