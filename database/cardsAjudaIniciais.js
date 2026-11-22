const WHATSAPP = 'https://wa.me/5554996546910';

// Links de Nota Fiscal e Bazar apontam para /eventos provisoriamente.
// A ONG troca pelo link do post no painel admin (sem deploy).
export const CARDS_AJUDA_INICIAIS = [
  {
    title: 'Nota Fiscal Gaúcha',
    description:
      'Programa do Governo do RS que incentiva a cidadania fiscal. Ao pedir o CPF na nota, você concorre a prêmios, ganha descontos em impostos e ajuda instituições sociais. Para ajudar a APIA, cadastre seu CPF e a ONG na Secretaria da Fazenda.',
    icon: 'Receipt',
    linkLabel: 'Ver como participar',
    linkUrl: '/eventos',
    sortOrder: 1,
  },
  {
    title: 'Bazar da APIA',
    description:
      'Todo sábado, das 7h30 às 11h30, em local fixo. É uma das nossas principais formas de arrecadação: venha prestigiar e ajude a manter os cuidados com os animais.',
    icon: 'ShoppingBag',
    linkLabel: 'Ver novidades do bazar',
    linkUrl: '/eventos',
    sortOrder: 2,
  },
  {
    title: 'Doação Financeira',
    description:
      'Contribua para custear atendimentos veterinários, castrações, remédios e ração para os resgatados.',
    icon: 'Heart',
    linkLabel: 'Ver chave PIX',
    linkUrl: '#pix-section',
    sortOrder: 3,
  },
  {
    title: 'Ser Voluntário',
    description:
      'Doe parte do seu tempo e carinho em ações de resgate, feiras de adoção, divulgação ou transporte.',
    icon: 'Handshake',
    linkLabel: 'Preencher cadastro',
    linkUrl: '#voluntario-section',
    sortOrder: 4,
  },
  {
    title: 'Doar Ração e Suprimentos',
    description:
      'Sacos de ração para cães e gatos, caminhas, cobertores e produtos de limpeza são sempre bem-vindos.',
    icon: 'PawPrint',
    linkLabel: 'Pontos de coleta',
    linkUrl: '#pontos-coleta-section',
    sortOrder: 5,
  },
  {
    title: 'Divulgar nas Redes',
    description:
      'Compartilhe as fotos dos nossos animais e ajude a encontrar novos lares responsáveis em Lagoa Vermelha.',
    icon: 'Share2',
    linkLabel: 'Instagram oficial',
    linkUrl: 'https://www.instagram.com/ongapia.oficial/',
    sortOrder: 6,
  },
  {
    title: 'Apadrinhamento',
    description:
      'Ajude a manter os custos de um animal específico em lar temporário até a adoção definitiva.',
    icon: 'Gift',
    linkLabel: 'Apadrinhar no WhatsApp',
    linkUrl: `${WHATSAPP}?text=Ol%C3%A1%20APIA!%20Gostaria%20de%20saber%20mais%20sobre%20o%20Apadrinhamento%20de%20um%20pet.`,
    sortOrder: 7,
  },
  {
    title: 'Parcerias e Eventos',
    description:
      'Sua empresa ou comércio pode ser um ponto de arrecadação ou apoiar nossos eventos e bazares beneficentes.',
    icon: 'Star',
    linkLabel: 'Falar no WhatsApp',
    linkUrl: WHATSAPP,
    sortOrder: 8,
  },
];
