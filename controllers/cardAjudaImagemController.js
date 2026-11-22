import { cardAjudaImagemUseCases } from '../usecases/cardAjudaImagemUseCases.js';

const erro = (res, status, err) =>
  res.status(status).json({ success: false, mensagem: err.message, message: err.message });

const lerIds = (req, res, comImagem = false) => {
  const cardId = parseInt(req.params.id, 10);
  const imagemId = comImagem ? parseInt(req.params.imageId, 10) : 0;
  if (Number.isNaN(cardId) || Number.isNaN(imagemId)) {
    res.status(400).json({ success: false, mensagem: 'ID inválido.', message: 'ID inválido.' });
    return null;
  }
  return { cardId, imagemId };
};

export const cardAjudaImagemController = {
  listarPublico: async (req, res) => {
    try {
      const ids = lerIds(req, res);
      if (!ids) return;
      const dados = await cardAjudaImagemUseCases.listar(ids.cardId, true);
      return res.status(200).json({ success: true, count: dados.length, data: dados });
    } catch (err) {
      return erro(res, 404, err);
    }
  },

  listarAdmin: async (req, res) => {
    try {
      const ids = lerIds(req, res);
      if (!ids) return;
      const dados = await cardAjudaImagemUseCases.listar(ids.cardId, false);
      return res.status(200).json({ success: true, count: dados.length, data: dados });
    } catch (err) {
      return erro(res, 404, err);
    }
  },

  cadastrar: async (req, res) => {
    try {
      const ids = lerIds(req, res);
      if (!ids) return;
      if (!req.file) throw new Error('Envie a imagem no campo "photo".');
      const imagem = await cardAjudaImagemUseCases.cadastrar(ids.cardId, {
        imageUrl: req.file.dataUrl,
        caption: req.body.caption,
        sortOrder: req.body.sortOrder,
      });
      return res.status(201).json({
        success: true,
        mensagem: 'Imagem adicionada com sucesso!',
        message: 'Imagem adicionada com sucesso!',
        data: imagem,
      });
    } catch (err) {
      return erro(res, 400, err);
    }
  },

  atualizar: async (req, res) => {
    try {
      const ids = lerIds(req, res, true);
      if (!ids) return;
      const imagem = await cardAjudaImagemUseCases.atualizar(ids.cardId, ids.imagemId, req.body || {});
      return res.status(200).json({
        success: true,
        mensagem: 'Imagem atualizada com sucesso!',
        message: 'Imagem atualizada com sucesso!',
        data: imagem,
      });
    } catch (err) {
      return erro(res, 400, err);
    }
  },

  remover: async (req, res) => {
    try {
      const ids = lerIds(req, res, true);
      if (!ids) return;
      await cardAjudaImagemUseCases.remover(ids.cardId, ids.imagemId);
      return res.status(200).json({
        success: true,
        mensagem: 'Imagem removida com sucesso.',
        message: 'Imagem removida com sucesso.',
      });
    } catch (err) {
      return erro(res, 400, err);
    }
  },
};

export const helpCardImageController = cardAjudaImagemController;
export const controladorImagemCardAjuda = cardAjudaImagemController;
