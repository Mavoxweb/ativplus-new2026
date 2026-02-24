import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Container } from '../ui/Container'
import { Button } from '../ui/Button'

const BENEFITS = [
    { icon: '💰', title: 'Margens Atrativas', desc: 'Tabelas de preço competitivas com margens reais de lucro para o seu negócio crescer.' },
    { icon: '🚚', title: 'Logística Eficiente', desc: 'Entrega rápida e pontual em todo o Brasil. Do pedido à prateleira sem burocracia.' },
    { icon: '📞', title: 'Suporte Dedicado', desc: 'Time de vendas e suporte exclusivo para representantes. Você nunca fica sozinho.' },
    { icon: '📈', title: 'Material Mkt Incluso', desc: 'Artes, faixa, display e materiais de PDV inclusos para alavancar suas vendas.' },
]

/**
 * CTA Section para Representantes na Home.
 */
export function RepresentativesCTA() {
    return (
        <section className="section-py relative overflow-hidden bg-brand-dark">

            {/* Background com glow duplo */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/20 via-brand-dark to-brand-red/10" />
            <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-brand-yellow/8 blur-[130px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-brand-red/8 blur-[100px] pointer-events-none" />

            {/* Stripe */}
            <div className="absolute inset-0 stripe-animated opacity-30 pointer-events-none" />

            <Container className="relative z-10">

                {/* Headline da seção */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-16 space-y-5"
                >
                    <span className="inline-block px-4 py-1.5 rounded-full bg-brand-yellow/15 border border-brand-yellow/30 text-brand-yellow text-xs font-bold tracking-[0.18em] uppercase">
                        Seja um Parceiro
                    </span>
                    <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-white leading-none">
                        CRESÇA COM A <span className="text-gradient-yellow">ATIVPLUS</span>
                    </h2>
                    <p className="text-white/60 text-xl max-w-2xl mx-auto leading-relaxed">
                        Junte-se à nossa rede de distribuidores e represente uma das marcas
                        mais energéticas do mercado brasileiro.
                    </p>
                </motion.div>

                {/* Benefits grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
                    {BENEFITS.map((b, i) => (
                        <motion.div
                            key={b.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.6 }}
                            whileHover={{ y: -6 }}
                            className="glass-card rounded-2xl p-6 space-y-3 border border-white/5 hover:border-brand-yellow/30 text-center transition-all duration-300"
                        >
                            <span className="text-4xl">{b.icon}</span>
                            <h3 className="font-bold text-white text-base">{b.title}</h3>
                            <p className="text-white/50 text-sm leading-relaxed">{b.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* CTA principal */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative glass-card rounded-3xl p-10 md:p-16 text-center border border-brand-yellow/20 shadow-glow-yellow"
                >
                    {/* Fundo interno */}
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-yellow/5 to-brand-blue/10" />

                    <div className="relative z-10 space-y-8">
                        <div className="space-y-4">
                            <p className="text-brand-yellow font-bold tracking-widest uppercase text-sm">
                                Oportunidade de Negócio
                            </p>
                            <h3 className="font-display text-4xl md:text-5xl text-white">
                                PRONTO PARA DAR O <span className="text-gradient-yellow">PRÓXIMO PASSO?</span>
                            </h3>
                            <p className="text-white/60 text-lg max-w-xl mx-auto">
                                Preencha o formulário de cadastro e nossa equipe comercial
                                entrará em contato em até 24 horas.
                            </p>
                        </div>

                        <div className="flex flex-wrap justify-center gap-4">
                            <Link to="/representante">
                                <Button variant="primary" size="xl" rightIcon={<span>🚀</span>}>
                                    Quero Ser Representante
                                </Button>
                            </Link>
                            <Link to="/contato">
                                <Button variant="ghost" size="xl">
                                    Falar com Vendas
                                </Button>
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </Container>
        </section>
    )
}
