import { useState } from 'react'
import { motion } from 'framer-motion'
import { Container } from '../ui/Container'
import { SectionTitle } from '../ui/SectionTitle'
import { Button } from '../ui/Button'

type FormState = 'idle' | 'loading' | 'success' | 'error'

/**
 * Seção de Contato Rápido para a Home e para a página de Contato.
 * Formulário simulado com feedback de estado.
 */
export function ContactSection() {
    const [state, setState] = useState<FormState>('idle')
    const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setState('loading')
        // Simular requisição
        await new Promise((r) => setTimeout(r, 1500))
        setState('success')
        setForm({ name: '', email: '', phone: '', message: '' })
        // Reset após 5s
        setTimeout(() => setState('idle'), 5000)
    }

    const inputClass =
        'w-full bg-brand-gray/50 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/30 text-sm focus:outline-none focus:border-brand-yellow/60 focus:ring-1 focus:ring-brand-yellow/30 transition-all duration-200 backdrop-blur-sm'

    return (
        <section className="section-py bg-brand-darker relative overflow-hidden">
            <div className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full bg-brand-yellow/6 blur-[100px] pointer-events-none" />

            <Container>
                <div className="grid lg:grid-cols-2 gap-16 items-start">

                    {/* Info */}
                    <div className="space-y-10">
                        <SectionTitle
                            pretitle="Fale Conosco"
                            title="Estamos PRONTOS para te Ajudar"
                            highlight="PRONTOS"
                            subtitle="Quer ser distribuidor, fazer um pedido ou tirar dúvidas? Nossa equipe responde em até 24h."
                        />

                        {/* Contatos */}
                        <div className="space-y-5">
                            {[
                                { icon: '📞', label: 'Telefone', value: '0800 000 0000', href: 'tel:+558000000000' },
                                { icon: '📧', label: 'E-mail', value: 'contato@ativplus.com.br', href: 'mailto:contato@ativplus.com.br' },
                                { icon: '📍', label: 'Endereço', value: 'São Paulo – SP, Brasil', href: '#' },
                                { icon: '⏰', label: 'Horário', value: 'Seg–Sex: 8h às 18h', href: '#' },
                            ].map(({ icon, label, value, href }) => (
                                <motion.a
                                    key={label}
                                    href={href}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    whileHover={{ x: 4 }}
                                    className="flex items-center gap-4 glass-card rounded-2xl px-5 py-4 border border-white/5 hover:border-brand-yellow/30 transition-all duration-200 group"
                                >
                                    <span className="text-2xl">{icon}</span>
                                    <div>
                                        <div className="text-white/40 text-xs uppercase tracking-widest">{label}</div>
                                        <div className="text-white font-semibold group-hover:text-brand-yellow transition-colors">{value}</div>
                                    </div>
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Formulário */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="glass-card rounded-3xl p-8 border border-white/10"
                    >
                        {state === 'success' ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center py-12 space-y-4"
                            >
                                <div className="text-6xl">🎉</div>
                                <h3 className="font-display text-3xl text-brand-yellow">Mensagem Enviada!</h3>
                                <p className="text-white/60">Nossa equipe retornará em até 24 horas.</p>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <h3 className="font-display text-2xl text-white mb-2">Envie uma mensagem</h3>

                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-white/50 text-xs uppercase tracking-widest mb-2">Nome *</label>
                                        <input
                                            className={inputClass}
                                            type="text"
                                            name="name"
                                            value={form.name}
                                            onChange={handleChange}
                                            placeholder="Seu nome completo"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-white/50 text-xs uppercase tracking-widest mb-2">Telefone</label>
                                        <input
                                            className={inputClass}
                                            type="tel"
                                            name="phone"
                                            value={form.phone}
                                            onChange={handleChange}
                                            placeholder="(00) 00000-0000"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-white/50 text-xs uppercase tracking-widest mb-2">E-mail *</label>
                                    <input
                                        className={inputClass}
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        placeholder="seu@email.com"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-white/50 text-xs uppercase tracking-widest mb-2">Mensagem *</label>
                                    <textarea
                                        className={`${inputClass} resize-none h-32`}
                                        name="message"
                                        value={form.message}
                                        onChange={handleChange}
                                        placeholder="Como podemos ajudar?"
                                        required
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    variant="primary"
                                    size="lg"
                                    fullWidth
                                    disabled={state === 'loading'}
                                >
                                    {state === 'loading' ? 'Enviando...' : 'Enviar Mensagem →'}
                                </Button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </Container>
        </section>
    )
}
