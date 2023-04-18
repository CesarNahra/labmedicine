const Nurse = require('../../models/nurse');

async function updateSingleNurse(req, res) {
    try {
        const id = req.params.id;

        const nurseInDatabase = await Nurse.findByPk(id);

        if(!nurseInDatabase) {
            return res.status(404).json({mensagem: "Enfermeiro não encontrado"});
        };

        nurseInDatabase.name = req.body.name || nurseInDatabase.name;
        nurseInDatabase.gender = req.body.gender || nurseInDatabase.gender;
        nurseInDatabase.phone = req.body.phone || nurseInDatabase.phone;
        nurseInDatabase.cofen_uf = req.body.cofen_uf || nurseInDatabase.cofen_uf;

        await nurseInDatabase.save();

        res.status(200).json(nurseInDatabase);
    } catch (error) {
        return res.status(500).json({mensagem: "Não conseguimos processar a sua solicitação"});
    }
};

module.exports = updateSingleNurse;