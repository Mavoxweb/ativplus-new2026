import { useState, useEffect } from 'react'

/**
 * Hook simples: retorna `true` quando o scroll Y ultrapassa `threshold` pixels.
 * Usado para ativar efeitos na navbar ao rolar a página.
 */
export function useScrolled(threshold = 60): boolean {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > threshold)
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [threshold])

    return scrolled
}
