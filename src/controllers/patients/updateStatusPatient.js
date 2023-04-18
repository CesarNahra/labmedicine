const Patient = require('../../models/patient');

async function updateStatusPatient(req, res) {
    try {
        const id = req.params.id;

        const patientInDatabase = await Patient.findByPk(id);

        if(!patientInDatabase) {
            return res.status(404).json({mensagem: "Paciente não encontrado"});
        };

        patientInDatabase.status = req.body.status || doctorInDatabase.status;

        await patientInDatabase.save();

        res.status(200).json(patientInDatabase);
    } catch (error) {
        return res.status(500).json({mensagem: "Não conseguimos processar a sua solicitação"});
    }
};

module.exports = updateStatusPatient;