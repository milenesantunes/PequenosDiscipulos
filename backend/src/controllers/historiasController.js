
const historiasService = require('../services/historiasService');

function listar(req, res) {
  res.status(200).json(historiasService.listarTodas());
}

function buscar(req, res) {
  const historia = historiasService.buscarPorId(Number(req.params.id));

  if (!historia) {
    return res.status(404).json({ erro: 'História não encontrada.' });
  }

  res.status(200).json(historia);
}

function criar(req, res) {
  const { titulo, referencia, conteudo } = req.body;

  if (!titulo || !referencia || !conteudo) {
    return res.status(400).json({
      erro: 'Informe título, referência e conteúdo.'
    });
  }

  const historia = historiasService.criar({ titulo, referencia, conteudo });
  res.status(201).json(historia);
}

function atualizar(req, res) {
  const { titulo, referencia, conteudo } = req.body;

  if (!titulo || !referencia || !conteudo) {
    return res.status(400).json({
      erro: 'Informe título, referência e conteúdo.'
    });
  }

  const historia = historiasService.atualizar(
    Number(req.params.id),
    { titulo, referencia, conteudo }
  );

  if (!historia) {
    return res.status(404).json({ erro: 'História não encontrada.' });
  }

  res.status(200).json(historia);
}

function excluir(req, res) {
  const excluida = historiasService.excluir(Number(req.params.id));

  if (!excluida) {
    return res.status(404).json({ erro: 'História não encontrada.' });
  }

  res.status(204).send();
}

module.exports = { listar, buscar, criar, atualizar, excluir };
