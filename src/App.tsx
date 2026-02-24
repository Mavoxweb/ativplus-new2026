import { RouterProvider } from 'react-router-dom'
import { router } from './routes'

/**
 * App raiz — apenas fornece o router.
 * Toda lógica de layout fica no RootLayout dentro de routes/index.tsx.
 */
function App() {
    return <RouterProvider router={router} />
}

export default App
