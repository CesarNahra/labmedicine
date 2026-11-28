const { Router } = require('express');

const validateNewPatient = require('../middlewares/validateNewPatient');
const createPatients = require('../controllers/patients/createPatients');
const findPatients = require('../controllers/patients/findPatients');
const findSinglePatient = require('../controllers/patients/findSinglePatient');
const updateSinglePatient = require('../controllers/patients/updateSinglePatient');
const updateStatusPatient = require('../controllers/patients/updateStatusPatient');
const deleteSinglePatient = require('../controllers/patients/deleteSinglePatient');

const router = Router();

router.post('/', validateNewPatient, createPatients);
router.get('/', findPatients);
router.get('/:id', findSinglePatient);
router.put('/:id', updateSinglePatient);
router.put('/:id/status', updateStatusPatient);
router.delete('/:id', deleteSinglePatient);

module.exports = router;