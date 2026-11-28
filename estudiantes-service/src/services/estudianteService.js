const pool = require('../config/db');

const listarEstudiantes = async () => {
    const [rows] = await pool.query('CALL sp_listar_estudiantes()');
    return rows[0]; // El resultado del procedimiento viene en rows[0]
};

const registrarEstudiante = async (estudiante) => {
    const { codigo, nombres, apellidos, correo, carrera } = estudiante;
    const [result] = await pool.query(
        'CALL sp_registrar_estudiante(?, ?, ?, ?, ?)',
        [codigo, nombres, apellidos, correo, carrera]
    );
    return result;
};

// Las siguientes operaciones (obtener por id, actualizar, eliminar) 
// las haremos con consultas directas por simplicidad, 
// pero podrías crear más procedimientos si quieres.
const obtenerEstudiantePorId = async (id) => {
    const [rows] = await pool.query('SELECT * FROM estudiantes WHERE id = ?', [id]);
    return rows[0];
};

const actualizarEstudiante = async (id, estudiante) => {
    const { codigo, nombres, apellidos, correo, carrera } = estudiante;
    const [result] = await pool.query(
        'UPDATE estudiantes SET codigo = ?, nombres = ?, apellidos = ?, correo = ?, carrera = ? WHERE id = ?',
        [codigo, nombres, apellidos, correo, carrera, id]
    );
    return result;
};

const eliminarEstudiante = async (id) => {
    const [result] = await pool.query('DELETE FROM estudiantes WHERE id = ?', [id]);
    return result;
};

module.exports = {
    listarEstudiantes,
    registrarEstudiante,
    obtenerEstudiantePorId,
    actualizarEstudiante,
    eliminarEstudiante
};