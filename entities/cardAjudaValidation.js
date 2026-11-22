export const ICONES_PERMITIDOS = [
  'Heart', 'Handshake', 'PawPrint', 'Share2', 'Gift', 'Star', 'Receipt', 'ShoppingBag',
];

const textoOuNulo = (valor) => {
  if (valor === null) return null;
  const texto = String(valor).trim();
  return texto === '' ? null : texto;
};

// Aceita http(s)://, caminho interno iniciado por "/" (mas não "//") e âncora "#".
// Bloqueia "javascript:", "data:" etc.
const LINK_VALIDO = /^(https?:\/\/|\/(?!\/)|#)/i;

export function validarCardAjuda(dados, { parcial = false } = {}) {
  const limpo = {};

  if (!parcial || dados.title !== undefined) {
    const titulo = String(dados.title ?? '').trim();
    if (!titulo) throw new Error('O título do card é obrigatório.');
    if (titulo.length > 100) throw new Error('O título deve ter no máximo 100 caracteres.');
    limpo.title = titulo;
  }

  if (!parcial || dados.description !== undefined) {
    const descricao = String(dados.description ?? '').trim();
    if (!descricao) throw new Error('A descrição do card é obrigatória.');
    if (descricao.length > 1000) throw new Error('A descrição deve ter no máximo 1000 caracteres.');
    limpo.description = descricao;
  }

  if (!parcial || dados.icon !== undefined) {
    const icone = dados.icon || 'Heart';
    if (!ICONES_PERMITIDOS.includes(icone)) {
      throw new Error(`Ícone inválido. Use um destes: ${ICONES_PERMITIDOS.join(', ')}.`);
    }
    limpo.icon = icone;
  }

  if (dados.linkLabel !== undefined) {
    const rotulo = textoOuNulo(dados.linkLabel);
    if (rotulo && rotulo.length > 80) throw new Error('O texto do link deve ter no máximo 80 caracteres.');
    limpo.linkLabel = rotulo;
  }

  if (dados.linkUrl !== undefined) {
    const url = textoOuNulo(dados.linkUrl);
    if (url && !LINK_VALIDO.test(url)) {
      throw new Error('O link deve começar com http://, https://, / ou #.');
    }
    limpo.linkUrl = url;
  }

  if (dados.sortOrder !== undefined && dados.sortOrder !== null && dados.sortOrder !== '') {
    const ordem = Number(dados.sortOrder);
    if (!Number.isInteger(ordem) || ordem < 0 || ordem > 9999) {
      throw new Error('A ordem deve ser um número inteiro entre 0 e 9999.');
    }
    limpo.sortOrder = ordem;
  }

  if (dados.isVisible !== undefined) {
    limpo.isVisible = dados.isVisible === true || dados.isVisible === 'true';
  }

  if (!parcial && limpo.linkUrl && !limpo.linkLabel) {
    throw new Error('Informe o texto do link quando houver uma URL.');
  }

  return limpo;
}

export const MAX_IMAGENS_POR_CARD = 20;

export function validarImagemPasso(dados, { parcial = false } = {}) {
  const limpo = {};

  if (dados.caption !== undefined) {
    const legenda = dados.caption === null ? '' : String(dados.caption).trim();
    if (legenda.length > 200) throw new Error('A legenda deve ter no máximo 200 caracteres.');
    limpo.caption = legenda === '' ? null : legenda;
  } else if (!parcial) {
    limpo.caption = null;
  }

  if (dados.sortOrder !== undefined && dados.sortOrder !== null && dados.sortOrder !== '') {
    const ordem = Number(dados.sortOrder);
    if (!Number.isInteger(ordem) || ordem < 0 || ordem > 9999) {
      throw new Error('A ordem deve ser um número inteiro entre 0 e 9999.');
    }
    limpo.sortOrder = ordem;
  }

  return limpo;
}
