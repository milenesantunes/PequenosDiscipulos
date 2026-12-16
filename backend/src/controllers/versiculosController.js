const versiculosService = require('../services/versiculosService');

function listar(req, res) {
  res.status(200).json(versiculosService.listarTodas());
}

function buscar(req, res) {
  const versiculo = versiculosService.buscarPorId(Number(req.params.id));

  if (!versiculo) {
    return res.status(404).json({ erro: 'Versículo não encontrado.' });
  }

  res.status(200).json(versiculo);
}

function criar(req, res) {
  const { referencia, texto, explicacao } = req.body;

  if (!referencia || !texto) {
    return res.status(400).json({
      erro: 'Informe referência e texto.'
    });
  }

  const versiculo = versiculosService.criar({ referencia, texto, explicacao });
  res.status(201).json(versiculo);
}

function atualizar(req, res) {
  const { referencia, texto, explicacao } = req.body;

  if (!referencia || !texto) {
    return res.status(400).json({
      erro: 'Informe referência e texto.'
    });
  }

  const versiculo = versiculosService.atualizar(
    Number(req.params.id),
    { referencia, texto, explicacao }
  );

  if (!versiculo) {
    return res.status(404).json({ erro: 'Versículo não encontrado.' });
  }

  res.status(200).json(versiculo);
}

function excluir(req, res) {
  const excluido = versiculosService.excluir(Number(req.params.id));

  if (!excluido) {
    return res.status(404).json({ erro: 'Versículo não encontrado.' });
  }

  res.status(204).send();
}

module.exports = { listar, buscar, criar, atualizar, excluir };