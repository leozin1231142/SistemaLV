// InstituicaoUsuarioService.js
import * as InstituicaoUsuarioModel from '../models/InstituicaoUsuarioModel.js';

export async function verificarVinculoService({ instituicao, usuario }) {
    return await InstituicaoUsuarioModel.verificarVinculo({ instituicao, usuario });
}

export async function solicitarCadastroService({ instituicao, usuario }) {
    return await InstituicaoUsuarioModel.solicitarCadastro({ instituicao, usuario });
}
// ... outras funções de negócio ...
