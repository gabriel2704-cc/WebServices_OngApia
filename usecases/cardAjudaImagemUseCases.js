import { and, asc, eq, sql } from 'drizzle-orm';
import { db } from '../db.js';
import { cardsAjudaImagens } from '../schema.js';
import { cardAjudaUseCases } from './cardAjudaUseCases.js';
import { MAX_IMAGENS_POR_CARD, validarImagemPasso } from '../entities/cardAjudaValidation.js';

const colunaCard = cardsAjudaImagens.cardId;

export const cardAjudaImagemUseCases = {
  async listar(cardId, apenasVisiveis = true) {
    await cardAjudaUseCases.buscarPorId(cardId, apenasVisiveis);
    return await db
      .select()
      .from(cardsAjudaImagens)
      .where(eq(colunaCard, cardId))
      .orderBy(asc(cardsAjudaImagens.sortOrder), asc(cardsAjudaImagens.id));
  },

  async buscarImagem(cardId, imagemId) {
    const res = await db
      .select()
      .from(cardsAjudaImagens)
      .where(and(eq(cardsAjudaImagens.id, imagemId), eq(colunaCard, cardId)))
      .limit(1);
    if (res.length === 0) throw new Error(`Imagem #${imagemId} não encontrada neste card.`);
    return res[0];
  },

  async cadastrar(cardId, { imageUrl, caption, sortOrder }) {
    await cardAjudaUseCases.buscarPorId(cardId);
    if (!imageUrl) throw new Error('A imagem é obrigatória.');
    const limpo = validarImagemPasso({ caption, sortOrder });

    const [{ total, maximo }] = await db
      .select({
        total: sql`COUNT(*)::int`.mapWith(Number),
        maximo: sql`COALESCE(MAX(${cardsAjudaImagens.sortOrder}), 0)::int`.mapWith(Number),
      })
      .from(cardsAjudaImagens)
      .where(eq(colunaCard, cardId));
    if (total >= MAX_IMAGENS_POR_CARD) {
      throw new Error(`Limite de ${MAX_IMAGENS_POR_CARD} imagens por card atingido.`);
    }

    const res = await db
      .insert(cardsAjudaImagens)
      .values({
        cardId,
        imageUrl,
        caption: limpo.caption,
        sortOrder: limpo.sortOrder ?? maximo + 1,
      })
      .returning();
    return res[0];
  },

  async atualizar(cardId, imagemId, dados) {
    await this.buscarImagem(cardId, imagemId);
    const limpo = validarImagemPasso(dados, { parcial: true });
    if (Object.keys(limpo).length === 0) return await this.buscarImagem(cardId, imagemId);
    const res = await db
      .update(cardsAjudaImagens)
      .set(limpo)
      .where(eq(cardsAjudaImagens.id, imagemId))
      .returning();
    return res[0];
  },

  async remover(cardId, imagemId) {
    await this.buscarImagem(cardId, imagemId);
    await db.delete(cardsAjudaImagens).where(eq(cardsAjudaImagens.id, imagemId));
  },
};

export const helpCardImageUseCases = cardAjudaImagemUseCases;
export const casosDeUsoImagemCardAjuda = cardAjudaImagemUseCases;
