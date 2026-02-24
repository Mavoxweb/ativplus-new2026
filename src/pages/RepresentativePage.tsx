import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Container } from '../components/ui/Container'
import { SectionTitle } from '../components/ui/SectionTitle'
import { Button } from '../components/ui/Button'

const BENEFITS = [
    { icon: '💰', title: 'Margens Atrativas', desc: 'Tabelas de preço especiais para representantes com margens significativas acima do mercado.' },
    { icon: '🚚', title: 'Logística Completa', desc: 'Suporte logístico com entrega em todo o Brasil. Pedido mínimo flexível para começar.' },
    { icon: '📢', title: 'Material de Marketing', desc: 'Todo o material de PDV, campanhas e arte digital fornecidos pela ATIVPLUS gratuitamente.' },
    { icon: '📞', title: 'Suporte Dedicado', desc: 'Gerente de conta exclusivo para acompanhar o crescimento do seu negócio.' },
    { icon: '📈', title: 'Treinamento Incluso', desc: 'Treinamento completo sobre os produtos, estratégias de venda e gestão do território.' },
    { icon: '🏆', title: 'Programa de Incentivos', desc: 'Bônus por performance, viagens e prêmios para os melhores distribuidores.' },
]

type FormState = 'idle' | 'loading' | 'success'

/**
 * Página Seja um Representante — benefícios + formulário de cadastro.
 */
export default function RepresentativePage() {
    const [state, setState] = useState<FormState>('idle')
    const [form, setForm] = useState({
        name: '', company: '', email: '', phone: '', city: '', state: '', message: '',
    })

    useEffect(() => {
        document.title = 'Seja um Representante | ATIVPLUS'
    }, [])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setState('loading')
        await new Promise((r) => setTimeout(r, 1800))
        setState('success')
    }

    const inputClass =
        'w-full bg-brand-gray/50 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/30 text-sm focus:outline-none focus:border-brand-yellow/60 focus:ring-1 focus:ring-brand-yellow/30 transition-all duration-200'

    return (
        <main className="pt-20">

            {/* ── HERO ── */}
            <section className="section-py bg-gradient-brand noise-overlay relative overflow-hidden">
                <div className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full bg-brand-yellow/10 blur-[150px] pointer-events-none" />
                <div className="absolute inset-0 stripe-animated opacity-20 pointer-events-none" />
                <Container className="relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9 }}
                        className="max-w-3xl"
                    >
                        <span className="inline-block mb-6 px-4 py-1.5 rounded-full bg-brand-yellow/15 border border-brand-yellow/30 text-brand-yellow text-xs font-bold tracking-[0.18em] uppercase">
                            Oportunidade de Negócio
                        </span>
                        <h1 className="font-display text-6xl md:text-7xl lg:text-8xl text-white leading-none mb-8">
                            SEJA UM <span className="text-gradient-yellow">REPRESENTANTE</span>
                        </h1>
                        <p className="text-white/60 text-xl max-w-2xl leading-relaxed">
                            Junte-se à nossa rede de distribuidores parceiros e construa um negócio
                            lucrativo com uma das marcas mais energéticas do Brasil.
                        </p>
                    </motion.div>
                </Container>
            </section>

            {/* ── BENEFÍCIOS ── */}
            <section className="section-py bg-brand-dark">
                <Container>
                    <SectionTitle
                        pretitle="Por que escolher a ATIVPLUS"
                        title="Vantagens de ser nosso PARCEIRO"
                        highlight="PARCEIRO"
                        center
                        className="mb-14"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                        {BENEFITS.map((b, i) => (
                            <motion.div
                                key={b.title}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.6 }}
                                whileHover={{ y: -6, scale: 1.02 }}
                                className="glass-card rounded-2xl p-7 space-y-4 border border-white/5 hover:border-brand-yellow/40 transition-all duration-300"
                            >
                                <span className="text-4xl">{b.icon}</span>
                                <h3 className="font-bold text-white text-lg">{b.title}</h3>
                                <p className="text-white/55 text-sm leading-relaxed">{b.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </Container>
            </section>

            {/* ── FORMULÁRIO ── */}
            <section className="section-py bg-brand-darker relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-yellow/6 blur-[120px] pointer-events-none" />
                <Container>
                    <div className="max-w-3xl mx-auto">
                        <SectionTitle
                            pretitle="Cadastro de Representante"
                            title="Preencha o formulário e ENTRAREMOS em contato"
                            highlight="ENTRAREMOS"
                            center
                            className="mb-12"
                        />

                        {state === 'success' ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="glass-card rounded-3xl p-16 text-center space-y-6 border border-brand-yellow/20"
                            >
                                <div className="text-7xl">🚀</div>
                                <h3 className="font-display text-4xl text-brand-yellow">Cadastro Recebido!</h3>
                                <p className="text-white/60 text-lg max-w-md mx-auto">
                                    Nossa equipe comercial analisará seu cadastro e entrará em
                                    contato em até <strong className="text-white">24 horas úteis</strong>.
                                </p>
                            </motion.div>
                        ) : (
                            <motion.form
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                onSubmit={handleSubmit}
                                className="glass-card rounded-3xl p-8 md:p-12 border border-white/10 space-y-6"
                            >
                                <div className="grid sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-white/40 text-xs uppercase tracking-widest mb-2">Nome Completo *</label>
                                        <input className={inputClass} type="text" name="name" value={form.name} onChange={handleChange} placeholder="Seu nome" required />
                                    </div>
                                    <div>
                                        <label className="block text-white/40 text-xs uppercase tracking-widest mb-2">Empresa</label>
                                        <input className={inputClass} type="text" name="company" value={form.company} onChange={handleChange} placeholder="Nome da empresa" />
                                    </div>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-white/40 text-xs uppercase tracking-widest mb-2">E-mail *</label>
                                        <input className={inputClass} type="email" name="email" value={form.email} onChange={handleChange} placeholder="seu@email.com" required />
                                    </div>
                                    <div>
                                        <label className="block text-white/40 text-xs uppercase tracking-widest mb-2">Telefone *</label>
                                        <input className={inputClass} type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="(00) 00000-0000" required />
                                    </div>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-white/40 text-xs uppercase tracking-widest mb-2">Cidade *</label>
                                        <input className={inputClass} type="text" name="city" value={form.city} onChange={handleChange} placeholder="Sua cidade" required />
                                    </div>
                                    <div>
                                        <label className="block text-white/40 text-xs uppercase tracking-widest mb-2">Estado *</label>
                                        <select className={inputClass} name="state" value={form.state} onChange={handleChange} required>
                                            <option value="">Selecione o estado</option>
                                            {['AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'].map(s => (
                                                <option key={s} value={s}>{s}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-white/40 text-xs uppercase tracking-widest mb-2">Mensagem / Interesse</label>
                                    <textarea
                                        className={`${inputClass} resize-none h-28`}
                                        name="message"
                                        value={form.message}
                                        onChange={handleChange}
                                        placeholder="Conte-nos um pouco sobre seu negócio e interesse..."
                                    />
                                </div>

                                <Button type="submit" variant="primary" size="xl" fullWidth disabled={state === 'loading'}>
                                    {state === 'loading' ? 'Enviando...' : 'Enviar Cadastro 🚀'}
                                </Button>
                            </motion.form>
                        )}
                    </div>
                </Container>
            </section>
        </main>
    )
}
