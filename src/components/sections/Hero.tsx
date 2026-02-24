import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'

/** Partícula decorativa flutuante */
function Particle({ style }: { style: React.CSSProperties }) {
    return (
        <motion.div
            className="absolute rounded-full pointer-events-none"
            style={style}
            animate={{ y: [0, -20, 0], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 4 + Math.random() * 3, repeat: Infinity, ease: 'easeInOut' }}
        />
    )
}

const PARTICLES = [
    { width: 6, height: 6, top: '15%', left: '8%', background: '#F5C518', opacity: 0.6 },
    { width: 10, height: 10, top: '70%', left: '5%', background: '#2563EB', opacity: 0.4 },
    { width: 4, height: 4, top: '40%', right: '6%', background: '#E01E27', opacity: 0.5 },
    { width: 8, height: 8, top: '85%', right: '12%', background: '#F5C518', opacity: 0.3 },
    { width: 6, height: 6, top: '25%', right: '20%', background: '#2563EB', opacity: 0.5 },
]

const containerVars = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
}
const itemVars = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

/**
 * Hero Section — entrada principal do site ATIVPLUS.
 * Fundo em gradiente escuro com blur, partículas animadas,
 * headline impactante e duas CTAs.
 */
export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center overflow-hidden bg-brand-darker noise-overlay">

            {/* ── Fundos decorativos ── */}
            <div className="absolute inset-0 bg-gradient-brand opacity-90" />

            {/* Glow amarelo superior esq */}
            <div className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full bg-brand-yellow/10 blur-[120px] pointer-events-none" />
            {/* Glow azul inferior dir */}
            <div className="absolute -bottom-32 -right-32 w-[700px] h-[700px] rounded-full bg-brand-blueMid/15 blur-[140px] pointer-events-none" />
            {/* Glow vermelho centro */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-brand-red/5 blur-[100px] pointer-events-none" />

            {/* Stripe diagonal */}
            <div className="absolute inset-0 stripe-animated opacity-60 pointer-events-none" />

            {/* Partículas */}
            {PARTICLES.map((p, i) => <Particle key={i} style={p} />)}

            {/* ── Conteúdo ── */}
            <div className="container-site relative z-10 pt-32 pb-20">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Texto */}
                    <motion.div
                        variants={containerVars}
                        initial="hidden"
                        animate="visible"
                        className="space-y-8"
                    >
                        {/* Tag */}
                        <motion.div variants={itemVars}>
                            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-yellow/15 border border-brand-yellow/30 text-brand-yellow text-xs font-bold tracking-[0.2em] uppercase">
                                <span className="w-2 h-2 rounded-full bg-brand-yellow animate-pulse-slow" />
                                Fábrica de Bebidas Premium
                            </span>
                        </motion.div>

                        {/* Headline */}
                        <motion.h1
                            variants={itemVars}
                            className="font-display text-6xl sm:text-7xl lg:text-8xl xl:text-9xl leading-none tracking-wide"
                        >
                            <span className="block text-white">ENERGIA</span>
                            <span className="block text-gradient-yellow">SEM</span>
                            <span className="block text-white">LIMITES</span>
                        </motion.h1>

                        {/* Sub */}
                        <motion.p variants={itemVars} className="text-white/60 text-lg md:text-xl max-w-lg leading-relaxed">
                            Do chão de fábrica às prateleiras do Brasil. A ATIVPLUS fabrica
                            energéticos, refrigerantes e bebidas premium com qualidade industrial
                            e sabor incomparável.
                        </motion.p>

                        {/* CTAs */}
                        <motion.div variants={itemVars} className="flex flex-wrap gap-4">
                            <Link to="/representante">
                                <Button variant="primary" size="lg" rightIcon={<span>→</span>}>
                                    Seja um Distribuidor
                                </Button>
                            </Link>
                            <Link to="/produtos">
                                <Button variant="outline" size="lg">
                                    Ver Produtos
                                </Button>
                            </Link>
                        </motion.div>

                        {/* Stats */}
                        <motion.div variants={itemVars} className="flex flex-wrap gap-8 pt-4">
                            {[
                                { value: '8+', label: 'Produtos' },
                                { value: '500+', label: 'Distribuidores' },
                                { value: '5', label: 'Categorias' },
                                { value: '100%', label: 'Nacional' },
                            ].map(({ value, label }) => (
                                <div key={label} className="space-y-1">
                                    <div className="font-display text-3xl text-brand-yellow tracking-wide">{value}</div>
                                    <div className="text-white/40 text-xs font-semibold uppercase tracking-wider">{label}</div>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Visual / Arte do produto */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                        className="hidden lg:flex items-center justify-center relative"
                    >
                        {/* Glow ring */}
                        <div className="absolute w-80 h-80 rounded-full border border-brand-yellow/20 animate-pulse-slow" />
                        <div className="absolute w-[420px] h-[420px] rounded-full border border-brand-yellow/10" />

                        {/* Emoji arts como placeholder visual */}
                        <motion.div
                            animate={{ y: [0, -16, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                            className="relative z-10 text-center"
                        >
                            <div className="text-[180px] leading-none drop-shadow-[0_0_60px_rgba(245,197,24,0.5)] select-none">
                                ⚡
                            </div>
                            <div className="font-display text-4xl text-brand-yellow tracking-widest mt-4">
                                ATIVPLUS
                            </div>
                            <div className="text-white/40 text-sm tracking-widest uppercase mt-2">
                                Energy · Refresh · Premium
                            </div>
                        </motion.div>

                        {/* Cards flutuantes laterais */}
                        {[
                            { icon: '🔥', label: 'Energia', top: '10%', right: '-5%', delay: 0 },
                            { icon: '💧', label: 'Hidratação', bottom: '20%', right: '-5%', delay: 0.5 },
                            { icon: '⚡', label: 'Power', top: '40%', left: '-8%', delay: 1 },
                        ].map(({ icon, label, delay, ...pos }) => (
                            <motion.div
                                key={label}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.8 + delay, duration: 0.5, type: 'spring' }}
                                style={{ position: 'absolute', ...pos }}
                                className="glass-card rounded-2xl px-4 py-3 flex items-center gap-2 border-glow-yellow"
                            >
                                <span className="text-2xl">{icon}</span>
                                <span className="text-white font-bold text-sm">{label}</span>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Seta scroll indicator */}
            <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
            >
                <span className="text-xs tracking-widest uppercase">Scroll</span>
                <div className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent" />
            </motion.div>
        </section>
    )
}
