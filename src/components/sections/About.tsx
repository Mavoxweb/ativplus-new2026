import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { SectionTitle } from '../ui/SectionTitle'
import { Container } from '../ui/Container'
import { Button } from '../ui/Button'

const PILLARS = [
    {
        icon: '🏭',
        title: 'Estrutura Industrial',
        description:
            'Planta industrial de última geração com capacidade para milhões de latas por mês. Tecnologia e escala em um só lugar.',
    },
    {
        icon: '🔬',
        title: 'P&D Próprio',
        description:
            'Laboratório interno de pesquisa e desenvolvimento. Cada fórmula é criada e aprovada por especialistas em nutrição e sabor.',
    },
    {
        icon: '🏆',
        title: 'Qualidade Certificada',
        description:
            'Certificações nacionais e internacionais que garantem a consistência e a segurança de cada bebida em cada lote.',
    },
    {
        icon: '🌎',
        title: 'Cobertura Nacional',
        description:
            'Rede logística que alcança todos os estados do Brasil. Da fábrica ao ponto de venda com agilidade e eficiência.',
    },
]

const cardVars = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    }),
}

/**
 * Seção institucional resumida para a Home.
 * Conta um pouco da história e exibe os 4 pilares.
 */
export function About() {
    return (
        <section className="section-py bg-brand-dark relative overflow-hidden">
            {/* Glow decorativo */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-brand-blueMid/8 blur-[120px] pointer-events-none" />

            <Container>
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Texto */}
                    <div className="space-y-8">
                        <SectionTitle
                            pretitle="Nossa história"
                            title="Feitos para IMPULSIONAR o Brasil"
                            highlight="IMPULSIONAR"
                            subtitle="Nascemos de uma paixão por bebidas de alta performance e pela crença de que o Brasil merece produtos à altura dos melhores do mundo."
                        />

                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3, duration: 0.7 }}
                            className="space-y-5 text-white/60 leading-relaxed"
                        >
                            <p>
                                A ATIVPLUS foi fundada com uma missão clara: democratizar o acesso a
                                bebidas premium no Brasil, sem abrir mão de qualidade, sabor ou performance.
                            </p>
                            <p>
                                Com uma estrutura industrial moderna e um time apaixonado, entregamos
                                energia, sabor e inovação em cada lata, garrafa e rótulo que fabricamos.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5, duration: 0.6 }}
                        >
                            <Link to="/quem-somos">
                                <Button variant="outline" size="md" rightIcon={<span>→</span>}>
                                    Nossa História Completa
                                </Button>
                            </Link>
                        </motion.div>
                    </div>

                    {/* Pilares */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {PILLARS.map((p, i) => (
                            <motion.div
                                key={p.title}
                                custom={i}
                                variants={cardVars}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: '-60px' }}
                                whileHover={{ scale: 1.03, y: -4 }}
                                className="glass-card rounded-2xl p-6 space-y-3 border border-white/5 hover:border-brand-yellow/30 transition-all duration-300 cursor-default"
                            >
                                <span className="text-3xl">{p.icon}</span>
                                <h3 className="font-bold text-white text-base">{p.title}</h3>
                                <p className="text-white/50 text-sm leading-relaxed">{p.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    )
}
