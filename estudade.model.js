const { DataTypes } = require ('sequelize');
const sequelize = require ('../config/db');

const Estudante = sequelize.define(
 'Estudante',
 {
    nome: {
        type: DataTypes.STRING,
    },
    idade: { 
        type: DataTypes.INTEGER,
    }
 },
 {
    tableName: 'estudante',
    timestamps: true
 }
);

module.exports = Estudante;
