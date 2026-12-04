import * as clienteModel from '../models/clienteModel.js';
import { ErroDeValidacao } from '../utils/erros.js';

function paraFormatoDaApi(documento) {
    return {
        id: documento._id.toHexString(),
        nome: documento.nome,
        telefone: documento.telefone,
        email: documento.email
    };
}

export async function listar() {
    const clientes = await clienteModel.buscarTodas();
    return clientes.map(paraFormatoDaApi);
}

export async function buscarPorId(id) {
    const cliente = await clienteModel.buscarPorId(id);
    if (!cliente) {
        throw new ErroDeValidacao('Cliente não encontrado');
    }
    return paraFormatoDaApi(cliente);
}

export async function criar(dados) {
    const novoCliente = {
        nome: dados.nome,
        telefone: dados.telefone,
        email: dados.email
    };
    const id = await clienteModel.inserir(novoCliente);
    return paraFormatoDaApi({ _id: id, ...novoCliente });
}

export async function atualizar(id, dados) {
    const atualizado = await clienteModel.atualizar(id, {
        nome: dados.nome,
        telefone: dados.telefone,
        email: dados.email
    });
    if (!atualizado) {
        throw new ErroDeValidacao('Cliente não encontrado');
    }
    return buscarPorId(id);
}

export async function excluir(id) {
    const removido = await clienteModel.remover(id);
    if (!removido) {
        throw new ErroDeValidacao('Cliente não encontrado');
    }
}
