const express = require('express');
const router = express.Router();

const versiculosController = require('../controllers/versiculosController');

router.get('/', versiculosController.listar);
router.get('/:id', versiculosController.buscar);
router.post('/', versiculosController.criar);
router.patch('/:id', versiculosController.atualizar);
router.delete('/:id', versiculosController.excluir);

module.exports = router;