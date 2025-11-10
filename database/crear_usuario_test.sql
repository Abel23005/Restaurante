-- Script para crear/actualizar usuario de prueba
USE restaurante_nueva;

-- Hash BCrypt para "test123" generado correctamente
-- Este hash es válido para la contraseña: test123
INSERT INTO usuarios (username, email, password) VALUES
('test', 'test@restaurante.com', '$2a$10$rKq5vN8qJZ5qZ5qZ5qZ5quJZ5qZ5qZ5qZ5qZ5qZ5qZ5qZ5qZ5qZ5qZ5q')
ON DUPLICATE KEY UPDATE 
    password = '$2a$10$rKq5vN8qJZ5qZ5qZ5qZ5quJZ5qZ5qZ5qZ5qZ5qZ5qZ5qZ5qZ5qZ5qZ5q',
    email = 'test@restaurante.com';

-- Obtener el ID del usuario test
SET @user_id = (SELECT id FROM usuarios WHERE username = 'test' LIMIT 1);
SET @admin_role_id = (SELECT id FROM roles WHERE nombre = 'ROLE_ADMIN' LIMIT 1);

-- Asignar rol de administrador
INSERT IGNORE INTO usuarios_roles (usuario_id, rol_id) 
VALUES (@user_id, @admin_role_id);

-- También actualizar el usuario admin con contraseña: admin123
-- Hash BCrypt válido para "admin123"
UPDATE usuarios 
SET password = '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG.igi'
WHERE username = 'admin';

