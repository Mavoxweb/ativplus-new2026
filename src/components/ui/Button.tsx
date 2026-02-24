import { motion } from 'framer-motion'
import type { ReactNode, ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost'
type Size = 'sm' | 'md' | 'lg' | 'xl'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: Variant
    size?: Size
    children: ReactNode
    /** Ícone opcional à esquerda */
    leftIcon?: ReactNode
    /** Ícone opcional à direita */
    rightIcon?: ReactNode
    /** Largura total do container */
    fullWidth?: boolean
}

const variantClasses: Record<Variant, string> = {
    primary:
        'bg-gradient-yellow text-brand-dark font-bold shadow-glow-yellow hover:shadow-[0_0_40px_rgba(245,197,24,0.6)] border border-brand-yellow',
    secondary:
        'bg-brand-blueMid text-white font-bold shadow-glow-blue hover:bg-brand-blueLight border border-brand-blueLight',
    outline:
        'bg-transparent text-brand-yellow font-bold border-2 border-brand-yellow hover:bg-brand-yellow hover:text-brand-dark',
    ghost:
        'bg-transparent text-brand-offWhite font-semibold hover:bg-white/10 border border-white/10',
}

const sizeClasses: Record<Size, string> = {
    sm: 'px-4 py-2 text-sm rounded-lg gap-1.5',
    md: 'px-6 py-3 text-base rounded-xl gap-2',
    lg: 'px-8 py-4 text-lg rounded-xl gap-2.5',
    xl: 'px-10 py-5 text-xl rounded-2xl gap-3',
}

/**
 * Botão reutilizável do design system ATIVPLUS.
 * Suporta 4 variantes, 4 tamanhos e ícones laterais.
 */
export function Button({
    variant = 'primary',
    size = 'md',
    children,
    leftIcon,
    rightIcon,
    fullWidth = false,
    className = '',
    type = 'button',
    disabled,
    onClick,
    ...rest
}: ButtonProps) {
    const classes = [
        'inline-flex items-center justify-center',
        'cursor-pointer select-none transition-all duration-200',
        'tracking-wide uppercase',
        variantClasses[variant],
        sizeClasses[size],
        fullWidth ? 'w-full' : '',
        disabled ? 'opacity-60 cursor-not-allowed pointer-events-none' : '',
        className,
    ]
        .filter(Boolean)
        .join(' ')

    return (
        <motion.button
            whileHover={disabled ? {} : { scale: 1.04 }}
            whileTap={disabled ? {} : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            className={classes}
            type={type}
            disabled={disabled}
            onClick={onClick as React.MouseEventHandler<HTMLButtonElement>}
            aria-disabled={disabled}
            // Resto das props HTML nativas (sem duplicar as já extraídas)
            {...(rest as Record<string, unknown>)}
        >
            {leftIcon && <span className="shrink-0">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="shrink-0">{rightIcon}</span>}
        </motion.button>
    )
}
