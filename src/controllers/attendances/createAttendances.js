const Attendance = require('../../models/attendance');
const Patient = require('../../models/patient');
const Doctor = require('../../models/doctor');

async function createAttendances(req, res) {
    try {
        const data = {
            patient_id: req.body.patient_id,
            doctor_id: req.body.doctor_id,
        }

        const attendance = await Attendance.create(data);

        const attendancePatient = await Patient.findOne({
            where: {
                id: data.patient_id
            }
        });

        const attendanceDoctor = await Doctor.findOne({
            where: {
                id: data.doctor_id
            }
        });

        attendancePatient.status = "ATENDIDO"

        attendancePatient.total_de_atendimentos = attendancePatient.total_de_atendimentos + 1
        attendanceDoctor.total_de_atendimentos = attendanceDoctor.total_de_atendimentos + 1

        await attendancePatient.save();

        await attendanceDoctor.save();

        res.status(200).json({mensagem: "Atendimento realizado com sucesso"});
    } catch (error) {
        console.log(error);
        return res.status(500).json({mensagem: "Não conseguimos processar a sua solicitação"});
    }
};

module.exports = createAttendances;