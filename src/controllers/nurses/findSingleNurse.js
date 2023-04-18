const Nurse = require('../../models/nurse');

async function findSingleNurse(req, res) {
    try {
        const id = req.params.id;

        const singleNurse = await Nurse.findByPk(id);

        if(!singleNurse) {
            return res.status(404).json({mensagem: "Enfermeiro não encontrado"});
        };

        res.status(200).json(singleNurse);
    } catch (error) {
        return res.status(500).json({mensagem: "Nâo conseguimos processar a sua solicitação"});
    }
};

module.exports = findSingleNurse;