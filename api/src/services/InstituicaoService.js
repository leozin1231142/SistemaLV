// InstituicaoService.js
import * as InstituicaoModel from '../models/InstituicoesModel.js';

export async function cadastrarInstituicao(instituicao) {
    return await InstituicaoModel.cadastrar(instituicao);
}
// ... outras funções de negócio ...
