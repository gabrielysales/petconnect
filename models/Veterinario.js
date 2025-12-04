const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Veterinario = sequelize.define('Veterinario', {
    nome: DataTypes.STRING,
    crm: DataTypes.STRING
});

module.exports = Veterinario;
