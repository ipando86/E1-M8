const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Tarea = sequelize.define('Tarea', {
  titulo: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  descripcion: {
    type: DataTypes.TEXT,
  },
  completada: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
}, {
  timestamps: true // Crea automáticamente createdAt y updatedAt
});

module.exports = Tarea;