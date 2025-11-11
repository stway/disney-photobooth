import { createRoot } from 'react-dom/client'
import { StrictMode } from 'react'
import { createHashRouter, RouterProvider } from 'react-router-dom' // ✅ hash router
import './styles.css'

// Page components
import NamePage from '@/pages/NamePage'
import StudioPage from '@/pages/StudioPage'

// Hash-based routes so GitHub Pages works without 404s
const router = createHashRouter([
  { path: '/', element: <NamePage /> },
  { path: '/studio', element: <StudioPage /> },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
