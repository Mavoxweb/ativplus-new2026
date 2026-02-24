import { Link } from 'react-router-dom'

const FOOTER_LINKS = {
    'Empresa': [
        { to: '/quem-somos', label: 'Quem Somos' },
        { to: '/produtos', label: 'Nossos Produtos' },
        { to: '/representante', label: 'Seja Representante' },
        { to: '/contato', label: 'Contato' },
    ],
    'Produtos': [
        { to: '/produtos?cat=Energético', label: 'Energéticos' },
        { to: '/produtos?cat=Refrigerante', label: 'Refrigerantes' },
        { to: '/produtos?cat=Isotônico', label: 'Isotônicos' },
        { to: '/produtos?cat=Água Saborizada', label: 'Água Saborizada' },
        { to: '/produtos?cat=Chá Gelado', label: 'Chá Gelado' },
    ],
    'Contato': [
        { to: 'tel:+558000000000', label: '0800 000 0000' },
        { to: 'mailto:contato@ativplus.com.br', label: 'contato@ativplus.com.br' },
        { to: '#', label: 'São Paulo – SP, Brasil' },
    ],
}

const SOCIAL = [
    { href: 'https://instagram.com', label: 'Instagram', icon: '📸' },
    { href: 'https://facebook.com', label: 'Facebook', icon: '👤' },
    { href: 'https://youtube.com', label: 'YouTube', icon: '▶️' },
    { href: 'https://linkedin.com', label: 'LinkedIn', icon: '💼' },
]

/**
 * Footer estruturado com links, redes sociais e copyright.
 */
export function Footer() {
    return (
        <footer className="bg-brand-darker border-t border-white/10 relative overflow-hidden">
            {/* Stripe decorativa */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-yellow" />

            <div className="container-site py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">

                    {/* ── Brand col ── */}
                    <div className="lg:col-span-2 space-y-5">
                        <Link to="/" className="flex items-center gap-2 group w-fit">
                            <svg width="36" height="36" viewBox="0 0 38 38" fill="none">
                                <rect width="38" height="38" rx="10" fill="#F5C518" />
                                <path d="M10 28L19 10L28 28H22L19 22L16 28H10Z" fill="#0A0D14" />
                                <circle cx="30" cy="10" r="4" fill="#E01E27" />
                            </svg>
                            <span className="font-display text-2xl tracking-widest text-white">
                                ATIV<span className="text-brand-yellow">PLUS</span>
                            </span>
                        </Link>
                        <p className="text-white/50 text-sm leading-relaxed max-w-xs">
                            Fabricamos energia, sabor e inovação. ATIVPLUS é sinônimo de
                            bebidas premium para quem exige o melhor.
                        </p>
                        {/* Redes Sociais */}
                        <div className="flex gap-3">
                            {SOCIAL.map(({ href, label, icon }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-lg hover:border-brand-yellow/50 hover:shadow-glow-yellow transition-all duration-200"
                                >
                                    {icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* ── Links cols ── */}
                    {Object.entries(FOOTER_LINKS).map(([group, links]) => (
                        <div key={group} className="space-y-4">
                            <h4 className="text-brand-yellow font-bold text-sm tracking-widest uppercase">
                                {group}
                            </h4>
                            <ul className="space-y-2.5">
                                {links.map(({ to, label }) => (
                                    <li key={label}>
                                        <Link
                                            to={to}
                                            className="text-white/50 text-sm hover:text-white transition-colors duration-200"
                                        >
                                            {label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* ── Bottom bar ── */}
                <div className="mt-16 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-white/30 text-xs">
                        © {new Date().getFullYear()} ATIVPLUS Bebidas. Todos os direitos reservados.
                    </p>
                    <div className="flex gap-6 text-xs text-white/30">
                        <Link to="#" className="hover:text-white/60 transition-colors">Política de Privacidade</Link>
                        <Link to="#" className="hover:text-white/60 transition-colors">Termos de Uso</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
