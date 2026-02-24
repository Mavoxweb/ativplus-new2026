# ⚡ ATIVPLUS — Site Institucional

Site institucional moderno da fábrica de bebidas **ATIVPLUS**, desenvolvido com React 18, TypeScript, Vite e TailwindCSS.

---

## 🚀 Stack Tecnológica

| Tecnologia | Versão | Finalidade |
|---|---|---|
| React | 18+ | UI Framework |
| TypeScript | 5+ | Tipagem estática |
| Vite | 5+ | Build tool / Dev server |
| TailwindCSS | 3+ | Estilização utility-first |
| Framer Motion | 11+ | Animações |
| React Router DOM | 6+ | Roteamento SPA |

---

## 📁 Estrutura de Pastas

```
src/
├── assets/             # Imagens e logos (futuro)
│   ├── images/
│   └── logos/
├── components/
│   ├── layout/
│   │   ├── Header.tsx  # Navbar fixa com glass effect
│   │   └── Footer.tsx  # Footer estruturado
│   ├── ui/
│   │   ├── Button.tsx       # Botão reutilizável (4 variantes)
│   │   ├── SectionTitle.tsx # Título animado de seção
│   │   └── Container.tsx    # Container responsivo
│   └── sections/
│       ├── Hero.tsx              # Hero principal
│       ├── About.tsx             # Seção institucional
│       ├── ProductsPreview.tsx   # Preview de produtos
│       ├── RepresentativesCTA.tsx # CTA de representantes
│       └── ContactSection.tsx    # Formulário de contato
├── pages/
│   ├── Home.tsx
│   ├── AboutPage.tsx
│   ├── ProductsPage.tsx
│   ├── ProductDetailPage.tsx  # Rota dinâmica /produtos/:slug
│   ├── RepresentativePage.tsx
│   ├── ContactPage.tsx
│   └── NotFoundPage.tsx       # 404 animado
├── routes/
│   └── index.tsx   # Configuração do React Router
├── data/
│   └── products.ts  # 8 produtos mockados
├── hooks/
│   └── useScrolled.ts  # Hook para detectar scroll
├── types/
│   └── Product.ts  # Interface TypeScript de produto
└── styles/
    └── globals.css  # CSS global + Tailwind + design system
```

---

## ⚙️ Como Rodar Localmente

### Pré-requisitos
- Node.js v18 ou superior
- npm v9 ou superior

### Instalação

```bash
# 1. Instale as dependências
npm install

# 2. Inicie o servidor de desenvolvimento
npm run dev
```

O site estará disponível em: **http://localhost:5173**

---

## 🏗️ Como Buildar

```bash
# Build de produção
npm run build

# Preview do build local
npm run preview
```

Os arquivos buildados ficam na pasta `dist/`.

---

## 🌐 Deploy na Vercel

### Opção 1: Via CLI

```bash
# Instale a Vercel CLI
npm i -g vercel

# Faça o deploy
vercel --prod
```

### Opção 2: Via Interface Web

1. Acesse [vercel.com](https://vercel.com)
2. Importe seu repositório GitHub
3. Configure:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Clique em **Deploy**

> O arquivo `vercel.json` já está configurado para o SPA routing funcionar corretamente.

---

## 📄 Páginas

| Rota | Página |
|---|---|
| `/` | Home |
| `/quem-somos` | Quem Somos |
| `/produtos` | Lista de Produtos (com filtro) |
| `/produtos/:slug` | Detalhe do Produto |
| `/representante` | Seja um Representante |
| `/contato` | Contato |

---

## 🎨 Design System

### Paleta de Cores
- **Amarelo:** `#F5C518` / `#FFD740`
- **Azul:** `#0D2B6B` / `#1A4BA8` / `#2563EB`
- **Vermelho:** `#E01E27`
- **Dark:** `#0A0D14` / `#060810`

### Fontes
- **Display:** [Bebas Neue](https://fonts.google.com/specimen/Bebas+Neue) — títulos e headlines
- **Body:** [Inter](https://fonts.google.com/specimen/Inter) — texto geral

---

## 🔮 Preparado para o Futuro

- ✅ **CMS:** Dados centralizados em `src/data/products.ts` — fácil migração para Contentful/Sanity
- ✅ **i18n:** Textos separados de lógica, pronto para react-i18next
- ✅ **SEO:** Meta tags, Open Graph e Twitter Cards em todas as páginas
- ✅ **Performance:** Lazy loading de páginas, imagens otimizadas
- ✅ **Acessibilidade:** focus-visible, aria-labels, HTML semântico

---

## 📝 Licença

Projeto proprietário — ATIVPLUS Bebidas. Todos os direitos reservados.
