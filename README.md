# Ateliê Dani Art Confeitaria

Site institucional e editorial da **Ateliê Dani Art Confeitaria**, inspirado em pâtisseries francesas contemporâneas.

## Stack Tecnológica

- **React 19** + **TypeScript**
- **Vite 6**
- **GSAP** (animações editoriais suaves com suporte a `prefers-reduced-motion`)
- **Lucide React** (iconografia minimalista)

## Estrutura de Pastas

- `Assents/` — Arquivos originais de direção artística e fotografia preservados.
- `public/images/` — Imagens otimizadas servidas pela aplicação.
- `src/styles/` — Design tokens (paleta marfim, champagne, creme, bege, caramelo e chocolate) e estilos globais.
- `src/components/` — Componentes reutilizáveis e seções editoriais.
- `src/data/` — Conteúdo estruturado e configuração de contato/WhatsApp.

## Scripts

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

## Configuração do WhatsApp

O número oficial do WhatsApp pode ser configurado em `src/data/atelierData.ts` na constante `WHATSAPP_CONFIG.phoneNumber` (formato internacional sem `+`, ex: `5511999999999`). Enquanto não configurado, os botões exibem uma mensagem orientando o contato via Instagram ou formulário de encomenda.
