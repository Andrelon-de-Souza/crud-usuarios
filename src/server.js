const express = require('express');
const mongoose = require('mongoose');
const usuarioRoutes = require('./routes/usuario');
const produtosRoutes = require('./routes/produto');

const app = express();

app.use(express.json());

mongoose.connect("mongodb://localhost:27017/crud_usuarios")
    .then(() => console.log("Conectado ao Banco MongoDB! ✅"))
    .catch(err => console.error("Não foi conectado ao MongoDB! ❌", err));

app.get('/', (req, res) => {
    res.json({
        mensagem: "API rodando! 🚀"
    });
});

app.use('/usuarios', usuarioRoutes);
app.use('/produtos', produtosRoutes);

app.listen(3000, () => console.log("Servidor rodando na porta 3000!"));

