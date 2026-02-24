import type { ReactNode } from 'react'

interface ContainerProps {
    children: ReactNode
    className?: string
    /** Renderiza como artigo, section ou div */
    as?: 'div' | 'section' | 'article' | 'main'
}

/**
 * Wrapper de container responsivo padrão do site.
 * max-w-7xl, padding horizontal responsivo.
 */
export function Container({ children, className = '', as: Tag = 'div' }: ContainerProps) {
    return (
        <Tag className={`container-site ${className}`}>
            {children}
        </Tag>
    )
}
