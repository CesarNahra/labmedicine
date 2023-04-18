const Doctor = require('../../models/doctor');

async function findSingleDoctor(req, res) {
    try {
        const id = req.params.id;

        const singleDoctor = await Doctor.findByPk(id);

        if(!singleDoctor) {
            return res.status(404).json({mensagem: "Médico não encontrado"});
        };

        res.status(200).json(singleDoctor);
    } catch (error) {
        return res.status(500).json({mensagem: "Nâo conseguimos processar a sua solicitação"});
    }
};

module.exports = findSingleDoctor;