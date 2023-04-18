const Patient = require('../../models/patient');

async function createPatients(req, res) {
    try {
        const data = {
            name: req.body.name,
            gender: req.body.gender,
            cpf: req.body.cpf,
            birthdate: req.body.birthdate,
            phone: req.body.phone,
            emergency_contact: req.body.emergency_contact,
            list_allergies: req.body.list_allergies,
            list_special_cares: req.body.list_special_cares,
            health_insurance: req.body.health_insurance
        }

        const cpfExists = await Patient.findOne({
            where: {
                cpf: req.body.cpf
            }
        });

        if(cpfExists) {
            return res.status(409).json({mensagem: "CPF já cadastrado"});
        };

        const phoneExists = await Patient.findOne({
            where: {
                phone: req.body.phone
            }
        });

        if(phoneExists) {
            return res.status(409).json({mensagem: "Telefone já existente"});
        };

        const patient = await Patient.create(data);

        res.status(201).json(patient);
    } catch (error) {
        return res.status(500).json({mensagem: "Não conseguimos processar a sua solicitação"});
    }
};

module.exports = createPatients;