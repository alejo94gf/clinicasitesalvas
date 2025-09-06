const Paciente = require('../modelo/PacienteModelo');

const PacienteControlador = {
    async vistaTodo(req, res) {
        try {
            const pacientes = await Paciente.mostrarTodo();
            res.status(200).json(pacientes);
        } catch (error) {
            console.error('Error al mostrar pacients:', error);
            res.status(500).json({ mensaje: 'Error al obtener los pacientes' });
        }
    },

    async vistaDoc(req, res) {
        const { t1: id } = req.params;
        try {
            const pacientes = await Paciente.mostrarDoc(id);
            res.status(200).json(pacientes);
        } catch (error) {
            console.error('Error al mostrar pacientes:', error);
            res.status(500).json({ mensaje: 'Error al obtener los pacientes' });
        }
    },

async crearPaciente(req, res) {
        const { t1: documentos, t2: nombres, t3: telefono, t4: correo, t5: direccion } = req.body;
        if (!documentos || !nombres || !telefono || !correo || !direccion) {
            return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
        }

        try {
            const nuevopaciente = new Paciente(documentos, nombres, telefono, correo, direccion);
            const pacienteGuardado = await nuevopaciente.guardarPaciente();
            res.status(201).json(pacienteGuardado);
        } catch (error) {
            console.error('Error al crear paciente:', error);
            res.status(500).json({ mensaje: 'Error al crear el paciente' });
        }
    },

  async actualizar(req, res) {
    const { id } = req.params;
    const { t1: documentos, t2: nombres, t3: telefono, t4: correo, t5: direccion } = req.body;

    // Validar si hay al menos un campo para actualizar
    if (![documentos, nombres, telefono, correo, direccion].some(campo => campo !== undefined && campo !== null && campo !== '')) {
        return res.status(400).json({ mensaje: 'No hay datos válidos para actualizar' });
    }

    try {
        const pacienteExistente = await Paciente.mostrarDoc(id);
        if (!pacienteExistente) {
            return res.status(404).json({ mensaje: 'Paciente no encontrado' });
        }

        const datos = new Paciente(documentos, nombres, telefono, correo, direccion);

        const pacienteActualizado = await Paciente.update(id, datos);
        res.status(200).json(pacienteActualizado);
    } catch (error) {
        console.error('Error al actualizar paciente:', error);
        res.status(500).json({ mensaje: 'Error al actualizar el paciente' });
    }
},

async eliminar(req, res) {
        const { id } = req.params;
        try {
            const eliminado = await Paciente.delete(id);
            if (!eliminado) {
                return res.status(404).json({ mensaje: 'Médico no encontrado' });
            }
            res.status(200).json({ mensaje: 'Médico eliminado correctamente' });
        } catch (error) {
            console.error('Error al eliminar médico:', error);
            res.status(500).json({ mensaje: 'Error al eliminar el médico' });
        }
    }


};

module.exports = PacienteControlador;