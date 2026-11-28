const express = require('express');
const router = express.Router();
const estudianteController = require('../controllers/estudianteController');

router.get('/', estudianteController.listar);
router.post('/', estudianteController.registrar);
router.get('/:id', estudianteController.obtenerPorId);
router.put('/:id', estudianteController.actualizar);
router.delete('/:id', estudianteController.eliminar);

module.exports = router;