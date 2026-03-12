import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import db from './db.js';

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Obter todos os produtos
app.get('/api/produtos', (req, res) => {
  db.all('SELECT * FROM produtos ORDER BY criado_em DESC', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Obter um produto por ID
app.get('/api/produtos/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM produtos WHERE id = ?', [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(row);
  });
});

// Criar novo produto
app.post('/api/produtos', (req, res) => {
  const { nome, preco } = req.body;

  if (!nome || !preco) {
    res.status(400).json({ error: 'Nome e preço são obrigatórios' });
    return;
  }

  const precoNumber = parseFloat(preco);
  if (isNaN(precoNumber) || precoNumber < 0) {
    res.status(400).json({ error: 'Preço deve ser um número válido' });
    return;
  }

  db.run(
    'INSERT INTO produtos (nome, preco) VALUES (?, ?)',
    [nome, precoNumber],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.status(201).json({
        id: this.lastID,
        nome,
        preco: precoNumber,
        criado_em: new Date(),
      });
    }
  );
});

// Atualizar produto
app.put('/api/produtos/:id', (req, res) => {
  const { id } = req.params;
  const { nome, preco } = req.body;

  if (!nome || !preco) {
    res.status(400).json({ error: 'Nome e preço são obrigatórios' });
    return;
  }

  db.run(
    'UPDATE produtos SET nome = ?, preco = ? WHERE id = ?',
    [nome, preco, id],
    (err) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ id: parseInt(id), nome, preco });
    }
  );
});

// Deletar produto
app.delete('/api/produtos/:id', (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM produtos WHERE id = ?', [id], (err) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ message: 'Produto deletado com sucesso' });
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
