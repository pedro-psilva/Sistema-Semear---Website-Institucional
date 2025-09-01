import { Link, NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <header className="bg-[--color-primary-50] border-b border-primary/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img 
            src="/images/logo-semear.svg" 
            alt="Logo Instituto Semear" 
            className="h-16 w-auto"
          />
          <span className="font-semibold text-ink">Instituto Educacional Cristão</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <a href="#historia" className="text-ink/70 hover:text-ink">História</a>
          <a href="#seguranca" className="text-ink/70 hover:text-ink">Segurança</a>
          <a href="#proposta" className="text-ink/70 hover:text-ink">Proposta</a>
          <a href="#infraestrutura" className="text-ink/70 hover:text-ink">Infra</a>
          <a href="#extracurriculares" className="text-ink/70 hover:text-ink">Extracurriculares</a>
          <NavLink to="/login" className={({ isActive }) => isActive ? 'text-ink font-medium' : 'text-ink/70 hover:text-ink'}>Login</NavLink>

        </nav>
      </div>
    </header>
  )
}

