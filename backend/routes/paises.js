const express = require('express');
const router = express.Router();

const {
    listarPaises,
    buscarPaisPorId,
    cadastrarPais,
    atualizarPais,
    deletarPais
} = require('../controllers/paisesController');

router.get('/', listarPaises);
router.get('/:id', buscarPaisPorId);
router.post('/', cadastrarPais);
router.put('/:id', atualizarPais);
router.delete('/:id', deletarPais);

module.exports = router;
