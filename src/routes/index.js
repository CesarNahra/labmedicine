const { Router } = require('express');

const patientsRoutes = require('./patients.routes');
const doctorsRoutes = require('./doctors.routes');
const nursesRoutes = require('./nurses.routes');
const attendancesRoutes = require('./attendances.routes');

const router = Router();

router.use('/patients', patientsRoutes);
router.use('/doctors', doctorsRoutes);
router.use('/nurses', nursesRoutes);
router.use('/attendances', attendancesRoutes);

module.exports = router;