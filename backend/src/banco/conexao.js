const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const caminhoBanco = path.join(__dirname, 'pequenos-discipulos.db');

const db = new Database(caminhoBanco);

db.pragma('foreign_keys = ON');

// Lê e executa a estrutura das tabelas
const schema = fs.readFileSync(
    path.join(__dirname, 'schema.sql'),
    'utf8'
);

db.exec(schema);

module.exports = db;