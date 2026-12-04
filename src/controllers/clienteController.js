import * as clienteService from '../services/clienteService.js';
import { ErroDeValidacao } from '../utils/erros.js';

function responderErro(res, erro) {
    if (erro instanceof ErroDeValidacao) {
        return res.status(erro.status).json({ mensagem: erro.message });
    }
    console.error(erro);
    res.status(500).json({ mensagem: 'Erro interno do servidor' });
}

export async function listarClientes(req, res) {
    try {
        res.json(await clienteService.listar());
    } catch (erro) {
        responderErro(res, erro);
    }
}

export async function criarCliente(req, res) {
    try {
        res.status(201).json(await clienteService.criar(req.body));
    } catch (erro) {
        responderErro(res, erro);
    }
}

export async function buscarClientePorId(req, res) {
    try {
        res.json(await clienteService.buscarPorId(req.params.id));
    } catch (erro) {
        responderErro(res, erro);
    }
}

export async function atualizarCliente(req, res) {
    try {
        res.json(await clienteService.atualizar(req.params.id, req.body));
    } catch (erro) {
        responderErro(res, erro);
    }
}

export async function excluirCliente(req, res) {
    try {
        await clienteService.excluir(req.params.id);
        res.status(204).send();
    } catch (erro) {
        responderErro(res, erro);
    }
}
