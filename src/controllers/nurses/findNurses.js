const Nurse = require('../../models/nurse');

async function findNurses(req, res) {
    try {
        const allNurses = await Nurse.findAll();

        res.status(200).json(allNurses)
    } catch (error) {
        return res.status().json({mensagem: "Não conseguimos processar a sua solicitação"}); 
    }
};

module.exports = findNurses;