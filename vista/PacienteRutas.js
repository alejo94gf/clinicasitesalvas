const express = require('express');
const router = express.Router();
const rutapaciente = require('../controlador/PacienteControlador');
const PacienteControlador = require('../controlador/PacienteControlador');

router.get('/', PacienteControlador.vistaTodo);
router.get('/:t1', PacienteControlador.vistaDoc);
router.post('/', PacienteControlador.crearPaciente);
router.put('/:id', PacienteControlador.actualizar);
router.delete('/:id', PacienteControlador.eliminar);

module.exports = router;