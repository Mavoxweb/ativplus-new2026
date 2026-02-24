import { motion } from 'framer-motion'

interface SectionTitleProps {
    /** Pré-título em destaque colorido (tag pequena) */
    pretitle?: string
    /** Título principal */
    title: string
    /** Parte do título em destaque (gradiente amarelo) */
    highlight?: string
    /** Subtítulo/descrição */
    subtitle?: string
    /** Centraliza o texto */
    center?: boolean
    /** Classe adicional */
    className?: string
}

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.12 },
    },
}

const itemVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

/**
 * Título de seção padrão com animação de entrada.
 * Aceita um destaque colorido inline (gradiente amarelo).
 */
export function SectionTitle({
    pretitle,
    title,
    highlight,
    subtitle,
    center = false,
    className = '',
}: SectionTitleProps) {
    // Divide o título ao redor do highlight (se houver)
    const renderTitle = () => {
        if (!highlight) return <>{title}</>
        const parts = title.split(highlight)
        return (
            <>
                {parts[0]}
                <span className="text-gradient-yellow">{highlight}</span>
                {parts[1]}
            </>
        )
    }

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className={['space-y-4', center ? 'text-center' : '', className].join(' ')}
        >
            {pretitle && (
                <motion.span
                    variants={itemVariants}
                    className="inline-block px-4 py-1.5 rounded-full bg-brand-yellow/15 border border-brand-yellow/30 text-brand-yellow text-xs font-bold tracking-[0.18em] uppercase"
                >
                    {pretitle}
                </motion.span>
            )}

            <motion.h2
                variants={itemVariants}
                className="font-display text-4xl md:text-5xl lg:text-6xl leading-none tracking-wide text-white"
            >
                {renderTitle()}
            </motion.h2>

            {subtitle && (
                <motion.p
                    variants={itemVariants}
                    className="text-brand-offWhite/60 text-lg md:text-xl max-w-2xl leading-relaxed"
                    style={center ? { margin: '0 auto' } : {}}
                >
                    {subtitle}
                </motion.p>
            )}
        </motion.div>
    )
}
