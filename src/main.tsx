import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Catalog from './components/pages/Catalog.tsx'
import AdminPanel from './components/pages/AdminPanel.tsx'

const root = createBrowserRouter([{
  path: '/',
  element: <App />,
  children: [
    {
      path: '/',
      element: <Catalog />,
    },
    {
      path: '/admin-panel',
      element: <AdminPanel />,
    },
  ]
}])

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={root} />
)
