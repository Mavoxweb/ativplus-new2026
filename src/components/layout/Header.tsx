import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrolled } from '../../hooks/useScrolled'
import { Button } from '../ui/Button'

const NAV_LINKS = [
    { to: '/', label: 'Home', end: true },
    { to: '/quem-somos', label: 'Quem Somos', end: false },
    { to: '/produtos', label: 'Produtos', end: false },
    { to: '/representante', label: 'Seja Representante', end: false },
    { to: '/contato', label: 'Contato', end: false },
]

/**
 * Navbar fixa com efeito glassmorphism ao rolar,
 * menu mobile animado e CTA de distribuidor.
 */
export function Header() {
    const scrolled = useScrolled(60)
    const [open, setOpen] = useState(false)
    const { pathname } = useLocation()

    // Fecha o menu mobile ao mudar de rota
    const handleNav = () => setOpen(false)

    return (
        <header
            className={[
                'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
                scrolled
                    ? 'glass-card border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
                    : 'bg-transparent border-b border-transparent',
            ].join(' ')}
        >
            <div className="container-site flex items-center justify-between h-16 md:h-20">

                {/* ── Logo ── */}
                <Link to="/" className="flex items-center gap-2 group" onClick={handleNav}>
                    <div className="flex items-center gap-2">
                        {/* SVG Logo inline */}
                        <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="38" height="38" rx="10" fill="#F5C518" />
                            <path d="M10 28L19 10L28 28H22L19 22L16 28H10Z" fill="#0A0D14" />
                            <circle cx="30" cy="10" r="4" fill="#E01E27" />
                        </svg>
                        <span className="font-display text-2xl tracking-widest text-white group-hover:text-brand-yellow transition-colors">
                            ATIV<span className="text-brand-yellow">PLUS</span>
                        </span>
                    </div>
                </Link>

                {/* ── Desktop nav ── */}
                <nav className="hidden md:flex items-center gap-1">
                    {NAV_LINKS.map(({ to, label, end }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={end}
                            className={({ isActive }) =>
                                [
                                    'relative px-4 py-2 text-sm font-semibold tracking-wide transition-colors duration-200 rounded-lg',
                                    isActive
                                        ? 'text-brand-yellow'
                                        : 'text-white/70 hover:text-white hover:bg-white/5',
                                ].join(' ')
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    {label}
                                    {isActive && (
                                        <motion.div
                                            layoutId="nav-indicator"
                                            className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-4 bg-brand-yellow rounded-full"
                                        />
                                    )}
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>

                {/* ── CTA desktop ── */}
                <div className="hidden md:block">
                    <Button
                        variant="primary"
                        size="sm"
                        onClick={() => { window.location.href = '/representante' }}
                    >
                        Seja Distribuidor
                    </Button>
                </div>

                {/* ── Hamburger mobile ── */}
                <button
                    className="md:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-white/10 transition"
                    aria-label="Abrir menu"
                    onClick={() => setOpen((v) => !v)}
                >
                    <motion.span
                        animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                        className="block w-6 h-0.5 bg-white rounded-full origin-center transition-all"
                    />
                    <motion.span
                        animate={open ? { opacity: 0, x: -8 } : { opacity: 1, x: 0 }}
                        className="block w-6 h-0.5 bg-white rounded-full"
                    />
                    <motion.span
                        animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                        className="block w-6 h-0.5 bg-white rounded-full origin-center transition-all"
                    />
                </button>
            </div>

            {/* ── Mobile drawer ── */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        key="mobile-menu"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="md:hidden overflow-hidden glass-card border-t border-white/10"
                    >
                        <nav className="container-site py-6 flex flex-col gap-2">
                            {NAV_LINKS.map(({ to, label, end }) => (
                                <NavLink
                                    key={to}
                                    to={to}
                                    end={end}
                                    onClick={handleNav}
                                    className={({ isActive }) =>
                                        [
                                            'px-4 py-3 rounded-xl text-base font-semibold transition-all',
                                            isActive
                                                ? 'bg-brand-yellow/15 text-brand-yellow border border-brand-yellow/30'
                                                : 'text-white/70 hover:text-white hover:bg-white/5',
                                        ].join(' ')
                                    }
                                >
                                    {label}
                                </NavLink>
                            ))}
                            <div className="pt-4">
                                <Button variant="primary" size="md" fullWidth onClick={() => { window.location.href = '/representante' }}>
                                    Seja Distribuidor
                                </Button>
                            </div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}
