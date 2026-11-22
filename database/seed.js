import bcrypt from 'bcryptjs';
import { db, pool } from '../db.js';
import { users, cardsAjuda } from '../schema.js';
import { CARDS_AJUDA_INICIAIS } from './cardsAjudaIniciais.js';

export async function inicializarBanco() {
  const existiaTabelaCards =
    (await pool.query("SELECT to_regclass('public.help_cards') AS tabela")).rows[0].tabela !== null;

  // 1. Garante que as tabelas existam no PostgreSQL
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL NOT NULL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS animals (
      id SERIAL NOT NULL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      species VARCHAR(20) NOT NULL,
      breed VARCHAR(50) DEFAULT 'SRD (Sem Raça Definida)',
      size VARCHAR(20) NOT NULL,
      age VARCHAR(50) NOT NULL,
      gender VARCHAR(10) NOT NULL,
      temperament TEXT,
      description TEXT,
      is_castrated BOOLEAN NOT NULL DEFAULT FALSE,
      is_vaccinated BOOLEAN NOT NULL DEFAULT FALSE,
      photo_url TEXT NOT NULL,
      status VARCHAR(20) NOT NULL DEFAULT 'disponivel',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS events (
      id SERIAL NOT NULL PRIMARY KEY,
      title VARCHAR(150) NOT NULL,
      description TEXT NOT NULL,
      date TIMESTAMPTZ,
      photo_url TEXT,
      is_visible BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS help_cards (
      id SERIAL NOT NULL PRIMARY KEY,
      title VARCHAR(100) NOT NULL,
      description TEXT NOT NULL,
      icon VARCHAR(30) NOT NULL DEFAULT 'Heart',
      link_label VARCHAR(80),
      link_url TEXT,
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_visible BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS help_card_images (
      id SERIAL NOT NULL PRIMARY KEY,
      card_id INTEGER NOT NULL REFERENCES help_cards(id) ON DELETE CASCADE,
      image_url TEXT NOT NULL,
      caption VARCHAR(200),
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  if (!existiaTabelaCards) {
    await db.insert(cardsAjuda).values(CARDS_AJUDA_INICIAIS);
  }

  // 2. Cria o usuário administrativo inicial se não existir
  const emProducao = process.env.NODE_ENV === 'production';
  const emailAdmin =
    process.env.ADMIN_EMAIL || (emProducao ? undefined : 'admin@apia.org.br');
  const senhaAdmin = process.env.ADMIN_PASSWORD || (emProducao ? undefined : 'admin123');

  if (!emailAdmin || !senhaAdmin || (emProducao && senhaAdmin.length < 12)) {
    throw new Error(
      'Em produção, defina ADMIN_EMAIL e ADMIN_PASSWORD (com pelo menos 12 caracteres).'
    );
  }

  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(senhaAdmin, salt);

  await db
    .insert(users)
    .values({
      name: 'Administração APIA',
      email: emailAdmin.toLowerCase().trim(),
      passwordHash,
    })
    .onConflictDoNothing();
}

// Caso executado diretamente via `npm run db:seed`
if (process.argv[1] && process.argv[1].endsWith('seed.js')) {
  console.log('Iniciando criação de tabelas e seed do banco de dados da ONG APIA...');
  inicializarBanco()
    .then(() => {
      console.log('Tabelas verificadas e usuário admin configurado com sucesso!');
    })
    .catch((err) => {
      console.error('Erro no seed:', err);
    })
    .finally(() => {
      pool.end();
    });
}
