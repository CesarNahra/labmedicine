const Nurse = require('../../models/nurse');

async function deleteSingleNurse(req, res) {
    try {
        const id = req.params.id;

        const nurseInDatabase = await Nurse.findByPk(id);

        if(!nurseInDatabase) {
            return res.status(404).json({mensagem: "Enfermeiro não encontrado"});
        };

        await nurseInDatabase.destroy();

        res.status(204).json({});
    } catch (error) {
        return res.status(500).json({mensagem: "Não conseguimos processar a sua solicitação"});
    }
}

module.exports = deleteSingleNurse;