const sequelize = require('./db');
const Tarea = require('./models/Tarea');

const poblarBaseDeDatos = async () => {
  try {
    await sequelize.sync({ force: true }); // CUIDADO: force: true borra la tabla existente
    console.log('Tabla Tareas sincronizada.');

    const tareasIniciales = [];
    for (let i = 1; i <= 10; i++) {
      tareasIniciales.push({
        titulo: `Tarea de prueba ${i}`,
        descripcion: `Descripción detallada para la tarea número ${i}. Aprender API REST.`,
        completada: i % 2 === 0 // Alterna entre true y false
      });
    }

    await Tarea.bulkCreate(tareasIniciales);
    console.log('¡10 tareas creadas exitosamente!');
    process.exit();
  } catch (error) {
    console.error('Error al poblar la base de datos:', error);
    process.exit(1);
  }
};

poblarBaseDeDatos();