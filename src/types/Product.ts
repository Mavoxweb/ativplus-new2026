/**
 * Interface para um produto da linha ATIVPLUS.
 */
export interface Product {
    /** Identificador único para URL amigável */
    slug: string
    /** Nome comercial do produto */
    name: string
    /** Subtítulo / tagline do produto */
    tagline: string
    /** Descrição completa */
    description: string
    /** Categoria para filtragem */
    category: ProductCategory
    /** Volume em mL */
    volume: number
    /** Lista de sabores disponíveis */
    flavors: string[]
    /** Destaques / diferenciais do produto */
    highlights: string[]
    /** Cor primária do produto (hex) – usada nos cards */
    accentColor: string
    /** Emoji representativo (ícone fallback) */
    emoji: string
    /** Se está em destaque na homepage */
    featured: boolean
    /** Cor de fundo do card */
    cardBg: string
}

/** Categorias disponíveis */
export type ProductCategory =
    | 'Energético'
    | 'Refrigerante'
    | 'Isotônico'
    | 'Água Saborizada'
    | 'Chá Gelado'
