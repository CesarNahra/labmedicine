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

app.listen(port, () => {
    console.log(`App rodando na porta ${port}`);
});