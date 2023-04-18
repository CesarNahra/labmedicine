const Doctor = require('../../models/doctor');

async function deleteSingleDoctor(req, res) {
    try {
        const id = req.params.id;

        const doctorInDatabase = await Doctor.findByPk(id);

        if(!doctorInDatabase) {
            return res.status(404).json({mensagem: "Médico não encontrado"});
        };

        await doctorInDatabase.destroy();

        res.status(204).json();
    } catch (error) {
        console.log(error);
        return res.status(500).json({mensagem: "Não conseguimos processar a sua solicitação"});
    }
}

module.exports = deleteSingleDoctor;