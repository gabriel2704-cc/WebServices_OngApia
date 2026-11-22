-- Tabela de Administradores (users)
CREATE TABLE IF NOT EXISTS users (
    id SERIAL NOT NULL PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Tabela de Animais para Adoção e Finais Felizes (animals)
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

-- Tabela de Eventos e Notícias da ONG (events)
CREATE TABLE IF NOT EXISTS events (
    id SERIAL NOT NULL PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    date TIMESTAMPTZ,
    photo_url TEXT,
    is_visible BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Tabela de Cards da página "Como Ajudar" (help_cards)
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

-- Imagens do passo a passo de cada card (help_card_images)
CREATE TABLE IF NOT EXISTS help_card_images (
    id SERIAL NOT NULL PRIMARY KEY,
    card_id INTEGER NOT NULL REFERENCES help_cards(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    caption VARCHAR(200),
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Verificando tabelas
SELECT * FROM users;
SELECT * FROM animals;
SELECT * FROM events;
SELECT * FROM help_cards;
SELECT * FROM help_card_images;
