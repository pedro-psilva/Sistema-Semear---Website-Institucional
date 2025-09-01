import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="border-t border-black/5 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <h3 className="font-semibold text-ink">Instituto Semear</h3>
          <p className="mt-2 text-ink/70">Educação com valores, excelência e propósito.</p>
        </div>
        <div className="space-y-2 text-ink/80">
          <div className="flex items-center gap-2"><FaMapMarkerAlt /> Rua Exemplo, 123 - Belo Horizonte/MG</div>
          <div className="flex items-center gap-2"><FaPhoneAlt /> (31) 0000-0000</div>
          <div className="flex items-center gap-2"><FaEnvelope /> contato@institutosemear.edu.br</div>
        </div>
        <div className="text-sm text-ink/70">
          <p>© {new Date().getFullYear()} Instituto Semear. Todos os direitos reservados.</p>
          <p className="text-ink/60 mt-1">Inspiração visual: site do Colégio Ágape.</p>
        </div>
      </div>
    </footer>
  )
}

