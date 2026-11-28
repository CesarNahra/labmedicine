const { Router } = require('express');

const validateNewDoctor = require('../middlewares/validateNewDoctor');
const createDoctors = require('../controllers/doctors/createDoctors');
const findDoctors = require('../controllers/doctors/findDoctors');
const findSingleDoctor = require('../controllers/doctors/findSingleDoctor');
const updateSingleDoctor = require('../controllers/doctors/updateSingleDoctor');
const updateStatusDoctor = require('../controllers/doctors/updateStatusDoctor');
const deleteSingleDoctor = require('../controllers/doctors/deleteSingleDoctor');

const router = Router();

router.post('/', validateNewDoctor, createDoctors);
router.get('/', findDoctors);
router.get('/:id', findSingleDoctor);
router.put('/:id', updateSingleDoctor);
router.put('/:id/status', updateStatusDoctor);
router.delete('/:id', deleteSingleDoctor);

module.exports = router;