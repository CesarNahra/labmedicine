const { Router } = require('express');

const validateNewNurse = require('../middlewares/validateNewNurse');
const createNurses = require('../controllers/nurses/createNurses');
const findNurses = require('../controllers/nurses/findNurses');
const findSingleNurse = require('../controllers/nurses/findSingleNurse');
const updateSingleNurse = require('../controllers/nurses/updateSingleNurse');
const deleteSingleNurse = require('../controllers/nurses/deleteSingleNurse');

const router = Router();

router.post('/', validateNewNurse, createNurses);
router.get('/', findNurses);
router.get('/:id', findSingleNurse);
router.put('/:id', updateSingleNurse);
router.delete('/:id', deleteSingleNurse);

module.exports = router;