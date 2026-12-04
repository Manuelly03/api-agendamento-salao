import * as profissionalService from '../services/profissionalService.js';
import { ErroDeValidacao } from '../utils/erros.js';

function responderErro(res, erro) {
    if (erro instanceof ErroDeValidacao) {
        return res.status(erro.status).json({ mensagem: erro.message });
    }
    console.error(erro);
    res.status(500).json({ mensagem: 'Erro interno do servidor' });
}

export async function listarProfissionais(req, res) {
    try {
        res.json(await profissionalService.listar());
    } catch (erro) {
        responderErro(res, erro);
    }
}

export async function criarProfissional(req, res) {
    try {
        res.status(201).json(await profissionalService.criar(req.body));
    } catch (erro) {
        responderErro(res, erro);
    }
}

export async function buscarProfissionalPorId(req, res) {
    try {
        res.json(await profissionalService.buscarPorId(req.params.id));
    } catch (erro) {
        responderErro(res, erro);
    }
}

export async function atualizarProfissional(req, res) {
    try {
        res.json(await profissionalService.atualizar(req.params.id, req.body));
    } catch (erro) {
        responderErro(res, erro);
    }
}

export async function excluirProfissional(req, res) {
    try {
        await profissionalService.excluir(req.params.id);
        res.status(204).send();
    } catch (erro) {
        responderErro(res, erro);
    }
}
