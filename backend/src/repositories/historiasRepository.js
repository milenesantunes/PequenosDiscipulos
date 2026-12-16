
const db = require('../banco/conexao');

// Lista todas as histórias
function listarTodas() {
  return db.prepare(`
    SELECT * FROM historias ORDER BY id
  `).all();
}

// Busca uma história pelo ID
function buscarPorId(id) {
  return db.prepare(`
    SELECT * FROM historias WHERE id = ?
  `).get(id);
}

// Cadastra uma nova história
function criar(historia) {
  const resultado = db.prepare(`
    INSERT INTO historias (titulo, referencia, conteudo)
    VALUES (?, ?, ?)
  `).run(
    historia.titulo,
    historia.referencia,
    historia.conteudo
  );

  return buscarPorId(resultado.lastInsertRowid);
}

// Atualiza uma história
function atualizar(id, historia) {
  const resultado = db.prepare(`
    UPDATE historias
    SET titulo = ?, referencia = ?, conteudo = ?
    WHERE id = ?
  `).run(
    historia.titulo,
    historia.referencia,
    historia.conteudo,
    id
  );

  if (resultado.changes === 0) {
    return null;
  }

  return buscarPorId(id);
}

// Exclui uma história
function excluir(id) {
  const resultado = db.prepare(`
    DELETE FROM historias WHERE id = ?
  `).run(id);

  return resultado.changes > 0;
}

module.exports = {
  listarTodas,
  buscarPorId,
  criar,
  atualizar,
  excluir
};
