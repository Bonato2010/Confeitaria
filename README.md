# Ateliê Dani Art Confeitaria

Site institucional e editorial da **Ateliê Dani Art Confeitaria**, desenvolvido com estética *Luxury Pâtisserie* inspirada em confeitarias francesas contemporâneas.

## Tecnologias Utilizadas

- **React 19** + **TypeScript 5.7**
- **Vite 6**
- **GSAP** (`ScrollTrigger`) + **Lenis** (scroll suave sincronizado e acessível)
- **Yet Another React Lightbox** (visualização ampliada sob demanda via `React.lazy`)
- **Vite Plugin Image Optimizer** + **Sharp** (otimização automática de imagens no build)
- **Lucide React** (iconografia minimalista)

## Estrutura de Diretórios

```text
├── Assents/                     # Arquivos originais de referência (preservados)
├── public/
│   ├── favicon.svg              # Monograma editorial da marca
│   └── images/                  # Imagens servidas pela aplicação e otimizadas no build
├── src/
│   ├── components/              # Seções e componentes reutilizáveis (Hero, Coleção, Galeria, Lightbox, etc.)
│   ├── data/
│   │   └── atelierData.ts       # Dados estruturados, catálogo e configurações de contato
│   ├── styles/
│   │   ├── tokens.css           # Paleta (marfim, champagne, creme, bege, caramelo, chocolate) e tipografia
│   │   └── global.css           # Estilos globais e acessibilidade
│   ├── App.tsx                  # Composição principal e orquestração GSAP + Lenis
│   └── main.tsx                 # Ponto de entrada React
├── CLIENT_CONTENT_CHECKLIST.md  # Checklist de conteúdos aguardando confirmação da cliente
└── vite.config.ts               # Configuração Vite + otimização de imagens
```

## Como Executar Localmente

```bash
npm install
npm run dev
```

Para validar tipagem e gerar o build de produção:

```bash
npm run typecheck
npm run build
```

## Como Adicionar Novas Fotografias

1. Mantenha os arquivos originais intactos em `Assents/` (ou backup externo).
2. Copie as fotografias finais (`.jpg` ou `.png`) para `public/images/` com nomes descritivos em minúsculas e hífens (ex.: `bolo-assinatura.jpg`).
3. O `vite-plugin-image-optimizer` comprimirá automaticamente as imagens durante o `npm run build`.

## Como Atualizar Produtos e Textos

Edite `src/data/atelierData.ts`:
- `COLLECTION_ITEMS`: adicione ou atualize `title`, `category`, `description`, `image`, `alt`, `orderNote` e defina `isConceptual: false` quando utilizar fotografias reais.
- `BRAND_INFO`: atualize `tagline` quando o slogan oficial for definido.

## Onde Configurar WhatsApp e Instagram

No arquivo `src/data/atelierData.ts`:
- **WhatsApp:** preencha `WHATSAPP_CONFIG.phoneNumber` com o número oficial no formato internacional apenas com dígitos (ex.: `'5511999999999'`). Enquanto vazio, o botão permanece desabilitado de forma transparente.
- **Instagram:** ajuste `INSTAGRAM_CONFIG.handle` e `INSTAGRAM_CONFIG.url` se necessário.

## Pendências da Cliente

Consulte o arquivo [`CLIENT_CONTENT_CHECKLIST.md`](./CLIENT_CONTENT_CHECKLIST.md) para a lista completa de materiais e informações comerciais aguardando confirmação.
