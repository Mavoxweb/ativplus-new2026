import { lazy, Suspense } from 'react'
import {
    createBrowserRouter,
    Outlet,
    ScrollRestoration,
    useLocation,
} from 'react-router-dom'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import { motion, AnimatePresence } from 'framer-motion'
import NotFoundPage from '../pages/NotFoundPage'

// ── Lazy loading das páginas ──────────────────────────────
const Home = lazy(() => import('../pages/Home'))
const AboutPage = lazy(() => import('../pages/AboutPage'))
const ProductsPage = lazy(() => import('../pages/ProductsPage'))
const ProductDetailPage = lazy(() => import('../pages/ProductDetailPage'))
const RepresentativePage = lazy(() => import('../pages/RepresentativePage'))
const ContactPage = lazy(() => import('../pages/ContactPage'))

/** Skeleton de carregamento de página */
function PageLoader() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-brand-dark">
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-10 h-10 rounded-full border-2 border-brand-yellow border-t-transparent"
            />
        </div>
    )
}

/** Layout raiz: Header + conteúdo animado + Footer */
function RootLayout() {
    const location = useLocation()

    return (
        <>
            <ScrollRestoration />
            <Header />
            <Suspense fallback={<PageLoader />}>
                <AnimatePresence mode="wait">
                    <motion.div
                        key={location.pathname}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -16 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <Outlet />
                    </motion.div>
                </AnimatePresence>
            </Suspense>
            <Footer />
        </>
    )
}

/** Router principal da aplicação */
export const router = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout />,
        errorElement: <NotFoundPage />,
        children: [
            { index: true, element: <Home /> },
            { path: 'quem-somos', element: <AboutPage /> },
            { path: 'produtos', element: <ProductsPage /> },
            { path: 'produtos/:slug', element: <ProductDetailPage /> },
            { path: 'representante', element: <RepresentativePage /> },
            { path: 'contato', element: <ContactPage /> },
            { path: '*', element: <NotFoundPage /> },
        ],
    },
])
