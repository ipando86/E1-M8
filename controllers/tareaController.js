const Tarea = require('../models/Tarea');

// 1. Obtener Todas las Tareas (GET)
const obtenerTareas = async (req, res) => {
  try {
    const tareas = await Tarea.findAll();
    res.status(200).json(tareas);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener las tareas' });
  }
};

// 2. Obtener una Tarea por su ID (GET)
const obtenerTareaPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const tarea = await Tarea.findByPk(id);
    
    if (!tarea) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }
    
    res.status(200).json(tarea);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener la tarea' });
  }
};

// 3. Crear una Nueva Tarea (POST)
const crearTarea = async (req, res) => {
  try {
    const nuevaTarea = await Tarea.create(req.body);
    res.status(201).json(nuevaTarea);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear la tarea' });
  }
};

// 4. Actualizar una Tarea Existente (PUT)
const actualizarTarea = async (req, res) => {
  try {
    const { id } = req.params;
    const [filasActualizadas] = await Tarea.update(req.body, {
      where: { id: id }
    });

    if (filasActualizadas === 0) {
      return res.status(404).json({ error: 'Tarea no encontrada para actualizar' });
    }

    // Buscamos la tarea actualizada para devolverla
    const tareaActualizada = await Tarea.findByPk(id);
    res.status(200).json(tareaActualizada);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar la tarea' });
  }
};

// 5. Eliminar una Tarea (DELETE)
const eliminarTarea = async (req, res) => {
  try {
    const { id } = req.params;
    const filasEliminadas = await Tarea.destroy({
      where: { id: id }
    });

    if (filasEliminadas === 0) {
      return res.status(404).json({ error: 'Tarea no encontrada para eliminar' });
    }

    res.status(204).send(); // 204 No Content: Éxito, pero sin cuerpo de respuesta
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar la tarea' });
  }
};

module.exports = {
  obtenerTareas,
  obtenerTareaPorId,
  crearTarea,
  actualizarTarea,
  eliminarTarea
};