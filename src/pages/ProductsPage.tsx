import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Container } from '../components/ui/Container'
import { SectionTitle } from '../components/ui/SectionTitle'
import { PRODUCTS, CATEGORIES } from '../data/products'
import type { ProductCategory } from '../types/Product'
import type { Product } from '../types/Product'

/** Card de produto para a grade */
function ProductCard({ product }: { product: Product }) {
    return (
        <motion.article
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="group relative glass-card rounded-3xl overflow-hidden border border-white/5 hover:border-white/15 shadow-card hover:shadow-card-hover transition-all duration-300 cursor-pointer"
        >
            {/* BG gradiente dinâmico */}
            <div className={`absolute inset-0 bg-gradient-to-br ${product.cardBg} opacity-70 group-hover:opacity-100 transition-opacity`} />

            <div className="relative z-10 p-7 space-y-5">
                {/* Header */}
                <div className="flex justify-between items-start">
                    <motion.span
                        className="text-6xl"
                        animate={{ rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        {product.emoji}
                    </motion.span>
                    <span
                        className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest"
                        style={{ background: `${product.accentColor}22`, color: product.accentColor, border: `1px solid ${product.accentColor}44` }}
                    >
                        {product.category}
                    </span>
                </div>

                {/* Nome e tagline */}
                <div>
                    <h2 className="font-display text-2xl text-white leading-tight mb-1 group-hover:text-brand-yellow transition-colors">
                        {product.name}
                    </h2>
                    <p className="text-white/50 text-sm">{product.tagline}</p>
                </div>

                {/* Volume e sabores */}
                <div className="flex items-center gap-3 text-xs">
                    <span style={{ color: product.accentColor }} className="font-bold tracking-widest">{product.volume}ml</span>
                    <span className="w-1 h-1 rounded-full bg-white/20" />
                    <span className="text-white/40">{product.flavors.join(' · ')}</span>
                </div>

                {/* Highlights */}
                <ul className="space-y-1.5">
                    {product.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-xs text-white/50">
                            <span style={{ color: product.accentColor }}>✓</span> {h}
                        </li>
                    ))}
                </ul>

                {/* CTA */}
                <Link
                    to={`/produtos/${product.slug}`}
                    className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest transition-all duration-200 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-2"
                    style={{ color: product.accentColor }}
                >
                    Ver Produto <span>→</span>
                </Link>
            </div>
        </motion.article>
    )
}

/**
 * Página de Produtos — grid completo com filtro por categoria.
 */
export default function ProductsPage() {
    const [selected, setSelected] = useState<ProductCategory | 'Todos'>('Todos')

    useEffect(() => {
        document.title = 'Produtos | ATIVPLUS'
    }, [])

    const filtered = selected === 'Todos'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === selected)

    const ALL_CATS: Array<ProductCategory | 'Todos'> = ['Todos', ...CATEGORIES]

    return (
        <main className="pt-20">

            {/* ── HERO ── */}
            <section className="section-py bg-gradient-brand noise-overlay relative overflow-hidden">
                <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-brand-yellow/10 blur-[140px] pointer-events-none" />
                <Container className="relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl"
                    >
                        <span className="inline-block mb-6 px-4 py-1.5 rounded-full bg-brand-yellow/15 border border-brand-yellow/30 text-brand-yellow text-xs font-bold tracking-[0.18em] uppercase">
                            Linha Completa
                        </span>
                        <h1 className="font-display text-6xl md:text-7xl text-white leading-none mb-6">
                            NOSSOS <span className="text-gradient-yellow">PRODUTOS</span>
                        </h1>
                        <p className="text-white/60 text-xl max-w-2xl leading-relaxed">
                            Explore toda a família ATIVPLUS. Do energético ao chá gelado, temos
                            a bebida certa para cada momento.
                        </p>
                    </motion.div>
                </Container>
            </section>

            {/* ── FILTROS ── */}
            <section className="py-8 bg-brand-darker border-b border-white/10 sticky top-16 md:top-20 z-30 backdrop-blur-xl">
                <Container>
                    <div className="flex flex-wrap gap-3 justify-center">
                        {ALL_CATS.map((cat) => (
                            <motion.button
                                key={cat}
                                onClick={() => setSelected(cat)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.96 }}
                                className={[
                                    'px-5 py-2.5 rounded-xl text-sm font-bold uppercase tracking-widest transition-all duration-200 border',
                                    selected === cat
                                        ? 'bg-brand-yellow text-brand-dark border-brand-yellow shadow-glow-yellow'
                                        : 'glass-card text-white/60 border-white/10 hover:border-brand-yellow/40 hover:text-white',
                                ].join(' ')}
                            >
                                {cat}
                            </motion.button>
                        ))}
                    </div>
                </Container>
            </section>

            {/* ── GRID ── */}
            <section className="section-py bg-brand-dark">
                <Container>
                    <div className="mb-8 text-white/40 text-sm">
                        {filtered.length} produto{filtered.length !== 1 ? 's' : ''} encontrado{filtered.length !== 1 ? 's' : ''}
                    </div>
                    <motion.div
                        layout
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                    >
                        <AnimatePresence mode="popLayout">
                            {filtered.map((product) => (
                                <ProductCard key={product.slug} product={product} />
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </Container>
            </section>
        </main>
    )
}
