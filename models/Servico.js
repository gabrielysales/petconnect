// Arquivo: models/Servico.js (Confirmado)

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Servico = sequelize.define('Servico', {
    nome: DataTypes.STRING, // Ok, sem cedilha
    valor: DataTypes.FLOAT  // Ok, sem cedilha
});

module.exports = Servico;
