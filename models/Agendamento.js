// Arquivo: models/Agendamento.js (Corrigido)

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Agendamento = sequelize.define('Agendamento', {
    data: DataTypes.STRING,
    horario: DataTypes.STRING,
    servico: DataTypes.STRING // <-- Corrigido: 'servico'
});

module.exports = Agendamento;