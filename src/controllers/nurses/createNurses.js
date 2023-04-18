const Nurse = require('../../models/nurse');

async function createNurses(req, res) {
    try {
        const data = {
            name: req.body.name,
            gender: req.body.gender,
            cpf: req.body.cpf,
            birthdate: req.body.birthdate,
            phone: req.body.phone,
            academic_institute: req.body.academic_institute,
            cofen_uf: req.body.cofen_uf,
        }

        const cpfExists = await Nurse.findOne({
            where: {
                cpf: req.body.cpf
            }
        });

        if(cpfExists) {
            return res.status(409).json({mensagem: "CPF já cadastrado"});
        };

        const phoneExists = await Nurse.findOne({
            where: {
                phone: req.body.phone
            }
        });

        if(phoneExists) {
            return res.status(409).json({mensagem: "Telefone já existente"});
        };

        const cofenExists = await Nurse.findOne({
            where: {
                cofen_uf: req.body.cofen_uf
            }
        });

        if(cofenExists) {
            return res.status(409).json({mensagem: "COFEN já existente"});
        }

        const nurse = await Nurse.create(data);

        res.status(201).json(nurse);
    } catch (error) {
        return res.status(500).json({mensagem: "Não conseguimos processar a sua solicitação"});
    }
};

module.exports = createNurses;