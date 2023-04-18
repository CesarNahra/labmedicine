const Patient = require('../../models/patient');

async function findSinglePatient(req, res) {
    try {
        const id = req.params.id;

        const singlePatient = await Patient.findByPk(id);

        if(!singlePatient) {
            return res.status(404).json({mensagem: "Paciente não encontrado"});
        };

        res.status(200).json(singlePatient);
    } catch (error) {
        return res.status(500).json({mensagem: "Nâo conseguimos processar a sua solicitação"});
    }
};

module.exports = findSinglePatient;