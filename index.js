require('dotenv').config();
const yup = require('yup');
const express = require('express');
const connection = require('./src/database');
const routes = require('./src/routes');

require('./src/models/patient');
require('./src/models/doctor');
require('./src/models/nurse');
require('./src/models/attendance');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(routes);

connection.authenticate();
connection.sync({alter: true});

async function startServer() {
    try {
        await connection.authenticate();
        console.log('Conexão com o banco de dados estabelecida com sucesso.');

        await connection.sync({ alter: true });
        console.log('Modelos sincronizados com o banco de dados.');

        app.listen(port, () => {
            console.log(`App rodando na porta ${port}`);
        });
    } catch (error) {
        console.error('Falha ao iniciar o servidor ou conectar ao banco:', error);
        process.exit(1);
    }
}

startServer();