const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send('Servidor Rodando :)');
});

app.get('/api/mensagem', (req, res) => {
  res.json({
    mensagem: 'API funcionando!',
  });
});

app.listen(3000, () => {
  console.log('Servidor rodando');
});
