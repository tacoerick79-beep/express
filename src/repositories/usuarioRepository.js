import Usuario from '../models/Usuario.js';

export const UsuarioRepository = {
  async findAll() {
    return await Usuario.findAll();
  },

  async findByEmail(correo) {
    return await Usuario.findOne({ where: { correo } });
  },

  async create(data) {
    return await Usuario.create(data);
  }
};
