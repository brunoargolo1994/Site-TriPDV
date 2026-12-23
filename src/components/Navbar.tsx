import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { APP_LOGIN_URL, APP_SIGNUP_URL } from '../config';
import logoTriPDV from '../assets/logo-tripdv.png';

const navLinks = [
  { label: 'Funcionalidades', href: '#funcionalidades' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Segmentos', href: '#segmentos' },
  { label: 'Planos', href: '#planos' },
  { label: 'Dúvidas', href: '#duvidas' },
];

export function BrandLogo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const heightClass = size === 'lg' ? 'h-12 sm:h-14' : 'h-10 sm:h-11';
  return (
    <a href="#" className="inline-flex items-center group focus:outline-none">
      <img
        src={logoTriPDV}
        alt="TriPDV — Venda • Gestão • Crescimento"
        className={`${heightClass} w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]`}
      />
    </a>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B162C]/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-[#0B162C]/20'
          : 'bg-[#0B162C]/80 backdrop-blur-sm border-b border-white/5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <BrandLogo size="md" />

        {/* Desktop navigation */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={APP_LOGIN_URL}
            className="rounded-lg px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            Entrar
          </a>
          <a
            href={APP_SIGNUP_URL}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0EA5E9] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#0EA5E9]/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0284C7] hover:shadow-lg hover:shadow-[#0EA5E9]/40"
          >
            Faça o teste agora
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-200 transition-colors hover:bg-white/10 hover:text-white md:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0B162C] px-4 pb-6 pt-4 shadow-2xl md:hidden">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-2.5 border-t border-white/10 pt-5">
            <a
              href={APP_LOGIN_URL}
              className="w-full rounded-xl border border-white/15 px-4 py-2.5 text-center text-sm font-semibold text-slate-100 transition-colors hover:bg-white/10"
            >
              Entrar
            </a>
            <a
              href={APP_SIGNUP_URL}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0EA5E9] px-4 py-3 text-center text-sm font-semibold text-white shadow-md shadow-[#0EA5E9]/30 transition-colors hover:bg-[#0284C7]"
            >
              Faça o teste agora
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
