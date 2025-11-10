-- Script para verificar y corregir el usuario admin
USE restaurante_nueva;

-- Ver usuarios actuales
SELECT id, username, email, LEFT(password, 30) as password_preview 
FROM usuarios 
WHERE username IN ('admin', 'test');

-- Verificar roles asignados
SELECT u.username, r.nombre as rol
FROM usuarios u
LEFT JOIN usuarios_roles ur ON u.id = ur.usuario_id
LEFT JOIN roles r ON ur.rol_id = r.id
WHERE u.username IN ('admin', 'test');

