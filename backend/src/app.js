
const express = require('express');

require('./banco/conexao');

const app = express();

// Permite receber dados em formato JSON
app.use(express.json());

// Importa as rotas
const historiasRoutes = require('./routes/historiasRoutes');
const versiculosRoutes = require('./routes/versiculosRoutes');

// Rota inicial
app.get('/', (req, res) => {
  res.status(200).json({
    nome: 'Pequenos Discípulos',
    mensagem: 'Bem-vindo à API!',
    status: 'Funcionando perfeitamente!'
  });
});

// Registra as rotas
app.use('/historias', historiasRoutes);
app.use('/versiculos', versiculosRoutes);

module.exports = app;
