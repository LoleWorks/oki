import { Routes, Route } from 'react-router-dom'
import { LangProvider } from './contexts/LangContext'
import { TransitionProvider } from './contexts/TransitionContext'
import Nav from './components/Nav'
import HomePage from './pages/HomePage'
import ServiciiPage from './pages/ServiciiPage'
import FlotaPage from './pages/FlotaPage'
import RutePage from './pages/RutePage'
import ContactPage from './pages/ContactPage'
import BlogPage from './pages/BlogPage'
import BlogPostPage from './pages/BlogPostPage'
export default function App() {
  return (
    <LangProvider>
      <TransitionProvider>
        <div style={{ overflowX: 'hidden' }}>
          <Nav />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/servicii" element={<ServiciiPage />} />
            <Route path="/flota" element={<FlotaPage />} />
            <Route path="/rute" element={<RutePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
          </Routes>
        </div>
      </TransitionProvider>
    </LangProvider>
  )
}
