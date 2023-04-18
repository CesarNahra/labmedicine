const Sequelize = require('sequelize');
const connection = require('../database');
const Patient = connection.define('patient', {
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
    emergency_contact: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    list_allergies: {
        type: Sequelize.STRING,
    },
    list_special_cares: {
        type: Sequelize.STRING,
    },
    health_insurance: {
        type: Sequelize.STRING,
    },
    status: {
        type: Sequelize.ENUM(
            "AGUARDANDO_ATENDIMENTO",
            "EM_ATENDIMENTO",
            "ATENDIDO",
            "NAO_ATENDIDO"
        ),
        defaultValue: "AGUARDANDO_ATENDIMENTO"
    },
    total_de_atendimentos: {
        type: Sequelize.INTEGER,
        defaultValue: 0,
    }
});

module.exports = Patient;