const express = require('express');
const router = express.Router();

const historiasController = require('../controllers/historiasController');

router.get('/', historiasController.listar);
router.get('/:id', historiasController.buscar);
router.post('/', historiasController.criar);
router.patch('/:id', historiasController.atualizar);
router.delete('/:id', historiasController.excluir);

module.exports = router;