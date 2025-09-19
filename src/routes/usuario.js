const express = require('express');
const router = express.Router();
const Usuario = require('../models/Usuario');

router.post('/', async (req, res) => {
    const dadosUsuario = req.body;

    try {
        const usuarioCriado = await Usuario.create(dadosUsuario);
        res.status(201).json({
            mensagem: "Usuário criado com sucesso! ✅",
            usuario: usuarioCriado
        });
    } catch (error) {
        res.status(400).json({
            mensagem: "Não foi possível criar o usuário! ❌",
            erro: error.message
        });
    }
});

router.get("/", async (req, res) => {
    try {
        const listaUsuarios = await Usuario.find();
        res.status(200).json({
            mensagem: "Lista gerada com sucesso!",
            usuarios: listaUsuarios
        });
    } catch (error) {
        res.status(500).json({
            mensagem: "Houve um problema no servidor ao buscar a lista!",
            erro: error.message
        });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const usuario = await Usuario.findById(req.params.id);
        if (!usuario) {
            return res.status(404).json({
                mensagem: "Usuário não existente!"
            })
        } else {
            res.status(200).json({
                mensagem: "Busca de Usuário realizada com sucesso!",
                usuario: usuario
            })
        }
    } catch (error) {
        res.status(400).json({
            mensagem: "Houve problemas ao tentar buscar o usuário!",
            erro: error.message
        });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const atualizarDados = await Usuario.findByIdAndUpdate(req.params.id, req.body, {new: true});

        if (!atualizarDados) {
            res.status(404).json({
                mensagem: "Usuário não encontrado para atualizar dados!"
            });
        } else {
            res.status(200).json({
                mensagem: "Dados atualizados com sucesso!",
                atualizado: atualizarDados
            });
        }
    } catch (error) {
        res.status(500).json({ mensagem: "Houve algum erro ao atualizar dados!", erro: error.message});
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const deletarUsuario = await Usuario.findByIdAndDelete(req.params.id);

        if (!deletarUsuario) {
            res.status(404).json({
                mensagem: "Usuário não encontrado para deletar!"
            })
        } else {
            res.status(200).json({
                mensagem: "Usuário deletado com sucesso!",
                deletado: deletarUsuario
            });
        }
    } catch (error) {
        res.status(500).json({
            mensagem: "Erro ao tentar excluir usuário!",
            erro: error.message
        });
    }
});

module.exports = router;