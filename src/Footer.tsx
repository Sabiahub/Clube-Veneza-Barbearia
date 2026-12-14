import { Instagram } from 'lucide-react';
import { franchises } from './data';

interface FooterProps {
  className?: string;
}

/** Shared site footer listing company units and franchise locations. */
export function Footer({ className = '' }: FooterProps) {
  return (
    <footer className={`py-16 border-t border-zinc-800/50 bg-zinc-950 relative overflow-hidden ${className}`}>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-10 mb-12 items-center lg:items-start text-center md:text-left">
          {/* Brand & Instagram */}
          <div className="flex flex-col items-center md:items-start lg:w-48 shrink-0">
            <div className="mb-4">
              <img
                src="/logo-white.svg"
                alt="Veneza Barbearia"
                className="h-32 sm:h-40 w-auto opacity-90 hover:opacity-100 transition-opacity duration-300"
              />
            </div>
            <a
              href="https://www.instagram.com/veneza.barbearia/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-400 hover:text-zinc-300 hover:border-zinc-300/50 transition-all hover:-translate-y-1 mb-2 lg:mb-0"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 flex-1 w-full">
            {/* Unidade Sul */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <h4 className="text-white font-bold mb-3 text-xs uppercase tracking-wider border-b border-zinc-800/80 pb-1 w-full">
                Unidade Sul
              </h4>
              <p className="text-zinc-400 text-xs leading-relaxed space-y-1">
                <span className="block text-zinc-300 font-medium">Veneza Barbearia – Unidade Sul</span>
                <span className="block">Av. Nereu Ramos, 1271D</span>
                <span className="block">Sala 03, Bairro Palmital</span>
                <span className="block">Chapecó/SC</span>
                <span className="block text-zinc-500 italic mt-1.5">Agendamento Online</span>
                <span className="block text-zinc-300 font-semibold mt-1">Whats: (49) 99927-7782</span>
              </p>
            </div>

            {/* Unidade Center */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <h4 className="text-white font-bold mb-3 text-xs uppercase tracking-wider border-b border-zinc-800/80 pb-1 w-full">
                Unidade Center
              </h4>
              <p className="text-zinc-400 text-xs leading-relaxed space-y-1">
                <span className="block text-zinc-300 font-medium">Veneza Barbearia – Unidade Center</span>
                <span className="block">Rua Rui Barbosa, 441E</span>
                <span className="block">Centro (dentro do Celeiro Center)</span>
                <span className="block">Chapecó/SC</span>
                <span className="block text-zinc-500 italic mt-1.5">Agendamento Online / Barber Club</span>
                <span className="block text-zinc-300 font-semibold mt-1">Whats: (49) 99927-7782</span>
              </p>
            </div>

            {/* Unidade Avenida */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <h4 className="text-white font-bold mb-3 text-xs uppercase tracking-wider border-b border-zinc-800/80 pb-1 w-full">
                Unidade Avenida
              </h4>
              <p className="text-zinc-400 text-xs leading-relaxed space-y-1">
                <span className="block text-zinc-300 font-medium">Veneza Barbearia – Unidade Avenida</span>
                <span className="block">Av. Getúlio Dorneles Vargas, 3430</span>
                <span className="block">Centro, Chapecó/SC</span>
                <span className="block text-zinc-500 mt-1.5">Seg, Qua e Qui: 9h às 21h</span>
                <span className="block text-zinc-500">Ter: 9h às 11h30, 14h às 21h</span>
                <span className="block text-zinc-500">Sáb: 9h às 18h (Dom: fechado)</span>
                <span className="block text-zinc-300 font-semibold mt-1">Whats: (49) 99927-7782</span>
              </p>
            </div>

            {/* Unidade Bela Vista */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <h4 className="text-white font-bold mb-3 text-xs uppercase tracking-wider border-b border-zinc-800/80 pb-1 w-full">
                Unidade Bela Vista
              </h4>
              <p className="text-zinc-400 text-xs leading-relaxed space-y-1">
                <span className="block text-zinc-300 font-medium">Veneza Barbearia – Unidade Bela Vista</span>
                <span className="block">Travessa Assis Chateaubriand, 21</span>
                <span className="block">Bairro Bela Vista</span>
                <span className="block">Chapecó/SC</span>
                <span className="block text-zinc-300 font-semibold mt-2.5">Whats: (49) 99927-7782</span>
              </p>
            </div>

            {/* Unidades Franqueadas */}
            {franchises.map((franchise) => (
              <div
                key={franchise.id}
                className="flex flex-col items-center md:items-start text-center md:text-left"
              >
                <h4 className="text-white font-bold mb-3 text-xs uppercase tracking-wider border-b border-zinc-800/80 pb-1 w-full flex items-center justify-center md:justify-between gap-2">
                  <span>{franchise.name}</span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-200 border border-zinc-700 normal-case tracking-normal shrink-0">
                    Franquia
                  </span>
                </h4>
                <div className="text-zinc-400 text-xs leading-relaxed space-y-1">
                  <span className="block text-zinc-300 font-medium">
                    Veneza Barbearia – {franchise.name}
                  </span>
                  {franchise.addressLines.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                  <a
                    href={franchise.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-zinc-400 hover:text-white transition-colors mt-1.5"
                  >
                    Insta: @{franchise.instagramHandle}
                  </a>
                  <a
                    href={franchise.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-zinc-300 hover:text-white font-semibold mt-1 transition-colors"
                  >
                    Whats: {franchise.whatsappDisplay}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-800/50 text-center text-zinc-500 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} Veneza Barbearia. Todos os direitos reservados.</p>
          <p>Chapecó - SC</p>
        </div>
      </div>
    </footer>
  );
}
