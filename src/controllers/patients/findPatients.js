const Patient = require('../../models/patient');

async function findPatients(req, res) {
    try {
        const filter = req.query;

        if(filter.status) {
            if(!['AGUARDANDO_ATENDIMENTO', 'EM_ATENDIMENTO', 'ATENDIDO', 'NAO_ATENDIDO'].includes(filter.status)) {
                return res.status(404).json({mensagem: "O status do paciente precisa ser: AGUARDANDO_ATENDIMENTO, EM_ATENDIMENTO, ATENDIDO, NAO_ATENDIDO"});
            };

            const filteredPatients = await Patient.findAll({
                where: {
                    status: filter.status
                }
            });

            res.status(200).json(filteredPatients);
        } else {
            const allpatients = await Patient.findAll();

            res.status(200).json(allpatients);
        };
    } catch (error) {
        return res.status(500).json({mensagem: "Não conseguimos processar a sua solicitação"});
    }
};

module.exports = findPatients;