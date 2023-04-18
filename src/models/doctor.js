const Sequelize = require('sequelize');
const connection = require('../database');
const Doctor = connection.define('doctor', {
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
    crm_uf: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
    },
    specialty: {
        type: Sequelize.ENUM(
            "CLINICO_GERAL",
            "ANESTESISTA",
            "DERMATOLOGIA",
            "GINECOLOGIA",
            "NEUROLOGIA",
            "PEDIATRIA",
            "PSIQUIATRIA",
            "ORTOPEDIA"
        ),
        allowNull: false,
    },
    system_status: {
        type: Sequelize.ENUM(
            "ATIVO",
            "INATIVO"
        ),
        defaultValue: "ATIVO"
    },
    total_de_atendimentos: {
        type: Sequelize.INTEGER,
        defaultValue: 0,
    }
});

module.exports = Doctor;