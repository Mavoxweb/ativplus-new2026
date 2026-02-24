import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

/**
 * Página 404 — Not Found.
 */
export default function NotFoundPage() {
    return (
        <main className="min-h-screen flex items-center justify-center bg-brand-dark relative overflow-hidden">
            {/* Glows */}
            <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-brand-yellow/8 blur-[140px] pointer-events-none" />
            <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-brand-red/8 blur-[120px] pointer-events-none" />

            <div className="relative z-10 text-center space-y-8 px-4">
                <motion.div
                    animate={{ y: [0, -16, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className="text-[8rem] leading-none select-none"
                >
                    ⚡
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="font-display text-8xl md:text-[180px] text-gradient-yellow leading-none"
                >
                    404
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.7 }}
                    className="space-y-4"
                >
                    <h2 className="font-display text-3xl text-white">PÁGINA NÃO ENCONTRADA</h2>
                    <p className="text-white/50 max-w-md mx-auto">
                        Parece que essa página saiu para comprar ATIVPLUS e não voltou.
                        Mas não se preocupe, você pode voltar para o início.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="flex flex-wrap justify-center gap-4"
                >
                    <Link
                        to="/"
                        className="px-8 py-4 rounded-xl bg-gradient-yellow text-brand-dark font-bold text-lg uppercase tracking-widest shadow-glow-yellow hover:shadow-[0_0_40px_rgba(245,197,24,0.6)] transition-all duration-300"
                    >
                        Voltar ao Início
                    </Link>
                    <Link
                        to="/produtos"
                        className="px-8 py-4 rounded-xl glass-card text-white font-bold text-lg uppercase tracking-widest border border-white/10 hover:border-brand-yellow/40 transition-all duration-300"
                    >
                        Ver Produtos
                    </Link>
                </motion.div>
            </div>
        </main>
    )
}
