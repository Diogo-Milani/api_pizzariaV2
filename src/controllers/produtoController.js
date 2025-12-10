import * as produtoService from '../services/produtoService.js';
import Joi from 'joi';

export const produtoCreateSchema = Joi.object({
    idProduto: Joi.string().max(8),
    nome: Joi.string().required().max(40),
    descricao: Joi.string().required().max(200),
    tipo: Joi.string().required().max(20),
    valor: Joi.string().required(),
    imagem: Joi.string().allow('').max(255),
});

export const produtoUpdateSchema = Joi.object({
    nome: Joi.string().max(40),
    descricao: Joi.string().max(200),
    tipo: Joi.string().max(20),
    valor: Joi.string(),
    imagem: Joi.string().allow('').max(255),
}).min(1);

export const listarProdutos = async (req, res) => {
    try {
        //Capturamos os parâmetros de consulta da URL
        //ex: ?minValor=10 / ?maxValor=100 / ?nome=pizza / ?id=001
        const { minValor, maxValor, nome, idProduto } = req.query;
        const produtos = await produtoService.findAll(minValor, maxValor, nome, idProduto);
        if (produtos.length === 0) {
            return res.status(404).json({ message: "Nenhum produto encontrado com esses filtros." })
        }
        res.json(produtos);
    } catch (err) {
        console.error('Erro ao buscar produtos', err);
        res.status(500).json({ error: 'Erro interno ao servidor' });
    }
};


export const adicionarProduto = async (req, res) => {
    try {
        const novoProduto = await produtoService.create(req.body);
        res.status(201).json({ message: 'Produto adicionado com sucesso', data: novoProduto });
    } catch (err) {
        console.error('Erro ao adicionar novo produto:', err);
        if (err.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ error: 'Produto já cadastrado.' });
        }
        res.status(500).json({ error: 'Erro ao adicionar produto' });
    }
};

export const atualizarProduto = async (req, res) => {
    try {
        const { idProduto } = req.params;
        const updated = await produtoService.update(idProduto, req.body);
        if (!updated) {
            return res.staus(404).json({ error: 'Produto não encontrado' });
        }
        res.status(200).json({ message: 'Produto atualizado com sucesso' });
    } catch (err) {
        console.error('Erro ao atualizar produto:', err);
        res.status(500).json({ error: 'Erro ao atualizar produto' });
    }
};

export const deletarProduto = async (req, res) => {
    try {
        const { idProduto } = req.params;
        const deleted = await produtoService.remove(idProduto);
        if (!deleted) {
            return res.status(404).json({ error: 'produto não encontrado' });
        }
        res.status(200).json({ message: 'Produto deletado com sucesso' });
    } catch (err) {
        console.error('Erro ao deletar produto: ', err);
        res.status(500).json({ error: 'Erro ao deletar produto' });
    }
};

