import { useEffect } from 'react'
import { Hero } from '../components/sections/Hero'
import { About } from '../components/sections/About'
import { ProductsPreview } from '../components/sections/ProductsPreview'
import { RepresentativesCTA } from '../components/sections/RepresentativesCTA'
import { ContactSection } from '../components/sections/ContactSection'

/**
 * Página Home — monta todas as seções em ordem.
 */
export default function Home() {
    useEffect(() => {
        document.title = 'ATIVPLUS | Fábrica de Bebidas Premium'
    }, [])

    return (
        <>
            <Hero />
            <About />
            <ProductsPreview />
            <RepresentativesCTA />
            <ContactSection />
        </>
    )
}
