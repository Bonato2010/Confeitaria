export interface CollectionItem {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  isConceptual?: boolean;
}

export interface OrderStep {
  step: string;
  title: string;
  description: string;
}

export const WHATSAPP_CONFIG = {
  /**
   * Preencher posteriormente com o número oficial no formato internacional,
   * apenas dígitos (ex: '5511999999999').
   */
  phoneNumber: '',
  defaultMessage:
    'Olá! Gostaria de solicitar informações sobre encomendas no Ateliê Dani Art Confeitaria.',
};

export const INSTAGRAM_CONFIG = {
  handle: '@ateliedaniartconfeitaria',
  url: 'https://www.instagram.com/ateliedaniartconfeitaria/',
};

export function buildWhatsAppUrl(customMessage?: string): string | null {
  const cleanNumber = WHATSAPP_CONFIG.phoneNumber.replace(/\D/g, '');
  if (!cleanNumber) {
    return null;
  }
  const text = encodeURIComponent(customMessage ?? WHATSAPP_CONFIG.defaultMessage);
  return `https://wa.me/${cleanNumber}?text=${text}`;
}

export const NAV_LINKS = [
  { label: 'Coleção', href: '#colecao' },
  { label: 'Encomendas', href: '#encomendas' },
  { label: 'O Ateliê', href: '#sobre' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Como Encomendar', href: '#como-encomendar' },
  { label: 'Contato', href: '#contato' },
];

export const COLLECTION_ITEMS: CollectionItem[] = [
  {
    id: 'entremets-autorais',
    category: 'Alta Pâtisserie',
    title: 'Entremets & Glaçagem Espelhada',
    description:
      'Camadas delicadas de mousse, texturas crocantes e acabamento espelhado em chocolate e caramelo.',
    image: '/images/hero-patisserie.jpg',
    alt: 'Composição editorial de alta confeitaria com acabamento em chocolate e caramelo',
    isConceptual: true,
  },
  {
    id: 'viennoiserie-artesanal',
    category: 'Forno & Massa Folhada',
    title: 'Criações de Balcão & Viennoiserie',
    description:
      'Preparos artesanais com fermentação cuidadosa, manteiga de qualidade e textura folhada dourada.',
    image: '/images/atelier-atmosphere.jpg',
    alt: 'Atmosfera acolhedora de pâtisserie com vitrine artesanal iluminada por luz natural',
    isConceptual: true,
  },
  {
    id: 'selecao-ingredientes',
    category: 'Matéria-Prima',
    title: 'Ingredientes Selecionados',
    description:
      'Cacau nobre, favas de baunilha, manteiga fresca e castanhas escolhidas para cada receita sob encomenda.',
    image: '/images/ingredients-still-life.jpg',
    alt: 'Natureza-morta gastronômica com ingredientes nobres de confeitaria',
    isConceptual: true,
  },
];

export const CUSTOM_ORDER_HIGHLIGHTS = [
  {
    title: 'Celebrações Íntimas & Eventos',
    description:
      'Bolos e doces autorais planejados de acordo com a paleta, o tema e o número de convidados da sua ocasião.',
  },
  {
    title: 'Produção Sob Encomenda',
    description:
      'Cada pedido é preparado exclusivamente para a data combinada, priorizando frescor, equilíbrio e apresentação.',
  },
  {
    title: 'Atendimento Personalizado',
    description:
      'Alinhamento direto de sabores, acabamentos e disponibilidade de agenda antes da confirmação.',
  },
];

export const ORDER_STEPS: OrderStep[] = [
  {
    step: '01',
    title: 'Escolha a ocasião',
    description:
      'Defina a data desejada, o estilo da celebração e a quantidade estimada de convidados.',
  },
  {
    step: '02',
    title: 'Alinhamento de sabores',
    description:
      'Conversamos sobre combinações, acabamentos visuais e disponibilidade na agenda do ateliê.',
  },
  {
    step: '03',
    title: 'Confirmação e preparo',
    description:
      'Após a aprovação dos detalhes, sua encomenda entra no cronograma artesanal de produção.',
  },
];
