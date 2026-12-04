import * as agendamentoModel from '../models/agendamentoModel.js';
import * as servicoModel from '../models/servicoModel.js';
import { ErroDeValidacao } from '../utils/erros.js';

function paraFormatoDaApi(documento) {
    return {
        id: documento._id.toHexString(),
        clienteId: documento.clienteId,
        profissionalId: documento.profissionalId,
        servicoId: documento.servicoId,
        inicio: documento.inicio,
        status: documento.status
    };
}

export async function listar() {
    const agendamentos = await agendamentoModel.buscarTodas();
    return agendamentos.map(paraFormatoDaApi);
}

export async function buscarPorId(id) {
    const agendamento = await agendamentoModel.buscarPorId(id);
    if (!agendamento) {
        throw new ErroDeValidacao('Agendamento não encontrado');
    }
    return paraFormatoDaApi(agendamento);
}

export async function criar(dados) {
    const servico = await servicoModel.buscarPorId(dados.servicoId);

    if (!servico) {
        throw new ErroDeValidacao('Serviço não encontrado', 400);
    }

    const novoInicio = new Date(dados.inicio);
    const novoFim = new Date(
        novoInicio.getTime() + servico.duracaoMinutos * 60000
    );

    if (await existeConflito(dados.profissionalId, novoInicio, novoFim)) {
        throw new ErroDeValidacao('Profissional já possui um agendamento nesse horário', 409);
    }

    const novoAgendamento = {
        clienteId: dados.clienteId,
        profissionalId: dados.profissionalId,
        servicoId: dados.servicoId,
        inicio: dados.inicio,
        status: 'agendado'
    };
    const id = await agendamentoModel.inserir(novoAgendamento);
    return paraFormatoDaApi({ _id: id, ...novoAgendamento });
}

async function existeConflito(profissionalId, novoInicio, novoFim) {
    const agendamentos = await agendamentoModel.buscarTodas();

    for (const agendamento of agendamentos) {
        if (
            agendamento.profissionalId !== profissionalId ||
            agendamento.status !== 'agendado'
        ) {
            continue;
        }

        const servicoExistente = await servicoModel.buscarPorId(agendamento.servicoId);
        if (!servicoExistente) {
            continue;
        }

        const inicioExistente = new Date(agendamento.inicio);
        const fimExistente = new Date(
            inicioExistente.getTime() + servicoExistente.duracaoMinutos * 60000
        );

        if (novoInicio < fimExistente && novoFim > inicioExistente) {
            return true;
        }
    }
    return false;
}

export async function atualizar(id, dados) {
    const atualizado = await agendamentoModel.atualizar(id, {
        clienteId: dados.clienteId,
        profissionalId: dados.profissionalId,
        servicoId: dados.servicoId,
        inicio: dados.inicio,
        status: dados.status
    });
    if (!atualizado) {
        throw new ErroDeValidacao('Agendamento não encontrado');
    }
    return buscarPorId(id);
}

export async function excluir(id) {
    const removido = await agendamentoModel.remover(id);
    if (!removido) {
        throw new ErroDeValidacao('Agendamento não encontrado');
    }
}

export async function cancelar(id) {
    const agendamento = await buscarPorId(id);
    const diferencaHoras =
        (new Date(agendamento.inicio) - new Date()) / (1000 * 60 * 60);

    if (diferencaHoras < 2) {
        throw new ErroDeValidacao('O agendamento só pode ser cancelado com pelo menos 2 horas de antecedência', 400);
    }

    await agendamentoModel.atualizar(id, { status: 'cancelado' });
    return { ...agendamento, status: 'cancelado' };
}
