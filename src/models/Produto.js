const mongoose = require('mongoose');

const produtoSchema = new mongoose.Schema({
    nome: String,
    preco: Number,
    descricao: String,
    estoque: Number
});

module.exports = mongoose.model("Produto", produtoSchema);