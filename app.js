const express = require('express');
const exphbs = require('express-handlebars');

const app = express();
const PORT = process.env.PORT || 3000;

// Handlebars
app.engine('handlebars', exphbs.engine());
app.set('view engine', 'handlebars');

// Middlewares
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Carros disponíveis (em produção, viria de um banco de dados)
const carros = [
  { id: 1, modelo: "Fiat Mobi", preco: 120, imagem: "/img/mobi.png" },
  { id: 2, modelo: "Chevrolet Onix", preco: 150, imagem: "/img/onix.png" },
  { id: 3, modelo: "Jeep Compass", preco: 280, imagem: "/img/compass.png" },
  { id: 4, modelo: "Toyota Corolla", preco: 220, imagem: "/img/corolla.jpg" },
];

// ── Rotas ──────────────────────────────────────────────────────────────────

app.get('/', (req, res) => {
  res.render('home');
});

app.get('/carros', (req, res) => {
  res.render('carros', { carros });
});

app.get('/carrinho', (req, res) => {
  res.render('carrinho');
});

// Rota de confirmação — limpa qualquer estado temporário se necessário
app.get('/confirmacao', (req, res) => {
  res.render('confirmacao');
});

// API: retorna os dados de um carro pelo ID (util para o frontend)
app.get('/api/carro/:id', (req, res) => {
  const carro = carros.find(c => c.id === Number(req.params.id));
  if (!carro) return res.status(404).json({ erro: 'Carro não encontrado' });
  res.json(carro);
});

// ── Servidor ───────────────────────────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});