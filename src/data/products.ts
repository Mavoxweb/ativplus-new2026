import type { Product, ProductCategory } from '../types/Product'

/** ========================================================
 *  PRODUTOS MOCKADOS – ATIVPLUS
 *  Dados de exemplo para a linha completa de bebidas.
 * ======================================================== */

export const PRODUCTS: Product[] = [
    // ── ENERGÉTICOS ──────────────────────────────────────────
    {
        slug: 'ativplus-energy-original',
        name: 'ATIVPLUS Energy Original',
        tagline: 'O original que desperta gigantes.',
        description:
            'A fórmula clássica ATIVPLUS com taurina, cafeína e vitaminas do complexo B. Perfeito para quem precisa de energia real, sem frescura.',
        category: 'Energético',
        volume: 473,
        flavors: ['Original'],
        highlights: ['2000mg de Taurina', '80mg de Cafeína', 'Vitaminas B3, B6 e B12', 'Zero açúcar'],
        accentColor: '#F5C518',
        emoji: '⚡',
        featured: true,
        cardBg: 'from-yellow-900/40 to-brand-dark',
    },
    {
        slug: 'ativplus-energy-tropical',
        name: 'ATIVPLUS Energy Tropical',
        tagline: 'Energia com sabor de verão.',
        description:
            'A explosão tropical da linha ATIVPLUS. Mix de frutas exóticas com toda a potência da nossa fórmula energética para agitar qualquer momento.',
        category: 'Energético',
        volume: 473,
        flavors: ['Manga', 'Maracujá', 'Abacaxi'],
        highlights: ['2000mg de Taurina', '80mg de Cafeína', 'Vitamina C', 'Sabor tropical intenso'],
        accentColor: '#FF8C00',
        emoji: '🌴',
        featured: true,
        cardBg: 'from-orange-900/40 to-brand-dark',
    },
    {
        slug: 'ativplus-energy-red-berry',
        name: 'ATIVPLUS Energy Red Berry',
        tagline: 'Vermelho por dentro e por fora.',
        description:
            'A força vermelha da ATIVPLUS. Mix de frutas vermelhas com sabor intenso e fórmula energética de alta performance.',
        category: 'Energético',
        volume: 473,
        flavors: ['Morango', 'Framboesa', 'Cereja'],
        highlights: ['2000mg de Taurina', '80mg de Cafeína', 'Antioxidantes naturais', 'Baixo açúcar'],
        accentColor: '#E01E27',
        emoji: '🍓',
        featured: true,
        cardBg: 'from-red-900/40 to-brand-dark',
    },
    {
        slug: 'ativplus-energy-blue-ice',
        name: 'ATIVPLUS Energy Blue Ice',
        tagline: 'Frio intenso, energia máxima.',
        description:
            'A versão gelada e refrescante da família ATIVPLUS. Sabor menta e cítrico com efeito refrescante imediato e energia de longa duração.',
        category: 'Energético',
        volume: 473,
        flavors: ['Menta', 'Limão Siciliano'],
        highlights: ['2000mg de Taurina', '80mg de Cafeína', 'Efeito refrescante', 'Zero açúcar'],
        accentColor: '#2563EB',
        emoji: '❄️',
        featured: false,
        cardBg: 'from-blue-900/40 to-brand-dark',
    },

    // ── REFRIGERANTES ─────────────────────────────────────────
    {
        slug: 'ativplus-cola',
        name: 'ATIVPLUS Cola',
        tagline: 'O clássico reinventado.',
        description:
            'Nossa versão premium do refrigerante de cola. Fórmula exclusiva com sabor intenso, gás na medida certa e zero conservantes artificiais.',
        category: 'Refrigerante',
        volume: 350,
        flavors: ['Cola Original', 'Cola Zero'],
        highlights: ['Fórmula exclusiva', 'Sem conservantes', 'Alta gaseificação', 'Sabor premium'],
        accentColor: '#C0392B',
        emoji: '🥤',
        featured: true,
        cardBg: 'from-red-950/60 to-brand-dark',
    },
    {
        slug: 'ativplus-citrus',
        name: 'ATIVPLUS Citrus',
        tagline: 'Explosão de frescor cítrico.',
        description:
            'Refrigerante cítrico com limonada siciliana e laranja navel. Refrescante, levinho e com o frescor que você precisa para o dia a dia.',
        category: 'Refrigerante',
        volume: 350,
        flavors: ['Limão Siciliano', 'Laranja', 'Toranja'],
        highlights: ['Suco natural de frutas', 'Zero corantes artificiais', 'Alta gaseificação', 'Levissímo'],
        accentColor: '#F5C518',
        emoji: '🍋',
        featured: false,
        cardBg: 'from-yellow-900/30 to-brand-dark',
    },

    // ── ISOTÔNICOS ────────────────────────────────────────────
    {
        slug: 'ativplus-sport-hydra',
        name: 'ATIVPLUS Sport Hydra',
        tagline: 'Hidratação de alto desempenho.',
        description:
            'Isotônico premium com eletrólitos, sódio, potássio e magnésio. Formulado para atletas que exigem o máximo de rendimento e recuperação.',
        category: 'Isotônico',
        volume: 500,
        flavors: ['Limão', 'Laranja', 'Maracujá', 'Uva'],
        highlights: ['5 eletrólitos', 'Reidratação rápida', 'Sem conservantes', 'Aprovado por atletas'],
        accentColor: '#10B981',
        emoji: '💪',
        featured: true,
        cardBg: 'from-emerald-900/40 to-brand-dark',
    },

    // ── ÁGUA SABORIZADA ───────────────────────────────────────
    {
        slug: 'ativplus-water-plus',
        name: 'ATIVPLUS Water+',
        tagline: 'A água que faz a diferença.',
        description:
            'Água mineral saborizada com vitaminas e minerais. Zero calorias, zero açúcar e sabor suave para hidratação diária com um toque especial.',
        category: 'Água Saborizada',
        volume: 500,
        flavors: ['Pêssego', 'Morango', 'Coco', 'Limão'],
        highlights: ['Zero calorias', 'Com vitaminas A e C', 'Água mineral pura', 'Levíssima'],
        accentColor: '#06B6D4',
        emoji: '💧',
        featured: false,
        cardBg: 'from-cyan-900/40 to-brand-dark',
    },

    // ── CHÁ GELADO ────────────────────────────────────────────
    {
        slug: 'ativplus-ice-tea',
        name: 'ATIVPLUS Ice Tea',
        tagline: 'Tradição gelada com estilo.',
        description:
            'Chá gelado premium elaborado com folhas selecionadas e infusão natural. Levemente adoçado e repleto de antioxidantes para o bem-estar do dia a dia.',
        category: 'Chá Gelado',
        volume: 350,
        flavors: ['Limão', 'Pêssego', 'Maracujá', 'Hibisco'],
        highlights: ['Infusão natural', 'Antioxidantes', 'Levemente adoçado', 'Sem corantes'],
        accentColor: '#D97706',
        emoji: '🍵',
        featured: false,
        cardBg: 'from-amber-900/40 to-brand-dark',
    },
]

/** Todas as categorias únicas presentes nos produtos */
export const CATEGORIES: ProductCategory[] = [
    'Energético',
    'Refrigerante',
    'Isotônico',
    'Água Saborizada',
    'Chá Gelado',
]

/** Retorna produto por slug */
export const getProductBySlug = (slug: string): Product | undefined =>
    PRODUCTS.find((p) => p.slug === slug)

/** Retorna produtos por categoria */
export const getProductsByCategory = (category: ProductCategory): Product[] =>
    PRODUCTS.filter((p) => p.category === category)

/** Produtos em destaque */
export const getFeaturedProducts = (): Product[] =>
    PRODUCTS.filter((p) => p.featured)
