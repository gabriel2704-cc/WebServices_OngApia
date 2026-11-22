import { Router } from 'express';
import { cardAjudaController } from '../controllers/cardAjudaController.js';
import { cardAjudaImagemController } from '../controllers/cardAjudaImagemController.js';
import { autenticarJWT } from '../middlewares/authMiddleware.js';
import { uploadFoto } from '../middlewares/uploadMiddleware.js';

export const rotasCardsAjuda = Router();

// A listagem administrativa precisa vir antes da rota parametrizada.
rotasCardsAjuda.get('/admin', autenticarJWT, cardAjudaController.listarTodos);
rotasCardsAjuda.get('/admin/:id/images', autenticarJWT, cardAjudaImagemController.listarAdmin);

// Rotas públicas
rotasCardsAjuda.get('/', cardAjudaController.listar);
rotasCardsAjuda.get('/:id', cardAjudaController.buscarPorId);

// Rotas protegidas (Admin) — sem upload: body JSON
rotasCardsAjuda.post('/', autenticarJWT, cardAjudaController.cadastrar);
rotasCardsAjuda.put('/:id', autenticarJWT, cardAjudaController.atualizar);
rotasCardsAjuda.patch('/:id/toggle', autenticarJWT, cardAjudaController.alternarVisibilidade);
rotasCardsAjuda.delete('/:id', autenticarJWT, cardAjudaController.remover);

// Passo a passo em imagens (carrossel)
rotasCardsAjuda.get('/:id/images', cardAjudaImagemController.listarPublico);
rotasCardsAjuda.post('/:id/images', autenticarJWT, uploadFoto, cardAjudaImagemController.cadastrar);
rotasCardsAjuda.put('/:id/images/:imageId', autenticarJWT, cardAjudaImagemController.atualizar);
rotasCardsAjuda.delete('/:id/images/:imageId', autenticarJWT, cardAjudaImagemController.remover);

export const helpCardRoutes = rotasCardsAjuda;
