
const versiculosRepository = require('../repositories/versiculosRepository');

function listarTodas() {
  return versiculosRepository.listarTodas();
}

function buscarPorId(id) {
  return versiculosRepository.buscarPorId(id);
}

function criar(dados) {
  return versiculosRepository.criar(dados);
}

function atualizar(id, dados) {
  return versiculosRepository.atualizar(id, dados);
}

function excluir(id) {
  return versiculosRepository.excluir(id);
}

module.exports = {
  listarTodas,
  buscarPorId,
  criar,
  atualizar,
  excluir
};
