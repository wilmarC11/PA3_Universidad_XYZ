USE universidad_cursos;

CREATE TABLE cursos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(20) UNIQUE NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    creditos INT NOT NULL,
    docente VARCHAR(100) NOT NULL
);

-- Procedimiento Almacenado para listar
DELIMITER //
CREATE PROCEDURE sp_listar_cursos()
BEGIN
    SELECT * FROM cursos;
END //
DELIMITER ;

-- Procedimiento Almacenado para registrar
DELIMITER //
CREATE PROCEDURE sp_registrar_curso(
    IN p_codigo VARCHAR(20),
    IN p_nombre VARCHAR(100),
    IN p_creditos INT,
    IN p_docente VARCHAR(100)
)
BEGIN
    INSERT INTO cursos (codigo, nombre, creditos, docente) 
    VALUES (p_codigo, p_nombre, p_creditos, p_docente);
END //
DELIMITER ;