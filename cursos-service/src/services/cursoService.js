const pool = require('../config/db');

const listarCursos = async () => {
    const [rows] = await pool.query('CALL sp_listar_cursos()');
    return rows[0];
};

const registrarCurso = async (curso) => {
    const { codigo, nombre, creditos, docente } = curso;
    const [result] = await pool.query(
        'CALL sp_registrar_curso(?, ?, ?, ?)',
        [codigo, nombre, creditos, docente]
    );
    return result;
};

const obtenerCursoPorId = async (id) => {
    const [rows] = await pool.query('SELECT * FROM cursos WHERE id = ?', [id]);
    return rows[0];
};

const actualizarCurso = async (id, curso) => {
    const { codigo, nombre, creditos, docente } = curso;
    const [result] = await pool.query(
        'UPDATE cursos SET codigo = ?, nombre = ?, creditos = ?, docente = ? WHERE id = ?',
        [codigo, nombre, creditos, docente, id]
    );
    return result;
};

const eliminarCurso = async (id) => {
    const [result] = await pool.query('DELETE FROM cursos WHERE id = ?', [id]);
    return result;
};

module.exports = {
    listarCursos,
    registrarCurso,
    obtenerCursoPorId,
    actualizarCurso,
    eliminarCurso
};