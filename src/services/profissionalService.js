import * as profissionalModel from '../models/profissionalModel.js';
import { ErroDeValidacao } from '../utils/erros.js';

function paraFormatoDaApi(documento) {
    return {
        id: documento._id.toHexString(),
        nome: documento.nome,
        especialidade: documento.especialidade
    };
}

export async function listar() {
    const profissionais = await profissionalModel.buscarTodas();
    return profissionais.map(paraFormatoDaApi);
}

export async function buscarPorId(id) {
    const profissional = await profissionalModel.buscarPorId(id);
    if (!profissional) {
        throw new ErroDeValidacao('Profissional não encontrado');
    }
    return paraFormatoDaApi(profissional);
}

export async function criar(dados) {
    const novoProfissional = {
        nome: dados.nome,
        especialidade: dados.especialidade
    };
    const id = await profissionalModel.inserir(novoProfissional);
    return paraFormatoDaApi({ _id: id, ...novoProfissional });
}

export async function atualizar(id, dados) {
    const atualizado = await profissionalModel.atualizar(id, {
        nome: dados.nome,
        especialidade: dados.especialidade
    });
    if (!atualizado) {
        throw new ErroDeValidacao('Profissional não encontrado');
    }
    return buscarPorId(id);
}

export async function excluir(id) {
    const removido = await profissionalModel.remover(id);
    if (!removido) {
        throw new ErroDeValidacao('Profissional não encontrado');
    }
}
