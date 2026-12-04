import * as agendamentoService from '../services/agendamentoService.js';
import { ErroDeValidacao } from '../utils/erros.js';

function responderErro(res, erro) {
    if (erro instanceof ErroDeValidacao) {
        return res.status(erro.status).json({ mensagem: erro.message });
    }
    console.error(erro);
    res.status(500).json({ mensagem: 'Erro interno do servidor' });
}

export async function listarAgendamentos(req, res) {
    try {
        res.json(await agendamentoService.listar());
    } catch (erro) {
        responderErro(res, erro);
    }
}

export async function criarAgendamento(req, res) {
    try {
        res.status(201).json(await agendamentoService.criar(req.body));
    } catch (erro) {
        responderErro(res, erro);
    }
}

export async function buscarAgendamentoPorId(req, res) {
    try {
        res.json(await agendamentoService.buscarPorId(req.params.id));
    } catch (erro) {
        responderErro(res, erro);
    }
}

export async function atualizarAgendamento(req, res) {
    try {
        res.json(await agendamentoService.atualizar(req.params.id, req.body));
    } catch (erro) {
        responderErro(res, erro);
    }
}

export async function excluirAgendamento(req, res) {
    try {
        await agendamentoService.excluir(req.params.id);
        res.status(204).send();
    } catch (erro) {
        responderErro(res, erro);
    }
}

export async function cancelarAgendamento(req, res) {
    try {
        res.json(await agendamentoService.cancelar(req.params.id));
    } catch (erro) {
        responderErro(res, erro);
    }
}
