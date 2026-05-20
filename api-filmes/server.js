const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const filmes = [
  {
    id: 1,
    titulo: 'Interestelar',
    genero: 'Ficção Científica',
    ano: 2014,
    nota: 9.0,
    imagem: 'https://image.tmdb.org/t/p/w500/nCbkOyOMTEwlEV0LtCOvCnwEONA.jpg'
  },
  {
    id: 2,
    titulo: 'Batman: O Cavaleiro das Trevas',
    genero: 'Ação',
    ano: 2008,
    nota: 9.1,
    imagem: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg'
  },
  {
    id: 3,
    titulo: 'Vingadores: Ultimato',
    genero: 'Heróis',
    ano: 2019,
    nota: 8.9,
    imagem: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg'
  },
  {
    id: 4,
    titulo: 'Coringa',
    genero: 'Drama',
    ano: 2019,
    nota: 8.7,
    imagem: 'https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg'
  },
  {
    id: 5,
    titulo: 'Homem-Aranha: Sem Volta Para Casa',
    genero: 'Aventura',
    ano: 2021,
    nota: 8.8,
    imagem: 'https://image.tmdb.org/t/p/w500/5weKu49pzJCt06OPpjvT80efnQj.jpg'
  }
];

app.get('/api/filmes', (req, res) => {
  res.json(filmes);
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});