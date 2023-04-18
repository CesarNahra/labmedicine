const Doctor = require('../../models/doctor');

async function findDoctors(req, res) {
    try {
        const filter = req.query;

        if(filter.specialty) {
            if(!["CLINICO_GERAL", "ANESTESISTA", "DERMATOLOGIA", "GINECOLOGIA", "NEUROLOGIA", "PEDIATRIA", "PSIQUIATRIA", "ORTOPEDIA"].includes(filter.specialty)) {
                return res.status(404).json({mensagem: "A especialdade deve ser CLINICO_GERAL, ANESTESISTA, DERMATOLOGIA, NEUROLOGIA, PEDIATRIA, PSIQUIATRIA ou ORTOPEDIA"});
            };

            const filteredDoctors = await Doctor.findAll({
                where: {
                    specialty: filter.specialty,
                }
            });

            res.status(200).json(filteredDoctors);
        } else {
            const allDoctors = await Doctor.findAll();

            res.status(200).json(allDoctors);
        };
    } catch (error) {
        return res.status(500).json({mensagem: "Não conseguimos processar a sua solicitação"});
    }
};
module.exports = findDoctors;