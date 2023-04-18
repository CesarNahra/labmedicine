require('dotenv').config();

const yup = require('yup');

const express = require('express');
const app = express();
const connection = require('./src/database');
const port = 3000;

const Patient = require('./src/models/patient');
const Doctor = require('./src/models/doctor');
const Nurse = require('./src/models/nurse');
const Attendance = require('./src/models/attendance');

const validateNewPatient = require('./src/middlewares/validateNewPatient');
const validateNewDoctor = require('./src/middlewares/validateNewDoctor');
const validateNewNurse = require('./src/middlewares/validateNewNurse');
const validateNewAttendance = require('./src/middlewares/validateNewAttendance');

const createPatients = require('./src/controllers/patients/createPatients');
const createDoctors = require('./src/controllers/doctors/createDoctors');
const createNurses = require('./src/controllers/nurses/createNurses');
const createAttendances = require('./src/controllers/attendances/createAttendances');

const findPatients = require('./src/controllers/patients/findPatients');
const findDoctors = require('./src/controllers/doctors/findDoctors');
const findNurses = require('./src/controllers/nurses/findNurses');

const findSinglePatient = require('./src/controllers/patients/findSinglePatient');
const findSingleDoctor = require('./src/controllers/doctors/findSingleDoctor');
const findSingleNurse = require('./src/controllers/nurses/findSingleNurse');

const updateSingleNurse = require('./src/controllers/nurses/updateSingleNurse');
const updateSingleDoctor = require('./src/controllers/doctors/updateSingleDoctor');
const updateSinglePatient = require('./src/controllers/patients/updateSinglePatient');

const updateStatusDoctor = require('./src/controllers/doctors/updateStatusDoctor');
const updateStatusPatient = require('./src/controllers/patients/updateStatusPatient');

const deleteSingleDoctor = require('./src/controllers/doctors/deleteSingleDoctor');
const deleteSinglePatient = require('./src/controllers/patients/deleteSinglePatient');
const deleteSingleNurse = require('./src/controllers/nurses/deleteSingleNurse');

app.use(express.json());

connection.authenticate();
connection.sync({alter: true});

app.post('/patients', validateNewPatient, createPatients);

app.post('/doctors', validateNewDoctor, createDoctors);

app.post('/nurses', validateNewNurse, createNurses);

app.post('/attendances', validateNewAttendance, createAttendances);

app.put('/nurses/:id', updateSingleNurse);

app.put('/doctors/:id', updateSingleDoctor);

app.put('/patients/:id', updateSinglePatient);

app.put('/doctors/:id/status', updateStatusDoctor);

app.put('/patients/:id/status', updateStatusPatient);

app.get('/nurses', findNurses);

app.get('/doctors', findDoctors);

app.get('/patients', findPatients);

app.get('/nurses/:id', findSingleNurse);

app.get('/patients/:id', findSinglePatient);

app.get('/doctors/:id', findSingleDoctor);

app.delete('/nurses/:id', deleteSingleNurse);

app.delete('/doctors/:id', deleteSingleDoctor);

app.delete('/patients/:id', deleteSinglePatient);

app.listen(port, () => {
    console.log(`App rodando na porta ${port}`);
});