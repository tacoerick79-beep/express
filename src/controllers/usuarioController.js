import { UsuarioService } from '../services/usuarioService.js';

export const UsuarioController = {
  async getUsuarios(req, res) {
    try {
      const usuarios = await UsuarioService.listarUsuarios();
      res.json(usuarios);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  async postUsuario(req, res) {
    try {
      const nuevo = await UsuarioService.registrarUsuario(req.body);
      res.status(201).json(nuevo);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
};
