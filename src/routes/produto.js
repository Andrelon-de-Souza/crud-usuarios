const router = require('express').Router();
const Produto = require('../models/Produto');


router.post('/', async (req, res) => {
    const dadosProduto = req.body;

    try {
        const produtoCriado = await Produto.create(dadosProduto);
        res.status(201).json({
            mensagem: "Produto Criado!",
            produto: produtoCriado
        });
    } catch (error) {
        res.status(400).json({
            mensagem: "Não foi possível criar o produto",
            erro: error.message
        });
    }
});

router.get("/", async (req, res) => {
    try {
        const listaProdutos = await Produto.find().select('-__v');
        res.status(200).json({
            mensagem: "Lista gerada com sucesso!",
            produtos: listaProdutos
        });
    } catch (error) {
        res.status(500).json({
            mensagem: "Não foi possível gerar a lista dos procutos!",
            erro: error.message
        });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const produto = await Produto.findById(req.params.id);

        if(!produto) {
            res.status(404).json({
                mensagem: "Não foi possível buscar produto!"
            });
        } else {
            res.status(200).json({
                mensagem: "Buscar por id realizada!",
                produto: produto
            });
        }
    } catch (error) {
        res.status(400).json({
            mensagem: "Erro ao buscar informações de produto!"
        });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const atualizandoProduto = await Produto.findByIdAndUpdate(req.params.id, req.body, {new: true}).select('-__v');

        if(!atualizandoProduto) {
            res.status(400).json({ mensagem: "Não foi possível atualizar o produto!"})
        } else {
            res.status(200).json({ mensagem: "Dados atualizados", produto: atualizandoProduto});
        }
    } catch (error) {
        res.status(500).json({ mensagem: "Erro ao atualizar dados!", erro: error.message});
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const produtoDeletado = await Produto.findByIdAndDelete(req.params.id);

        if(!produtoDeletado) {
            res.status(404).json({ mensagem: "Não foi possível deletar o produto!"});
        } else {
            res.status(200).json({ mensagem: "Produto Deletado!", produto: produtoDeletado});
        }
    } catch (error) {
        res.status(500).json({ mensagem: "Erro ao deletado o produto!", erro: error.message});
    }
})

module.exports = router;