const yup = require('yup');
const validation = yup.object().shape({
    name: yup
        .string("O nome deve ser uma string")
        .required("O nome é obrigatório"),
    birthdate: yup
        .string("A data de nascimento deve ser uma string")
        .required("A data de nascimento é obrigatória"),
    cpf: yup
        .string("O CPF deve ser uma string")
        .required("O CPF é obrigatório"),
    phone: yup
        .string("O telefone deve ser uma string")
        .required("O telefone é obrigatório"),
    academic_institute: yup
        .string("O instituto acadêmico deve ser uma string")
        .required("O instituto acadêmico é obrigatório"),
    cofen_uf: yup
        .string("O COFEN deve ser uma string")
        .required("O COFEN é obrigatório")
});

function validateNewNurse(req, res, next) {

    console.log("dado original", req.body);

    try {
        validation.validateSync(req.body);
        next();
    } catch (error) {
        res.status(400).json({"Bad Request": error.message});
    }
};

module.exports = validateNewNurse;