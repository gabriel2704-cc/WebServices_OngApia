import { cardAjudaUseCases } from '../usecases/cardAjudaUseCases.js';

const erro = (res, status, err) =>
  res.status(status).json({ success: false, mensagem: err.message, message: err.message });

const lerId = (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    res.status(400).json({ success: false, mensagem: 'ID inválido.', message: 'ID inválido.' });
    return null;
  }
  return id;
};

export const cardAjudaController = {
  async listar(_req, res) {
    try {
      const dados = await cardAjudaUseCases.listar(true);
      return res.status(200).json({ success: true, count: dados.length, data: dados });
    } catch (err) {
      return erro(res, 500, err);
    }
  },

  async listarTodos(_req, res) {
    try {
      const dados = await cardAjudaUseCases.listar(false);
      return res.status(200).json({ success: true, count: dados.length, data: dados });
    } catch (err) {
      return erro(res, 500, err);
    }
  },

  async buscarPorId(req, res) {
    try {
      const id = lerId(req, res);
      if (id === null) return;
      const card = await cardAjudaUseCases.buscarPorId(id, true);
      return res.status(200).json({ success: true, data: card });
    } catch (err) {
      return erro(res, 404, err);
    }
  },

  async cadastrar(req, res) {
    try {
      const card = await cardAjudaUseCases.cadastrar(req.body || {});
      return res.status(201).json({
        success: true,
        mensagem: 'Card cadastrado com sucesso!',
        message: 'Card cadastrado com sucesso!',
        data: card,
      });
    } catch (err) {
      return erro(res, 400, err);
    }
  },

  async atualizar(req, res) {
    try {
      const id = lerId(req, res);
      if (id === null) return;
      const card = await cardAjudaUseCases.atualizar(id, req.body || {});
      return res.status(200).json({
        success: true,
        mensagem: 'Card atualizado com sucesso!',
        message: 'Card atualizado com sucesso!',
        data: card,
      });
    } catch (err) {
      return erro(res, 400, err);
    }
  },

  async alternarVisibilidade(req, res) {
    try {
      const id = lerId(req, res);
      if (id === null) return;
      const card = await cardAjudaUseCases.alternarVisibilidade(id);
      const texto = `Visibilidade alterada para: ${card.isVisible ? 'Visível' : 'Oculto'}.`;
      return res.status(200).json({ success: true, mensagem: texto, message: texto, data: card });
    } catch (err) {
      return erro(res, 400, err);
    }
  },

  async remover(req, res) {
    try {
      const id = lerId(req, res);
      if (id === null) return;
      await cardAjudaUseCases.remover(id);
      return res.status(200).json({
        success: true,
        mensagem: 'Card removido com sucesso.',
        message: 'Card removido com sucesso.',
      });
    } catch (err) {
      return erro(res, 400, err);
    }
  },
};

export const helpCardController = cardAjudaController;
export const controladorCardAjuda = cardAjudaController;
