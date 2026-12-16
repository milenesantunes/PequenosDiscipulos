const historiasRepository = require('../repositories/historiasRepository');

function listarTodas() {
  return historiasRepository.listarTodas();
}

function buscarPorId(id) {
  return historiasRepository.buscarPorId(id);
}

function criar(dados) {
  return historiasRepository.criar(dados);
}

function atualizar(id, dados) {
  return historiasRepository.atualizar(id, dados);
}

function excluir(id) {
  return historiasRepository.excluir(id);
}

module.exports = {
  listarTodas,
  buscarPorId,
  criar,
  atualizar,
  excluir
};