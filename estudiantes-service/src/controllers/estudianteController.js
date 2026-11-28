const estudianteService = require('../services/estudianteService');

const listar = async (req, res) => {
    try {
        const estudiantes = await estudianteService.listarEstudiantes();
        res.status(200).json(estudiantes);
    } catch (error) {
        res.status(500).json({ error: 'Error al listar estudiantes', detalle: error.message });
    }
};

const registrar = async (req, res) => {
    try {
        const { codigo, nombres, apellidos, correo, carrera } = req.body;
        // Validación básica
        if (!codigo || !nombres || !apellidos || !correo || !carrera) {
            return res.status(400).json({ error: 'Todos los campos son obligatorios' });
        }
        await estudianteService.registrarEstudiante(req.body);
        res.status(201).json({ mensaje: 'Estudiante registrado exitosamente' });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ error: 'El código o correo ya existe' });
        }
        res.status(500).json({ error: 'Error al registrar estudiante', detalle: error.message });
    }
};

const obtenerPorId = async (req, res) => {
    try {
        const estudiante = await estudianteService.obtenerEstudiantePorId(req.params.id);
        if (!estudiante) {
            return res.status(404).json({ error: 'Estudiante no encontrado' });
        }
        res.status(200).json(estudiante);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener estudiante', detalle: error.message });
    }
};

const actualizar = async (req, res) => {
    try {
        const { codigo, nombres, apellidos, correo, carrera } = req.body;
        if (!codigo || !nombres || !apellidos || !correo || !carrera) {
            return res.status(400).json({ error: 'Todos los campos son obligatorios' });
        }
        const result = await estudianteService.actualizarEstudiante(req.params.id, req.body);
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Estudiante no encontrado' });
        }
        res.status(200).json({ mensaje: 'Estudiante actualizado exitosamente' });
    } catch (error) {
        res.status(500).json({ error: 'Error al actualizar estudiante', detalle: error.message });
    }
};

const eliminar = async (req, res) => {
    try {
        const result = await estudianteService.eliminarEstudiante(req.params.id);
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Estudiante no encontrado' });
        }
        res.status(200).json({ mensaje: 'Estudiante eliminado exitosamente' });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar estudiante', detalle: error.message });
    }
};

module.exports = {
    listar,
    registrar,
    obtenerPorId,
    actualizar,
    eliminar
};