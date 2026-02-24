import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { SectionTitle } from '../ui/SectionTitle'
import { Container } from '../ui/Container'
import { Button } from '../ui/Button'
import { getFeaturedProducts } from '../../data/products'
import type { Product } from '../../types/Product'

/** Card visual de produto para a home */
function ProductCard({ product, index }: { product: Product; index: number }) {
    return (
        <motion.article
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: index * 0.1, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="group relative glass-card rounded-3xl overflow-hidden cursor-pointer shadow-card hover:shadow-card-hover transition-all duration-400 border border-white/5 hover:border-white/15"
        >
            {/* Fundo gradiente do produto */}
            <div
                className={`absolute inset-0 bg-gradient-to-br ${product.cardBg} opacity-80 group-hover:opacity-100 transition-opacity`}
            />

            {/* Glow no hover */}
            <div
                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ boxShadow: `inset 0 0 60px ${product.accentColor}20` }}
            />

            <div className="relative z-10 p-6 space-y-4">
                {/* Header: emoji + categoria */}
                <div className="flex items-start justify-between">
                    <span className="text-5xl">{product.emoji}</span>
                    <span
                        className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest"
                        style={{ background: `${product.accentColor}25`, color: product.accentColor, border: `1px solid ${product.accentColor}40` }}
                    >
                        {product.category}
                    </span>
                </div>

                {/* Infos */}
                <div>
                    <h3 className="font-display text-2xl text-white mb-1 tracking-wide group-hover:text-brand-yellow transition-colors">
                        {product.name}
                    </h3>
                    <p className="text-white/50 text-sm">{product.tagline}</p>
                </div>

                {/* Volume */}
                <div className="flex items-center gap-2">
                    <span
                        className="text-xs font-bold tracking-widest uppercase"
                        style={{ color: product.accentColor }}
                    >
                        {product.volume}ml
                    </span>
                    <span className="w-1 h-1 rounded-full bg-white/30" />
                    <span className="text-xs text-white/40">{product.flavors.length} sabor{product.flavors.length > 1 ? 'es' : ''}</span>
                </div>

                {/* Highlights resumidos */}
                <ul className="space-y-1">
                    {product.highlights.slice(0, 2).map((h) => (
                        <li key={h} className="flex items-center gap-2 text-xs text-white/50">
                            <span style={{ color: product.accentColor }}>✓</span>
                            {h}
                        </li>
                    ))}
                </ul>

                {/* CTA link */}
                <Link
                    to={`/produtos/${product.slug}`}
                    className="mt-2 flex items-center gap-2 text-sm font-bold transition-all duration-200 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0"
                    style={{ color: product.accentColor }}
                >
                    Ver detalhes <span>→</span>
                </Link>
            </div>
        </motion.article>
    )
}

/**
 * Seção de preview dos produtos em destaque na Home.
 */
export function ProductsPreview() {
    const featured = getFeaturedProducts()

    return (
        <section className="section-py bg-brand-darker relative overflow-hidden">
            {/* Glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-brand-yellow/5 blur-[120px] pointer-events-none" />

            <Container>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
                    <SectionTitle
                        pretitle="Linha de Produtos"
                        title="Nossa Família de BEBIDAS"
                        highlight="BEBIDAS"
                        subtitle="Do energético ao chá gelado, cada produto ATIVPLUS entrega qualidade, sabor e performance."
                    />
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="shrink-0"
                    >
                        <Link to="/produtos">
                            <Button variant="outline" size="md" rightIcon={<span>→</span>}>
                                Ver Todos
                            </Button>
                        </Link>
                    </motion.div>
                </div>

                {/* Grid responsivo */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {featured.map((product, i) => (
                        <ProductCard key={product.slug} product={product} index={i} />
                    ))}
                </div>
            </Container>
        </section>
    )
}
