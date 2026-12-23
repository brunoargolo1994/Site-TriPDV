import { ArrowRight, Mail, MessageCircle } from 'lucide-react';
import {
  APP_LOGIN_URL,
  APP_SIGNUP_URL,
  CONTACT_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from '../config';
import { BrandLogo } from './Navbar';

export default function FooterCTA() {
  return (
    <>
      {/* Final CTA Banner */}
      <section className="bg-white px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B162C] via-[#102344] to-[#0B162C] px-6 py-16 text-center shadow-2xl sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-[#0EA5E9]/20 blur-3xl"
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-block rounded-full border border-[#0EA5E9]/35 bg-[#0EA5E9]/10 px-4 py-1 text-xs font-semibold text-sky-300">
              Venda • Gestão • Crescimento
            </span>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Pronto para organizar o caixa e as vendas do seu comércio?
            </h2>
            <p className="mt-4 text-base text-slate-300 sm:text-lg">
              Tecnologia simples e eficiente para quem vive do comércio. Comece seu teste grátis de
              7 dias agora mesmo.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <a
                href={APP_SIGNUP_URL}
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#0EA5E9] px-8 py-4 text-base font-bold text-white shadow-glow transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0284C7] hover:shadow-xl hover:shadow-[#0EA5E9]/40 sm:w-auto"
              >
                Faça o teste agora
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-4 text-base font-semibold text-white transition-all duration-200 hover:bg-white/10 sm:w-auto"
              >
                <MessageCircle className="h-5 w-5 text-[#38BDF8]" />
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#0B162C] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Brand column */}
            <div className="md:col-span-5">
              <BrandLogo size="lg" />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
                Tecnologia simples e eficiente para quem vive do comércio. Frente de caixa, estoque
                e financeiro descomplicados em um só lugar.
              </p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">Links rápidos</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#funcionalidades" className="transition-colors hover:text-[#38BDF8]">
                    Funcionalidades
                  </a>
                </li>
                <li>
                  <a href="#diferenciais" className="transition-colors hover:text-[#38BDF8]">
                    Diferenciais
                  </a>
                </li>
                <li>
                  <a href="#segmentos" className="transition-colors hover:text-[#38BDF8]">
                    Segmentos
                  </a>
                </li>
                <li>
                  <a href="#planos" className="transition-colors hover:text-[#38BDF8]">
                    Planos
                  </a>
                </li>
                <li>
                  <a href="#duvidas" className="transition-colors hover:text-[#38BDF8]">
                    Dúvidas
                  </a>
                </li>
                <li>
                  <a href={APP_LOGIN_URL} className="transition-colors hover:text-[#38BDF8]">
                    Entrar no sistema
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div className="md:col-span-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">Contato</h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-[#38BDF8]"
                  >
                    <Mail className="h-4 w-4 text-[#0EA5E9]" />
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-[#38BDF8]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#0EA5E9]" />
                    WhatsApp: {WHATSAPP_DISPLAY}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
            <p>© 2026 TriPDV — Todos os direitos reservados.</p>
            <p className="font-medium text-slate-500">tripdv.com.br</p>
          </div>
        </div>
      </footer>
    </>
  );
}
