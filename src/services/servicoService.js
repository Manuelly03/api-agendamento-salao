import * as servicoModel from '../models/servicoModel.js';
import { ErroDeValidacao } from '../utils/erros.js';

function paraFormatoDaApi(documento) {
    return {
        id: documento._id.toHexString(),
        nome: documento.nome,
        duracaoMinutos: documento.duracaoMinutos,
        preco: documento.preco
    };
}

export async function listar() {
    const servicos = await servicoModel.buscarTodas();
    return servicos.map(paraFormatoDaApi);
}

export async function buscarPorId(id) {
    const servico = await servicoModel.buscarPorId(id);
    if (!servico) {
        throw new ErroDeValidacao('Serviço não encontrado!');
    }
    return paraFormatoDaApi(servico);
}

export async function criar(dados) {
    const novoServico = {
        nome: dados.nome,
        duracaoMinutos: dados.duracaoMinutos,
        preco: dados.preco
    };
    const id = await servicoModel.inserir(novoServico);
    return paraFormatoDaApi({ _id: id, ...novoServico });
}

export async function atualizar(id, dados) {
    const atualizado = await servicoModel.atualizar(id, {
        nome: dados.nome,
        duracaoMinutos: dados.duracaoMinutos,
        preco: dados.preco
    });
    if (!atualizado) {
        throw new ErroDeValidacao('Serviço não encontrado!');
    }
    return buscarPorId(id);
}

export async function excluir(id) {
    const removido = await servicoModel.remover(id);
    if (!removido) {
        throw new ErroDeValidacao('Serviço não encontrado!');
    }
}
