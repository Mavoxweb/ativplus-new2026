import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Container } from '../components/ui/Container'
import { SectionTitle } from '../components/ui/SectionTitle'

const TIMELINE = [
    { year: '2015', title: 'Fundação', desc: 'ATIVPLUS é fundada em São Paulo com uma pequena linha de energéticos artesanais.' },
    { year: '2017', title: 'Expansão', desc: 'Primeira planta industrial própria. Capacidade de 500 mil unidades/mês.' },
    { year: '2019', title: 'Novos Produtos', desc: 'Lançamento da linha de refrigerantes e isotônicos ATIVPLUS.' },
    { year: '2021', title: 'Nacional', desc: 'Cobertura em todos os estados do Brasil com rede de distribuidores parceiros.' },
    { year: '2023', title: 'Premium', desc: 'Linha premium Water+ e Ice Tea lançadas. Mais de 500 distribuidores ativos.' },
    { year: '2025', title: 'Futuro', desc: 'Expansão internacional e novos sabores em desenvolvimento para 2026.' },
]

const VALUES = [
    { icon: '🎯', title: 'Missão', text: 'Fabricar bebidas premium acessíveis que energizem e hidratem o Brasil, com qualidade, inovação e responsabilidade.' },
    { icon: '🔭', title: 'Visão', text: 'Ser a maior fabricante de bebidas premium do Brasil até 2030, reconhecida pela qualidade e pelo apoio a distribuidores.' },
    { icon: '💎', title: 'Valores', text: 'Qualidade sem compromisso. Inovação constante. Parceria verdadeira. Responsabilidade com o consumidor e o planeta.' },
]

/**
 * Página Quem Somos — história, timeline, missão/visão/valores.
 */
export default function AboutPage() {
    useEffect(() => {
        document.title = 'Quem Somos | ATIVPLUS'
    }, [])

    return (
        <main className="pt-20">

            {/* ── HERO ── */}
            <section className="section-py relative overflow-hidden bg-gradient-brand noise-overlay">
                <div className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full bg-brand-yellow/10 blur-[140px] pointer-events-none" />
                <Container className="relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9 }}
                        className="max-w-3xl"
                    >
                        <span className="inline-block mb-6 px-4 py-1.5 rounded-full bg-brand-yellow/15 border border-brand-yellow/30 text-brand-yellow text-xs font-bold tracking-[0.18em] uppercase">
                            Nossa História
                        </span>
                        <h1 className="font-display text-6xl md:text-7xl lg:text-8xl text-white leading-none mb-8">
                            QUEM SOMOS
                        </h1>
                        <p className="text-white/60 text-xl leading-relaxed max-w-2xl">
                            Somos uma fábrica de bebidas movida pela paixão em criar produtos que
                            façam diferença real na vida das pessoas. Do laboratório à prateleira,
                            cada detalhe importa.
                        </p>
                    </motion.div>
                </Container>
            </section>

            {/* ── MISSÃO / VISÃO / VALORES ── */}
            <section className="section-py bg-brand-dark">
                <Container>
                    <SectionTitle
                        pretitle="Nossa Essência"
                        title="Missão, Visão e VALORES"
                        highlight="VALORES"
                        center
                        className="mb-14"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {VALUES.map((v, i) => (
                            <motion.div
                                key={v.title}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15, duration: 0.7 }}
                                className="glass-card rounded-3xl p-8 space-y-4 border border-white/5 hover:border-brand-yellow/30 transition-all duration-300 text-center"
                            >
                                <span className="text-5xl">{v.icon}</span>
                                <h3 className="font-display text-2xl text-brand-yellow">{v.title}</h3>
                                <p className="text-white/60 leading-relaxed">{v.text}</p>
                            </motion.div>
                        ))}
                    </div>
                </Container>
            </section>

            {/* ── TIMELINE ── */}
            <section className="section-py bg-brand-darker relative overflow-hidden">
                <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-brand-yellow/60 via-brand-yellow/30 to-transparent pointer-events-none" />
                <Container>
                    <SectionTitle
                        pretitle="Nossa Trajetória"
                        title="Uma Jornada de CRESCIMENTO"
                        highlight="CRESCIMENTO"
                        center
                        className="mb-16"
                    />
                    <div className="space-y-10 relative">
                        {TIMELINE.map((item, i) => (
                            <motion.div
                                key={item.year}
                                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: '-60px' }}
                                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                                className={`flex items-center gap-8 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} max-w-2xl ${i % 2 === 0 ? 'mr-auto' : 'ml-auto'}`}
                            >
                                <div className="glass-card rounded-2xl p-6 flex-1 border border-white/5 hover:border-brand-yellow/30 transition-all duration-300">
                                    <div className="text-brand-yellow font-display text-3xl mb-2">{item.year}</div>
                                    <h3 className="text-white font-bold text-lg mb-1">{item.title}</h3>
                                    <p className="text-white/50 text-sm">{item.desc}</p>
                                </div>
                                {/* Dot */}
                                <div className="shrink-0 w-5 h-5 rounded-full bg-brand-yellow shadow-glow-yellow border-2 border-brand-dark" />
                            </motion.div>
                        ))}
                    </div>
                </Container>
            </section>

            {/* ── ESTRUTURA INDUSTRIAL ── */}
            <section className="section-py bg-brand-dark">
                <Container>
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <SectionTitle
                            pretitle="Infraestrutura"
                            title="Escala INDUSTRIAL com Alma Artesanal"
                            highlight="INDUSTRIAL"
                            subtitle="Combinamos tecnologia de ponta com o cuidado artesanal que diferencia nossos produtos no mercado."
                        />
                        <div className="grid grid-cols-2 gap-5">
                            {[
                                { value: '50.000m²', label: 'Área de produção' },
                                { value: '12', label: 'Linhas de envase' },
                                { value: '3M/mês', label: 'Capacidade de unid.' },
                                { value: '200+', label: 'Colaboradores' },
                            ].map(({ value, label }, i) => (
                                <motion.div
                                    key={label}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1, duration: 0.5 }}
                                    className="glass-card rounded-2xl p-6 text-center border border-white/5"
                                >
                                    <div className="font-display text-3xl text-brand-yellow mb-1">{value}</div>
                                    <div className="text-white/50 text-xs uppercase tracking-widest">{label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </Container>
            </section>
        </main>
    )
}
