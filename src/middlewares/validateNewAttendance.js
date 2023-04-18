const yup = require('yup');
const validation = yup.object().shape({
    patient_id: yup
        .number("O ID do paciente deve ser um número")
        .required("O ID do paciente é obrigatório"),
    doctor_id: yup
        .number("O ID do médico deve ser um número")
        .required("O ID do médico é obrigatório")
});

function validateNewAttendance(req, res, next) {

    console.log("dado original", req.body);

    try {
        validation.validateSync(req.body);
        next();
    } catch (error) {
        res.status(400).json({mensagem: error.message});
    }
};

module.exports = validateNewAttendance;