import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="border-t border-black/5 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <h3 className="font-semibold text-ink text-base sm:text-lg">Instituto Semear</h3>
          <p className="mt-2 text-ink/70 text-sm sm:text-base">Educação com valores, excelência e propósito.</p>
        </div>
        <div className="space-y-2 sm:space-y-3 text-ink/80 text-sm sm:text-base">
          <div className="flex items-center gap-2"><FaMapMarkerAlt className="text-xs sm:text-sm" /> Rua Exemplo, 123 - Belo Horizonte/MG</div>
          <div className="flex items-center gap-2"><FaPhoneAlt className="text-xs sm:text-sm" /> (31) 0000-0000</div>
          <div className="flex items-center gap-2"><FaEnvelope className="text-xs sm:text-sm" /> contato@institutosemear.edu.br</div>
        </div>
        <div className="text-xs sm:text-sm text-ink/70 sm:col-span-2 lg:col-span-1">
          <p>© {new Date().getFullYear()} Instituto Semear. Todos os direitos reservados.</p>
          <p className="text-ink/60 mt-1">Inspiração visual: site do Colégio Ágape.</p>
        </div>
      </div>
    </footer>
  )
}

