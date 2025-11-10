-- Script para crear un nuevo usuario de prueba
USE restaurante_nueva;

-- Crear un nuevo usuario con contraseña: restaurante123
-- El hash BCrypt para "restaurante123" es:
INSERT INTO usuarios (username, email, password) VALUES
('restaurante', 'restaurante@test.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy')
ON DUPLICATE KEY UPDATE password='$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy';

-- Asignar rol de administrador al nuevo usuario
INSERT IGNORE INTO usuarios_roles (usuario_id, rol_id) 
SELECT u.id, r.id FROM usuarios u, roles r 
WHERE u.username = 'restaurante' AND r.nombre = 'ROLE_ADMIN';

-- También actualizar el usuario admin con una contraseña más simple: restaurante123
UPDATE usuarios 
SET password = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy'
WHERE username = 'admin';

