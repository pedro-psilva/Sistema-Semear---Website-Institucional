import { Route, Routes } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import Home from './pages/Home'
import Login from './pages/Login'

export default function App() {
  useEffect(() => {
    // Função para fazer scroll suave até a seção
    const scrollToSection = () => {
      const hash = window.location.hash
      if (hash) {
        const element = document.querySelector(hash)
        if (element) {
          setTimeout(() => {
            element.scrollIntoView({ 
              behavior: 'smooth',
              block: 'start'
            })
          }, 100) // Pequeno delay para garantir que a página carregou
        }
      }
    }

    // Executa quando a página carrega
    scrollToSection()

    // Executa quando o hash muda (navegação)
    const handleHashChange = () => {
      scrollToSection()
    }

    window.addEventListener('hashchange', handleHashChange)
    
    return () => {
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}
