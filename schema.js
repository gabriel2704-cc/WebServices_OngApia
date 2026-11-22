import { pgTable, serial, text, varchar, boolean, integer, timestamp } from 'drizzle-orm/pg-core';

// Tabela de Administradores (users)
export const usuarios = pgTable('users', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').unique().notNull(),
  passwordHash: text('password_hash').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const users = usuarios;

// Tabela de Animais para Adoção e Finais Felizes (animals)
export const animais = pgTable('animals', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  species: varchar('species', { length: 20 }).notNull(),
  breed: varchar('breed', { length: 50 }).default('SRD (Sem Raça Definida)'),
  size: varchar('size', { length: 20 }).notNull(),
  age: varchar('age', { length: 50 }).notNull(),
  gender: varchar('gender', { length: 10 }).notNull(),
  temperament: text('temperament'),
  description: text('description'),
  isCastrated: boolean('is_castrated').default(false).notNull(),
  isVaccinated: boolean('is_vaccinated').default(false).notNull(),
  photoUrl: text('photo_url').notNull(),
  status: varchar('status', { length: 20 }).default('disponivel').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const animals = animais;

// Tabela de Eventos e Notícias da ONG (events)
export const eventos = pgTable('events', {
  id: serial('id').primaryKey(),
  title: varchar('title', { length: 150 }).notNull(),
  description: text('description').notNull(),
  date: timestamp('date', { withTimezone: true }),
  photoUrl: text('photo_url'),
  isVisible: boolean('is_visible').default(true).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const events = eventos;

// Tabela de Cards da página "Como Ajudar" (help_cards)
export const cardsAjuda = pgTable('help_cards', {
  id: serial('id').primaryKey(),
  title: varchar('title', { length: 100 }).notNull(),
  description: text('description').notNull(),
  icon: varchar('icon', { length: 30 }).default('Heart').notNull(),
  linkLabel: varchar('link_label', { length: 80 }),
  linkUrl: text('link_url'),
  sortOrder: integer('sort_order').default(0).notNull(),
  isVisible: boolean('is_visible').default(true).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const helpCards = cardsAjuda;

// Imagens do passo a passo de cada card (help_card_images)
export const cardsAjudaImagens = pgTable('help_card_images', {
  id: serial('id').primaryKey(),
  cardId: integer('card_id')
    .notNull()
    .references(() => cardsAjuda.id, { onDelete: 'cascade' }),
  imageUrl: text('image_url').notNull(),
  caption: varchar('caption', { length: 200 }),
  sortOrder: integer('sort_order').default(0).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const helpCardImages = cardsAjudaImagens;
