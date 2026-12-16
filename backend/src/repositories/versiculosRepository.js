
const db = require('../banco/conexao');

// Lista todos os versículos
function listarTodas() {
  return db.prepare(`
    SELECT * FROM versiculos ORDER BY id
  `).all();
}

// Busca um versículo pelo ID
function buscarPorId(id) {
  return db.prepare(`
    SELECT * FROM versiculos WHERE id = ?
  `).get(id);
}

// Cadastra um novo versículo
function criar(versiculo) {
  const resultado = db.prepare(`
    INSERT INTO versiculos (referencia, texto, explicacao)
    VALUES (?, ?, ?)
  `).run(
    versiculo.referencia,
    versiculo.texto,
    versiculo.explicacao || null
  );

  return buscarPorId(resultado.lastInsertRowid);
}

// Atualiza um versículo
function atualizar(id, versiculo) {
  const resultado = db.prepare(`
    UPDATE versiculos
    SET referencia = ?, texto = ?, explicacao = ?
    WHERE id = ?
  `).run(
    versiculo.referencia,
    versiculo.texto,
    versiculo.explicacao || null,
    id
  );

  if (resultado.changes === 0) {
    return null;
  }

  return buscarPorId(id);
}

// Exclui um versículo
function excluir(id) {
  const resultado = db.prepare(`
    DELETE FROM versiculos WHERE id = ?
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
