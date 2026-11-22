import { and, asc, eq, getTableColumns, sql } from 'drizzle-orm';
import { db } from '../db.js';
import { cardsAjuda } from '../schema.js';
import { CardAjuda } from '../entities/CardAjuda.js';
import { validarCardAjuda } from '../entities/cardAjudaValidation.js';

export const cardAjudaUseCases = {
  async listar(apenasVisiveis = false) {
    const colunas = {
      ...getTableColumns(cardsAjuda),
      stepsCount: sql`(SELECT COUNT(*)::int FROM "help_card_images" WHERE "help_card_images"."card_id" = "help_cards"."id")`.mapWith(Number),
    };
    const consulta = db.select(colunas).from(cardsAjuda);
    const filtrada = apenasVisiveis ? consulta.where(eq(cardsAjuda.isVisible, true)) : consulta;
    return await filtrada.orderBy(asc(cardsAjuda.sortOrder), asc(cardsAjuda.id));
  },

  async buscarPorId(id, apenasVisiveis = false) {
    const condicoes = [eq(cardsAjuda.id, id)];
    if (apenasVisiveis) condicoes.push(eq(cardsAjuda.isVisible, true));
    const resultado = await db.select().from(cardsAjuda).where(and(...condicoes)).limit(1);
    if (resultado.length === 0) {
      throw new Error(`Card com ID #${id} não encontrado.`);
    }
    return resultado[0];
  },

  async cadastrar(dados) {
    const entidade = new CardAjuda(validarCardAjuda(dados));
    const res = await db
      .insert(cardsAjuda)
      .values({
        title: entidade.title,
        description: entidade.description,
        icon: entidade.icon,
        linkLabel: entidade.linkLabel,
        linkUrl: entidade.linkUrl,
        sortOrder: entidade.sortOrder,
        isVisible: entidade.isVisible,
      })
      .returning();
    return res[0];
  },

  async atualizar(id, dados) {
    const atual = await this.buscarPorId(id);
    const limpo = validarCardAjuda(dados, { parcial: true });
    const resultado = { ...atual, ...limpo };
    if (resultado.linkUrl && !resultado.linkLabel) {
      throw new Error('Informe o texto do link quando houver uma URL.');
    }
    if (Object.keys(limpo).length === 0) return atual;

    const res = await db.update(cardsAjuda).set(limpo).where(eq(cardsAjuda.id, id)).returning();
    return res[0];
  },

  async alternarVisibilidade(id) {
    const atual = await this.buscarPorId(id);
    const res = await db
      .update(cardsAjuda)
      .set({ isVisible: !atual.isVisible })
      .where(eq(cardsAjuda.id, id))
      .returning();
    return res[0];
  },

  async remover(id) {
    await this.buscarPorId(id);
    await db.delete(cardsAjuda).where(eq(cardsAjuda.id, id));
  },
};

export const helpCardUseCases = cardAjudaUseCases;
export const casosDeUsoCardAjuda = cardAjudaUseCases;
