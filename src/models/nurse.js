const Sequelize = require('sequelize');
const connection = require('../database');
const Nurse = connection.define('nurse', {
    id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    gender: {
        type: Sequelize.STRING,
    },
    birthdate: {
        type: Sequelize.DATEONLY,
        allowNull: false,
    },
    cpf: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
    },
    phone: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
    },
    academic_institute: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    cofen_uf: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
    }
});

module.exports = Nurse;