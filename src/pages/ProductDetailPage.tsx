import { useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'
import { getProductBySlug, PRODUCTS } from '../data/products'

/**
 * Página dinâmica de detalhe do produto — /produtos/:slug
 */
export default function ProductDetailPage() {
    const { slug } = useParams<{ slug: string }>()
    const product = getProductBySlug(slug ?? '')

    useEffect(() => {
        if (product) document.title = `${product.name} | ATIVPLUS`
    }, [product])

    if (!product) return <Navigate to="/produtos" replace />

    const relatedProducts = PRODUCTS
        .filter((p) => p.category === product.category && p.slug !== product.slug)
        .slice(0, 3)

    return (
        <main className="pt-20">

            {/* ── HERO DO PRODUTO ── */}
            <section className="section-py relative overflow-hidden bg-brand-darker noise-overlay">
                {/* Glow accent color */}
                <div
                    className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-[160px] pointer-events-none"
                    style={{ background: `${product.accentColor}18` }}
                />
                <div className="absolute inset-0 bg-gradient-brand opacity-80" />

                <Container className="relative z-10">
                    {/* Breadcrumb */}
                    <nav className="flex items-center gap-2 text-sm text-white/40 mb-10">
                        <Link to="/" className="hover:text-white transition-colors">Home</Link>
                        <span>/</span>
                        <Link to="/produtos" className="hover:text-white transition-colors">Produtos</Link>
                        <span>/</span>
                        <span className="text-white/70">{product.name}</span>
                    </nav>

                    <div className="grid lg:grid-cols-2 gap-16 items-center">

                        {/* Visual */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.7, rotate: -10 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                            className="flex items-center justify-center relative"
                        >
                            <div
                                className="absolute w-72 h-72 rounded-full blur-[80px] opacity-30"
                                style={{ background: product.accentColor }}
                            />
                            <motion.div
                                animate={{ y: [0, -16, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                                className="relative z-10 text-center"
                            >
                                <div className="text-[200px] leading-none drop-shadow-[0_0_80px_rgba(255,255,255,0.2)] select-none">
                                    {product.emoji}
                                </div>
                                <div
                                    className="font-display text-2xl tracking-widest mt-4"
                                    style={{ color: product.accentColor }}
                                >
                                    {product.volume}ml
                                </div>
                            </motion.div>
                        </motion.div>

                        {/* Info */}
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.9, delay: 0.2 }}
                            className="space-y-8"
                        >
                            {/* Categoria badge */}
                            <span
                                className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest"
                                style={{ background: `${product.accentColor}22`, color: product.accentColor, border: `1px solid ${product.accentColor}44` }}
                            >
                                {product.category}
                            </span>

                            <div>
                                <h1 className="font-display text-5xl md:text-6xl text-white leading-none mb-3">
                                    {product.name}
                                </h1>
                                <p className="text-white/50 text-xl">{product.tagline}</p>
                            </div>

                            <p className="text-white/70 text-base leading-relaxed">{product.description}</p>

                            {/* Sabores */}
                            <div className="space-y-3">
                                <h3 className="text-white/40 text-xs uppercase tracking-widest font-bold">Sabores disponíveis</h3>
                                <div className="flex flex-wrap gap-2">
                                    {product.flavors.map((f) => (
                                        <span
                                            key={f}
                                            className="px-4 py-1.5 rounded-full text-sm font-semibold"
                                            style={{ background: `${product.accentColor}18`, color: product.accentColor, border: `1px solid ${product.accentColor}33` }}
                                        >
                                            {f}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Highlights */}
                            <div className="space-y-3">
                                <h3 className="text-white/40 text-xs uppercase tracking-widest font-bold">Diferenciais</h3>
                                <ul className="space-y-2">
                                    {product.highlights.map((h) => (
                                        <li key={h} className="flex items-center gap-3 text-white/70">
                                            <span className="text-lg" style={{ color: product.accentColor }}>✓</span>
                                            <span>{h}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* CTA */}
                            <div className="flex flex-wrap gap-4">
                                <Link to="/representante">
                                    <Button variant="primary" size="lg" rightIcon={<span>→</span>}>
                                        Quero Distribuir
                                    </Button>
                                </Link>
                                <Link to="/contato">
                                    <Button variant="ghost" size="lg">
                                        Falar com Vendas
                                    </Button>
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </Container>
            </section>

            {/* ── PRODUTOS RELACIONADOS ── */}
            {relatedProducts.length > 0 && (
                <section className="section-py bg-brand-dark">
                    <Container>
                        <h2 className="font-display text-3xl text-white mb-10">
                            Outros <span className="text-gradient-yellow">{product.category}s</span>
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {relatedProducts.map((p, i) => (
                                <motion.div
                                    key={p.slug}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1, duration: 0.6 }}
                                    whileHover={{ y: -6 }}
                                >
                                    <Link to={`/produtos/${p.slug}`} className="block glass-card rounded-2xl p-6 border border-white/5 hover:border-brand-yellow/30 transition-all duration-300 space-y-3">
                                        <div className="text-4xl">{p.emoji}</div>
                                        <div className="font-display text-xl text-white">{p.name}</div>
                                        <div className="text-white/40 text-sm">{p.tagline}</div>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </Container>
                </section>
            )}
        </main>
    )
}
