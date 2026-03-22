import { ViteReactSSG } from 'vite-react-ssg'
import App from './App.jsx'
import Snippets from './pages/Snippets.jsx'
import './index.css'

export const createRoot = ViteReactSSG({
  routes: [
    { path: '/', element: <App /> },
    { path: '/snippets', element: <Snippets /> },
  ],
})
