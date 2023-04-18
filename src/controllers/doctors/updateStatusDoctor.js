const Doctor = require('../../models/doctor');

async function updateStatusDoctor(req, res) {
    try {
        const id = req.params.id;

        const doctorInDatabase = await Doctor.findByPk(id);

        if(!doctorInDatabase) {
            return res.status(404).json({mensagem: "Médico não encontrado"});
        };

        doctorInDatabase.system_status = req.body.system_status || doctorInDatabase.system_status;

        await doctorInDatabase.save();

        res.status(200).json(doctorInDatabase);
    } catch (error) {
        return res.status(500).json({mensagem: "Não conseguimos processar a sua solicitação"});
    }
};

module.exports = updateStatusDoctor;