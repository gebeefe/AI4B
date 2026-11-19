const express = require('express');
const app = express();
const path = require('path');

// Configuração do EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Pasta pública para CSS, JS, Imagens e Vídeos
app.use(express.static(path.join(__dirname, 'public')));

// Rota Principal
app.get('/', (req, res) => {
    // Aqui você poderia passar dados dinâmicos para o EJS se precisasse
    res.render('index', { title: 'AI4B - Soluções em IA' });
});

// Iniciar Servidor
const PORT = 3010;
app.listen(PORT, () => {
    console.log(`Servidor rodando em: http://localhost:${PORT}`);
});