import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Container } from '../components/ui/Container'
import { ContactSection } from '../components/sections/ContactSection'

/**
 * Página de Contato — hero + formulário completo + mapa embed.
 */
export default function ContactPage() {
    useEffect(() => {
        document.title = 'Contato | ATIVPLUS'
    }, [])

    return (
        <main className="pt-20">

            {/* ── HERO ── */}
            <section className="section-py bg-gradient-brand noise-overlay relative overflow-hidden">
                <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full bg-brand-blue/15 blur-[150px] pointer-events-none" />
                <Container className="relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9 }}
                    >
                        <span className="inline-block mb-6 px-4 py-1.5 rounded-full bg-brand-yellow/15 border border-brand-yellow/30 text-brand-yellow text-xs font-bold tracking-[0.18em] uppercase">
                            Fale com a Gente
                        </span>
                        <h1 className="font-display text-6xl md:text-7xl text-white leading-none mb-6">
                            ENTRE EM <span className="text-gradient-yellow">CONTATO</span>
                        </h1>
                        <p className="text-white/60 text-xl max-w-xl leading-relaxed">
                            Nossa equipe está pronta para atender você. Escolha o canal mais
                            conveniente e fale com a ATIVPLUS.
                        </p>
                    </motion.div>
                </Container>
            </section>

            {/* ── FORMULÁRIO + CONTATOS ── */}
            <ContactSection />

            {/* ── MAPA EMBED ── */}
            <section className="pb-24 bg-brand-darker">
                <Container>
                    <div className="rounded-3xl overflow-hidden border border-white/10 shadow-card h-80">
                        <iframe
                            title="Localização ATIVPLUS"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14648.69963987408!2d-46.6333824!3d-23.5505199!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sS%C3%A3o%20Paulo%2C%20SP!5e0!3m2!1spt-BR!2sbr!4v1699999999999!5m2!1spt-BR!2sbr"
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: 'grayscale(80%) invert(92%) contrast(90%)' }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </Container>
            </section>
        </main>
    )
}
