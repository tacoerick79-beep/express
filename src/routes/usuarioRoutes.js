import { Router } from 'express';
import { UsuarioController } from '../controllers/usuarioController.js';

const router = Router();

router.get('/', UsuarioController.getUsuarios);
router.post('/', UsuarioController.postUsuario);

export default router;
