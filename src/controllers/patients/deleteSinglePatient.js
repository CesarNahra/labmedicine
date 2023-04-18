const Patient = require('../../models/patient');

async function deleteSinglePatient(req, res) {
    try {
        const id = req.params.id;

        const patientInDatabase = await Patient.findByPk(id);

        if(!patientInDatabase) {
            return res.status(404).json({mensagem: "Paciente não encontrado"});
        };

        await patientInDatabase.destroy();

        res.status(204).json({});
    } catch (error) {
        console.log(error);
        return res.status(500).json({mensagem: "Não conseguimos processar a sua solicitação"});
    }
}

module.exports = deleteSinglePatient;