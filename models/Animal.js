const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Animal = sequelize.define('Animal', {
    nome: DataTypes.STRING,
    especie: DataTypes.STRING,
    tutor: DataTypes.STRING
});

module.exports = Animal;
