const db = require('./conexao');

const historias = require('../data/historias');
const versiculos = require('../data/versiculos');
const perguntas = require('../data/quiz');

const inserirHistoria = db.prepare(`
  INSERT OR IGNORE INTO historias (id, titulo, referencia, conteudo)
  VALUES (?, ?, ?, ?)
`);

const inserirVersiculo = db.prepare(`
  INSERT OR IGNORE INTO versiculos (id, referencia, texto, explicacao)
  VALUES (?, ?, ?, ?)
`);

const inserirPergunta = db.prepare(`
  INSERT OR IGNORE INTO perguntas (id, pergunta, opcoes, correta)
  VALUES (?, ?, ?, ?)
`);

const popularBanco = db.transaction(() => {
  for (const historia of historias) {
    inserirHistoria.run(
      historia.id,
      historia.titulo,
      historia.referencia,
      historia.conteudo
    );
  }

  for (const versiculo of versiculos) {
    inserirVersiculo.run(
      versiculo.id,
      versiculo.referencia,
      versiculo.texto,
      versiculo.explicacao
    );
  }

  for (const pergunta of perguntas) {
    inserirPergunta.run(
      pergunta.id,
      pergunta.pergunta,
      JSON.stringify(pergunta.opcoes),
      pergunta.correta
    );
  }
});

popularBanco();

console.log('Banco de dados populado com sucesso!');
console.log(`Histórias: ${historias.length}`);
console.log(`Versículos: ${versiculos.length}`);
console.log(`Perguntas: ${perguntas.length}`);

db.close();