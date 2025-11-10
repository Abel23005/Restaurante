-- Crear la base de datos
CREATE DATABASE IF NOT EXISTS restaurante_nueva;
USE restaurante_nueva;

-- Tabla de roles
CREATE TABLE IF NOT EXISTS roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre ENUM('ROLE_USER', 'ROLE_MODERATOR', 'ROLE_ADMIN') NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS usuarios (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(20) NOT NULL UNIQUE,
    email VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(120) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabla de relación usuarios_roles
CREATE TABLE IF NOT EXISTS usuarios_roles (
    usuario_id BIGINT NOT NULL,
    rol_id INT NOT NULL,
    PRIMARY KEY (usuario_id, rol_id),
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    FOREIGN KEY (rol_id) REFERENCES roles(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabla de categorías
CREATE TABLE IF NOT EXISTS categorias (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabla de platillos
CREATE TABLE IF NOT EXISTS platillos (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion VARCHAR(255),
    precio DECIMAL(10,2) NOT NULL,
    imagen VARCHAR(255),
    estado BOOLEAN DEFAULT TRUE,
    categoria_id BIGINT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (categoria_id) REFERENCES categorias(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabla de clientes
CREATE TABLE IF NOT EXISTS clientes (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    telefono VARCHAR(15)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabla de mesas
CREATE TABLE IF NOT EXISTS mesas (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    numero VARCHAR(10) NOT NULL UNIQUE,
    capacidad INT NOT NULL,
    estado ENUM('DISPONIBLE', 'OCUPADA', 'RESERVADA', 'MANTENIMIENTO') DEFAULT 'DISPONIBLE',
    cliente_id BIGINT,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabla de pedidos
CREATE TABLE IF NOT EXISTS pedidos (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cliente_id BIGINT,
    mesa_id BIGINT,
    notas VARCHAR(500),
    estado ENUM('PENDIENTE', 'EN_PREPARACION', 'LISTO_PARA_SERVIR', 'SERVIDO', 'CERRADO', 'CANCELADO') DEFAULT 'PENDIENTE',
    subtotal DECIMAL(10,2) DEFAULT 0.00,
    impuestos DECIMAL(10,2) DEFAULT 0.00,
    total DECIMAL(10,2) DEFAULT 0.00,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    fecha_cierre TIMESTAMP NULL,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE SET NULL,
    FOREIGN KEY (mesa_id) REFERENCES mesas(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabla de detalles de pedido
CREATE TABLE IF NOT EXISTS detalle_pedido (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    pedido_id BIGINT NOT NULL,
    producto_id BIGINT NOT NULL,
    cantidad INT NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (pedido_id) REFERENCES pedidos(id) ON DELETE CASCADE,
    FOREIGN KEY (producto_id) REFERENCES platillos(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insertar roles iniciales
INSERT INTO roles (nombre) VALUES 
('ROLE_USER'),
('ROLE_MODERATOR'),
('ROLE_ADMIN')
ON DUPLICATE KEY UPDATE nombre=VALUES(nombre);

-- Insertar un usuario administrador (contraseña: admin123)
INSERT INTO usuarios (username, email, password) VALUES
('admin', 'admin@restaurante.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi')
ON DUPLICATE KEY UPDATE username=VALUES(username);

-- Asignar rol de administrador al usuario admin
INSERT IGNORE INTO usuarios_roles (usuario_id, rol_id) 
SELECT u.id, r.id FROM usuarios u, roles r 
WHERE u.username = 'admin' AND r.nombre = 'ROLE_ADMIN';

-- Insertar categorías de ejemplo
INSERT INTO categorias (nombre, fecha_creacion) VALUES
('Entradas', NOW()),
('Platos Fuertes', NOW()),
('Postres', NOW()),
('Bebidas', NOW()),
('Ensaladas', NOW())
ON DUPLICATE KEY UPDATE nombre=VALUES(nombre);

-- Insertar platillos de ejemplo
INSERT INTO platillos (nombre, descripcion, precio, categoria_id, estado, fecha_creacion) VALUES
('Ensalada César', 'Lechuga romana, crutones, queso parmesano, aderezo césar', 8.99, (SELECT id FROM categorias WHERE nombre = 'Ensaladas' LIMIT 1), TRUE, NOW()),
('Sopa del día', 'Sopa preparada diariamente con ingredientes frescos', 6.50, (SELECT id FROM categorias WHERE nombre = 'Entradas' LIMIT 1), TRUE, NOW()),
('Filete Mignon', 'Corte de res premium con guarnición de papas y vegetales', 24.99, (SELECT id FROM categorias WHERE nombre = 'Platos Fuertes' LIMIT 1), TRUE, NOW()),
('Pasta Alfredo', 'Fettuccine con salsa cremosa de queso parmesano', 14.99, (SELECT id FROM categorias WHERE nombre = 'Platos Fuertes' LIMIT 1), TRUE, NOW()),
('Tiramisú', 'Postre italiano clásico con café y mascarpone', 7.99, (SELECT id FROM categorias WHERE nombre = 'Postres' LIMIT 1), TRUE, NOW()),
('Limonada natural', 'Hecha con limones frescos', 3.50, (SELECT id FROM categorias WHERE nombre = 'Bebidas' LIMIT 1), TRUE, NOW()),
('Ensalada Griega', 'Lechuga, tomate, pepino, aceitunas y queso feta', 9.99, (SELECT id FROM categorias WHERE nombre = 'Ensaladas' LIMIT 1), TRUE, NOW())
ON DUPLICATE KEY UPDATE nombre=VALUES(nombre);

-- Insertar mesas de ejemplo
INSERT INTO mesas (numero, capacidad, estado) VALUES
('1', 4, 'DISPONIBLE'),
('2', 4, 'DISPONIBLE'),
('3', 6, 'DISPONIBLE'),
('4', 2, 'DISPONIBLE'),
('5', 8, 'DISPONIBLE')
ON DUPLICATE KEY UPDATE numero=VALUES(numero);

