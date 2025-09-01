import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-[--color-primary-50] border-b border-primary/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img 
            src="/images/logo-semear.svg" 
            alt="Logo Instituto Semear" 
            className="h-12 w-auto sm:h-16"
          />
          <span className="font-semibold text-ink text-sm sm:text-base hidden sm:block">Instituto Educacional Cristão</span>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-4 text-sm">
          <a href="/#historia" className="text-ink/70 hover:text-ink">História</a>
          <a href="/#seguranca" className="text-ink/70 hover:text-ink">Segurança</a>
          <a href="/#proposta" className="text-ink/70 hover:text-ink">Proposta</a>
          <a href="/#infraestrutura" className="text-ink/70 hover:text-ink">Infra</a>
          <a href="/#extracurriculares" className="text-ink/70 hover:text-ink">Extracurriculares</a>
          <NavLink to="/login" className={({ isActive }) => isActive ? 'text-ink font-medium' : 'text-ink/70 hover:text-ink'}>Login</NavLink>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden p-2 text-ink/70 hover:text-ink"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <FaTimes className="h-5 w-5" /> : <FaBars className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-primary/20">
          <nav className="px-4 py-4 space-y-3">
            <a href="/#historia" className="block text-ink/70 hover:text-ink py-2" onClick={() => setIsMenuOpen(false)}>História</a>
            <a href="/#seguranca" className="block text-ink/70 hover:text-ink py-2" onClick={() => setIsMenuOpen(false)}>Segurança</a>
            <a href="/#proposta" className="block text-ink/70 hover:text-ink py-2" onClick={() => setIsMenuOpen(false)}>Proposta</a>
            <a href="/#infraestrutura" className="block text-ink/70 hover:text-ink py-2" onClick={() => setIsMenuOpen(false)}>Infraestrutura</a>
            <a href="/#extracurriculares" className="block text-ink/70 hover:text-ink py-2" onClick={() => setIsMenuOpen(false)}>Extracurriculares</a>
            <NavLink 
              to="/login" 
              className={({ isActive }) => `block py-2 ${isActive ? 'text-ink font-medium' : 'text-ink/70 hover:text-ink'}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Login
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  )
}

