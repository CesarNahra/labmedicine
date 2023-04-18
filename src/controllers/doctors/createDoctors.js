const Doctor = require('../../models/doctor');

async function createDoctors(req, res) {
    try {
        const data = {
            name: req.body.name,
            gender: req.body.gender,
            cpf: req.body.cpf,
            birthdate: req.body.birthdate,
            phone: req.body.phone,
            academic_institute: req.body.academic_institute,
            crm_uf: req.body.crm_uf,
            specialty: req.body.specialty
        }

        const cpfExists = await Doctor.findOne({
            where: {
                cpf: req.body.cpf
            }
        });

        if(cpfExists) {
            return res.status(409).json({mensagem: "CPF já cadastrado"});
        };

        const phoneExists = await Doctor.findOne({
            where: {
                phone: req.body.phone
            }
        });

        if(phoneExists) {
            return res.status(409).json({mensagem: "Telefone já existente"});
        };

        const crmExists = await Doctor.findOne({
            where: {
                crm_uf: req.body.crm_uf
            }
        });

        if(crmExists) {
            return res.status(409).json({mensagem: "CRM já existente"});
        }

        if(!["CLINICO_GERAL", "ANESTESISTA", "DERMATOLOGIA", "GINECOLOGIA", "NEUROLOGIA", "PEDIATRIA", "PSIQUIATRIA", "ORTOPEDIA"].includes(data.specialty)) {
            return res.status(404).json({mensagem: "A especialidade deve ser CLINICO_GERAL, ANESTESISTA, DERMATOLOGIA, NEUROLOGIA, PEDIATRIA, PSIQUIATRIA ou ORTOPEDIA"});
        }

        const doctor = await Doctor.create(data);

        res.status(201).json(doctor);
    } catch (error) {
        console.log(error);
        return res.status(500).json({mensagem: "Não conseguimos processar a sua solicitação"});
    }
};

module.exports = createDoctors;