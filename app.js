const express = require('express');
require('dotenv').config();
const sequelize = require('./db');
const rutasTareas = require('./routes/tareas');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware global para parsear JSON (¡Fundamental para POST y PUT!)
app.use(express.json());

// Montar las rutas
app.use('/tareas', rutasTareas);

// Sincronizar base de datos e iniciar servidor
const iniciarServidor = async () => {
  try {
    await sequelize.authenticate();
    console.log('Conexión a PostgreSQL establecida correctamente.');
    
    // Sincroniza los modelos (crea la tabla si no existe)
    await sequelize.sync(); 
    
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Error al conectar con la base de datos:', error);
  }
};

iniciarServidor();