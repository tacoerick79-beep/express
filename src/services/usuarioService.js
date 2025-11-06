import { UsuarioRepository } from '../repositories/usuarioRepository.js';

export const UsuarioService = {
  async listarUsuarios() {
    return await UsuarioRepository.findAll();
  },

  async registrarUsuario(datos) {
    const existe = await UsuarioRepository.findByEmail(datos.correo);
    if (existe) throw new Error('El correo ya está registrado');
    return await UsuarioRepository.create(datos);
  }
};
