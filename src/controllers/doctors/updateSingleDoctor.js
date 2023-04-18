const Doctor = require('../../models/doctor');

async function updateSingleDoctor(req, res) {
    try {
        const id = req.params.id;

        const doctorInDatabase = await Doctor.findByPk(id);

        if(!doctorInDatabase) {
            return res.status(404).json({mensagem: "Médico não encontrado"});
        };

        doctorInDatabase.name = req.body.name || doctorInDatabase.name;
        doctorInDatabase.gender = req.body.gender || doctorInDatabase.gender;
        doctorInDatabase.phone = req.body.phone || doctorInDatabase.phone;
        doctorInDatabase.crm_uf = req.body.crm_uf || doctorInDatabase.crm_uf;
        doctorInDatabase.specialty = req.body.specialty || doctorInDatabase.specialty;

        await doctorInDatabase.save();

        res.status(200).json(doctorInDatabase);
    } catch (error) {
        return res.status(500).json({mensagem: "Não conseguimos processar a sua solicitação"});
    }
};

module.exports = updateSingleDoctor;