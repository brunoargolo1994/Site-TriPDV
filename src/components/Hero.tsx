import {
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  Barcode,
  TrendingUp,
  ShoppingCart,
  CreditCard,
  QrCode,
  Banknote,
  ShieldCheck,
} from 'lucide-react';
import { APP_SIGNUP_URL, WHATSAPP_URL } from '../config';

const sampleItems = [
  { name: 'Café Torrado 500g', code: '7891000100103', qty: '2x', price: 'R$ 37,80' },
  { name: 'Pão Francês (kg)', code: '2000450003801', qty: '0,65 kg', price: 'R$ 11,64' },
  { name: 'Leite Integral 1L', code: '7891098001504', qty: '3x', price: 'R$ 17,97' },
  { name: 'Queijo Mussarela 200g', code: '7896259412018', qty: '1x', price: 'R$ 14,50' },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#0B162C] via-[#0E1E3A] to-[#0B162C] pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28">
      {/* Subtle ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#0EA5E9]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#0EA5E9]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="text-center lg:col-span-6 lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#0EA5E9]/35 bg-[#0EA5E9]/10 px-4 py-1.5 text-xs font-semibold text-sky-300 shadow-sm sm:text-sm">
              <span>✨ Teste grátis por 7 dias • Sem cartão de crédito</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              O sistema PDV simples e eficiente para o seu comércio{' '}
              <span className="bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] bg-clip-text text-transparent">
                crescer.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg lg:mx-0">
              Frente de caixa com leitor de código de barras, Pix direto na sua conta, emissão de
              NFC-e, importação de XML, estoque inteligente, CRM de retenção e Dashboard em tempo
              real — tudo em um só lugar.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center lg:justify-start">
              <a
                href={APP_SIGNUP_URL}
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#0EA5E9] px-7 py-4 text-base font-bold text-white shadow-glow transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0284C7] hover:shadow-xl hover:shadow-[#0EA5E9]/40"
              >
                Faça o teste agora
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/10"
              >
                <MessageCircle className="h-5 w-5 text-[#38BDF8]" />
                Agendar demonstração
              </a>
            </div>

            {/* Trust bullets */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-xs font-medium text-slate-400 sm:text-sm lg:justify-start">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#0EA5E9]" />
                100% em nuvem
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#0EA5E9]" />
                Leitor de código de barras
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#0EA5E9]" />
                Emissão de NFC-e e XML
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#0EA5E9]" />
                Pix próprio na sua conta
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#0EA5E9]" />
                Suporte humano via WhatsApp
              </span>
            </div>
          </div>

          {/* Right Stylized POS Mockup Column */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              {/* Main POS Window Card */}
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl shadow-black/40">
                {/* Mockup Top Bar */}
                <div className="flex items-center justify-between border-b border-slate-200 bg-[#0B162C] px-4 py-3 text-white">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-2 text-xs font-semibold tracking-wide text-slate-300">
                      TriPDV • Caixa 01 — Aberto
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Online
                  </span>
                </div>

                {/* Daily Summary Strip */}
                <div className="grid grid-cols-3 gap-2.5 border-b border-slate-100 bg-[#F8FAFC] p-4">
                  <div className="rounded-xl border border-slate-200/80 bg-white p-3">
                    <p className="text-[11px] font-medium text-slate-500">Vendas hoje</p>
                    <p className="mt-1 text-base font-extrabold text-[#0B162C] sm:text-lg">
                      R$ 4.820,90
                    </p>
                    <span className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600">
                      <TrendingUp className="h-3 w-3" /> +18% vs ontem
                    </span>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 bg-white p-3">
                    <p className="text-[11px] font-medium text-slate-500">Atendimentos</p>
                    <p className="mt-1 text-base font-extrabold text-[#0B162C] sm:text-lg">124</p>
                    <span className="mt-0.5 block text-[10px] font-medium text-slate-400">
                      Ticket R$ 38,87
                    </span>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 bg-white p-3">
                    <p className="text-[11px] font-medium text-slate-500">Caixa gaveta</p>
                    <p className="mt-1 text-base font-extrabold text-[#0EA5E9] sm:text-lg">
                      R$ 1.240,00
                    </p>
                    <span className="mt-0.5 block text-[10px] font-medium text-slate-400">
                      Conferido
                    </span>
                  </div>
                </div>

                {/* POS Checkout Area */}
                <div className="p-4 sm:p-5">
                  {/* Barcode Input Bar */}
                  <div className="mb-4 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5">
                    <Barcode className="h-5 w-5 shrink-0 text-[#0EA5E9]" />
                    <span className="truncate text-xs font-medium text-slate-500 sm:text-sm">
                      Bipe o produto ou digite 5*código...
                    </span>
                    <span className="ml-auto hidden rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 sm:inline-block">
                      Leitor ativo
                    </span>
                  </div>

                  {/* Receipt / Cart Items */}
                  <div className="rounded-xl border border-slate-200/80 bg-white">
                    <div className="flex items-center justify-between border-b border-slate-100 px-3.5 py-2.5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B162C]">
                        <ShoppingCart className="h-3.5 w-3.5 text-[#0EA5E9]" />
                        Venda em andamento #125
                      </span>
                      <span className="text-[11px] font-medium text-slate-400">4 itens</span>
                    </div>

                    <ul className="divide-y divide-slate-100">
                      {sampleItems.map((item) => (
                        <li
                          key={item.code}
                          className="flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs sm:text-sm"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-slate-800">{item.name}</p>
                            <p className="text-[10px] text-slate-400">
                              {item.qty} • EAN {item.code}
                            </p>
                          </div>
                          <span className="shrink-0 font-bold text-[#0B162C] tabular-nums">
                            {item.price}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* Payment Footer */}
                    <div className="border-t border-slate-200 bg-[#F8FAFC] p-3.5">
                      <div className="mb-3 flex items-baseline justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Total a pagar
                        </span>
                        <span className="text-2xl font-black tracking-tight text-[#0B162C] tabular-nums">
                          R$ 81,91
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        <div className="flex items-center justify-center gap-1.5 rounded-lg border border-[#0EA5E9] bg-[#0EA5E9]/10 py-2 text-xs font-bold text-[#0284C7]">
                          <QrCode className="h-3.5 w-3.5" />
                          PIX
                        </div>
                        <div className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white py-2 text-xs font-semibold text-slate-700">
                          <CreditCard className="h-3.5 w-3.5 text-slate-500" />
                          Cartão
                        </div>
                        <div className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white py-2 text-xs font-semibold text-slate-700">
                          <Banknote className="h-3.5 w-3.5 text-slate-500" />
                          Dinheiro
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Subtle floating cloud badge */}
              <div className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#132342]/90 px-4 py-2.5 text-xs font-medium text-slate-200 shadow-lg backdrop-blur-md sm:inline-flex lg:absolute lg:-bottom-5 lg:-left-6 lg:mt-0">
                <ShieldCheck className="h-4 w-4 text-[#0EA5E9]" />
                <span>Dados salvos automaticamente na nuvem em tempo real</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
