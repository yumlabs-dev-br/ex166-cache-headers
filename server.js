const express = require('express');
const app = express();

// Arquivos estáticos — deveriam ser cacheados por 1 dia (86400s)
app.get('/assets/:file', (req, res) => {
  // TODO: adicionar Cache-Control: public, max-age=86400
  res.type('text/css').send('/* stylesheet */');
});

// Dados de usuário — nunca devem ser cacheados
app.get('/api/user', (req, res) => {
  // TODO: adicionar Cache-Control: no-store
  res.json({ id: 1, name: 'Alice', email: 'alice@example.com' });
});

// Dados públicos — podem ser cacheados por 60 segundos
app.get('/api/config', (req, res) => {
  // TODO: adicionar Cache-Control: public, max-age=60
  res.json({ theme: 'dark', version: '1.0' });
});

app.listen(3000);
