const { Router } = require('express');

const validateNewAttendance = require('../middlewares/validateNewAttendance');
const createAttendances = require('../controllers/attendances/createAttendances');

const router = Router();

router.post('/', validateNewAttendance, createAttendances);

module.exports = router;