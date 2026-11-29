export interface CollectionItem {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  /** Nota opcional de encomenda (ex: disponibilidade sob consulta) */
  orderNote?: string;
  /** Indica se a imagem é referência conceitual (true) ou fotografia real do produto (false) */
  isConceptual?: boolean;
}

export interface OrderStep {
  step: string;
  title: string;
  description: string;
}

export const BRAND_INFO = {
  name: 'Ateliê Dani Art',
  subtitle: 'Confeitaria',
  fullName: 'Ateliê Dani Art Confeitaria',
  /** Frase conceitual provisória — substituir pelo slogan oficial da cliente quando definido */
  tagline: 'Confeitaria artesanal com estética francesa e atendimento sob encomenda.',
};

export const WHATSAPP_CONFIG = {
  /**
   * Preencher com o número oficial da cliente no formato internacional,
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

/**
 * Estrutura editorial provisória da coleção.
 * Substituir pelos produtos reais, descrições e fotografias confirmadas pela cliente.
 */
export const COLLECTION_ITEMS: CollectionItem[] = [
  {
    id: 'colecao-assinatura',
    category: 'Linha Autoral',
    title: 'Criações de Pâtisserie',
    description:
      'Doces e sobremesas preparados sob encomenda com atenção ao equilíbrio de texturas e apresentação.',
    image: '/images/hero-patisserie.jpg',
    alt: 'Referência visual de confeitaria artesanal com acabamento em chocolate e caramelo',
    orderNote: 'Sob consulta',
    isConceptual: true,
  },
  {
    id: 'colecao-celebracoes',
    category: 'Ocasiões Especiais',
    title: 'Bolos & Mesas Personalizadas',
    description:
      'Composições planejadas de acordo com o estilo da celebração e a identidade visual do evento.',
    image: '/images/atelier-atmosphere.jpg',
    alt: 'Referência visual de ambiente de pâtisserie artesanal',
    orderNote: 'Sob encomenda',
    isConceptual: true,
  },
  {
    id: 'colecao-materia-prima',
    category: 'Curadoria',
    title: 'Seleção de Ingredientes',
    description:
      'Preparo artesanal em pequena escala com foco em frescor, técnica e cuidado em cada etapa.',
    image: '/images/ingredients-still-life.jpg',
    alt: 'Referência visual de ingredientes selecionados de confeitaria',
    orderNote: 'Produção artesanal',
    isConceptual: true,
  },
];

export const CUSTOM_ORDER_HIGHLIGHTS = [
  {
    title: 'Celebrações Íntimas & Eventos',
    description:
      'Projetos pensados em harmonia com a estética da sua ocasião, respeitando o número de convidados.',
  },
  {
    title: 'Produção Sob Encomenda',
    description:
      'Cada pedido é preparado exclusivamente para a data combinada, priorizando frescor e apresentação.',
  },
  {
    title: 'Atendimento Personalizado',
    description:
      'Alinhamento direto de detalhes, acabamentos e disponibilidade de agenda antes da confirmação.',
  },
];

export const ORDER_STEPS: OrderStep[] = [
  {
    step: '01',
    title: 'Escolha a ocasião',
    description:
      'Compartilhe a data desejada, o estilo da celebração e a quantidade estimada de convidados.',
  },
  {
    step: '02',
    title: 'Alinhamento de detalhes',
    description:
      'Conversamos sobre possibilidades, acabamentos visuais e disponibilidade na agenda do ateliê.',
  },
  {
    step: '03',
    title: 'Confirmação e preparo',
    description:
      'Após a aprovação dos detalhes, sua encomenda entra no cronograma artesanal de produção.',
  },
];
