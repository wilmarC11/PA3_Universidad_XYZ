USE universidad_estudiantes;

CREATE TABLE estudiantes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(20) UNIQUE NOT NULL,
    nombres VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    correo VARCHAR(100) UNIQUE NOT NULL,
    carrera VARCHAR(100) NOT NULL
);

-- Procedimiento Almacenado para listar
DELIMITER //
CREATE PROCEDURE sp_listar_estudiantes()
BEGIN
    SELECT * FROM estudiantes;
END //
DELIMITER ;

-- Procedimiento Almacenado para registrar
DELIMITER //
CREATE PROCEDURE sp_registrar_estudiante(
    IN p_codigo VARCHAR(20),
    IN p_nombres VARCHAR(100),
    IN p_apellidos VARCHAR(100),
    IN p_correo VARCHAR(100),
    IN p_carrera VARCHAR(100)
)
BEGIN
    INSERT INTO estudiantes (codigo, nombres, apellidos, correo, carrera) 
    VALUES (p_codigo, p_nombres, p_apellidos, p_correo, p_carrera);
END //
DELIMITER ;