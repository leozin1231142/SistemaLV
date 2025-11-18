// UsuarioService.js
import * as UsuarioModel from '../models/UsuarioModel.js';
import bcrypt from 'bcryptjs';

export async function cadastrarUsuario(usuario) {
    // Verifica se o e-mail já existe
    const usuarioExistente = await UsuarioModel.buscarPorEmail(usuario.email);
    if (usuarioExistente) {
        throw new Error('Email já cadastrado');
    }
    // Criptografa a senha
    const hashSenha = await bcrypt.hash(usuario.senha, 10);
    const usuarioParaSalvar = { ...usuario, senha: hashSenha };
    // Salva no banco
    const novoUsuario = await UsuarioModel.cadastrar(usuarioParaSalvar);
    return novoUsuario;
}

export async function validarSenha(email, senha) {
    const usuario = await UsuarioModel.buscarPorEmail(email);
    if (!usuario) throw new Error('Usuário não encontrado');
    const senhaValida = await bcrypt.compare(senha, usuario.senha);
    if (!senhaValida) throw new Error('Senha inválida');
    return usuario;
}
// ... outras funções de negócio ...
