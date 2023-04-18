const Patient = require('../../models/patient');

async function updateSinglePatient(req, res) {
    try {
        const id = req.params.id;

        const patientInDatabase = await Patient.findByPk(id);

        if(!patientInDatabase) {
            return res.status(404).json({mensagem: "Paciente não encontrado"});
        };

        patientInDatabase.name = req.body.name || patientInDatabase.name;
        patientInDatabase.gender = req.body.gender || patientInDatabase.gender;
        patientInDatabase.phone = req.body.phone || patientInDatabase.phone;
        patientInDatabase.list_allergies = req.body.list_allergies || patientInDatabase.list_allergies;
        patientInDatabase.list_special_cares = req.body.list_special_cares || patientInDatabase.list_special_cares;
        patientInDatabase.health_insurance = req.body.health_insurance || patientInDatabase.health_insurance

        await patientInDatabase.save();

        res.status(200).json(patientInDatabase);
    } catch (error) {
        return res.status(500).json({mensagem: "Não conseguimos processar a sua solicitação"});
    }
};

module.exports = updateSinglePatient;