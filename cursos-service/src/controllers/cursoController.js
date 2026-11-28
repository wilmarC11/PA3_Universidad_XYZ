const cursoService = require('../services/cursoService');

const listar = async (req, res) => {
    try {
        const cursos = await cursoService.listarCursos();
        res.status(200).json(cursos);
    } catch (error) {
        res.status(500).json({ error: 'Error al listar cursos', detalle: error.message });
    }
};

const registrar = async (req, res) => {
    try {
        const { codigo, nombre, creditos, docente } = req.body;
        if (!codigo || !nombre || !creditos || !docente) {
            return res.status(400).json({ error: 'Todos los campos son obligatorios' });
        }
        await cursoService.registrarCurso(req.body);
        res.status(201).json({ mensaje: 'Curso registrado exitosamente' });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ error: 'El código del curso ya existe' });
        }
        res.status(500).json({ error: 'Error al registrar curso', detalle: error.message });
    }
};

const obtenerPorId = async (req, res) => {
    try {
        const curso = await cursoService.obtenerCursoPorId(req.params.id);
        if (!curso) {
            return res.status(404).json({ error: 'Curso no encontrado' });
        }
        res.status(200).json(curso);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener curso', detalle: error.message });
    }
};

const actualizar = async (req, res) => {
    try {
        const { codigo, nombre, creditos, docente } = req.body;
        if (!codigo || !nombre || !creditos || !docente) {
            return res.status(400).json({ error: 'Todos los campos son obligatorios' });
        }
        const result = await cursoService.actualizarCurso(req.params.id, req.body);
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Curso no encontrado' });
        }
        res.status(200).json({ mensaje: 'Curso actualizado exitosamente' });
    } catch (error) {
        res.status(500).json({ error: 'Error al actualizar curso', detalle: error.message });
    }
};

const eliminar = async (req, res) => {
    try {
        const result = await cursoService.eliminarCurso(req.params.id);
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Curso no encontrado' });
        }
        res.status(200).json({ mensaje: 'Curso eliminado exitosamente' });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar curso', detalle: error.message });
    }
};

module.exports = {
    listar,
    registrar,
    obtenerPorId,
    actualizar,
    eliminar
};