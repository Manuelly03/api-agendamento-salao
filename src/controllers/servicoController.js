import * as servicoService from '../services/servicoService.js';
import { ErroDeValidacao } from '../utils/erros.js';

function responderErro(res, erro) {
    if (erro instanceof ErroDeValidacao) {
        return res.status(erro.status).json({ message: erro.message });
    }
    console.error(erro);
    res.status(500).json({ message: 'Erro interno do servidor' });
}

export async function listarServicos(req, res) {
    try {
        res.json(await servicoService.listar());
    } catch (erro) {
        responderErro(res, erro);
    }
}

export async function criarServico(req, res) {
    try {
        res.status(201).json(await servicoService.criar(req.body));
    } catch (erro) {
        responderErro(res, erro);
    }
}

export async function buscarServicoPorId(req, res) {
    try {
        res.json(await servicoService.buscarPorId(req.params.id));
    } catch (erro) {
        responderErro(res, erro);
    }
}

export async function atualizarServico(req, res) {
    try {
        res.json(await servicoService.atualizar(req.params.id, req.body));
    } catch (erro) {
        responderErro(res, erro);
    }
}

export async function excluirServico(req, res) {
    try {
        await servicoService.excluir(req.params.id);
        res.status(204).send();
    } catch (erro) {
        responderErro(res, erro);
    }
}
