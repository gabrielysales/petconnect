const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Prestador = sequelize.define('Prestador', {
    nome: DataTypes.STRING,
    especialidade: DataTypes.STRING
});

module.exports = Prestador;
