import * as pedidoService from '../services/pedidoService.js';
import Joi from 'joi';

export const pedidoCreateSchema = Joi.object({
    formaPagamento: Joi.string().max(10).required(),
    opcao: Joi.string().max(10).required(),
    dataPedido: Joi.string().required(),
    qtdeItens: Joi.string().required(),
    valorTotal: Joi.string().required(),
    observacao: Joi.string().max(100).allow(''),
    cpf: Joi.string().length(11).required(),
    idEntregador: Joi.string().required(),
});

export const pedidoUpdateSchema = Joi.object({
    formaPagamento: Joi.string().max(10),
    opcao: Joi.string().max(10),
    dataPedido: Joi.string(),
    qtdeItens: Joi.string(),
    valorTotal: Joi.string(),
    observacao: Joi.string().max(100).allow(''),
    cpf: Joi.string().length(11),
    idEntregador: Joi.string()

}).min(1);

export const listarPedido = async (req, res) => {
    try {
        const { minValor, maxValor, cpf, idPedido } = req.query;
        const pedido = await pedidoService.findAll(minValor, maxValor, cpf, idPedido);
        if (pedido.length === 0) {
            return res.status(404).json({ message: "Nenhum pedido encontrado com esses filtros." })
        }
        res.json(pedido);
    } catch (err) {
        console.error('Erro ao buscar pedido', err);
        res.status(500).json({ error: 'Erro interno ao servidor' });
    }
};

export const adicionarPedido = async (req, res) => {
    try {
        const novoPedido = await pedidoService.create(req.body);
        res.status(201).json({ message: 'Pedido adicionado com sucesso', data: novoPedido });
    } catch (err) {
        console.error('Erro ao adicionar pedido:', err);
        if (err.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ error: 'pedido já cadastrado.' });
        }
        res.status(500).json({ error: 'Erro ao adicionar pedido' });
    }
};
export const atualizarPedido = async (req, res) => {
    try {
        const { idPedido } = req.params;
        const updated = await pedidoService.update(idPedido, req.body);
        if (!updated) {
            return res.staus(404).json({ error: 'Pedido não encontrado' });
        }
        res.status(200).json({ message: 'Pedido atualizado com sucesso' });
    } catch (err) {
        console.error('Erro ao atualizar Pedido:', err);
        res.status(500).json({ error: 'Erro ao atualizar pedido' });
    }
};
export const deletarPedido = async (req, res) => {
    try {
        const { idPedido } = req.params;
        const deleted = await pedidoService.remove(idPedido);
        if (!deleted) {
            return res.status(404).json({ error: 'Pedido não encontrado' });
        }
        res.status(200).json({ message: 'Pedido deletado com sucesso' });
    } catch (err) {
        console.error('Erro ao deletar pedido: ', err);
        res.status(500).json({ error: 'Erro ao deletar pedido' });
    }
};
