import {
  FileUp,
  Receipt,
  QrCode,
  Users,
  Barcode,
  Printer,
  Scale,
  Cloud,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { APP_SIGNUP_URL } from '../config';

const highlights = [
  {
    badge: 'Compras em segundos',
    title: 'Importe o XML da NF-e e alimente estoque e financeiro de uma vez',
    description:
      'Chega de digitar dezenas de produtos na mão. Arraste o arquivo XML do fornecedor para vincular ou criar itens por EAN/NCM, converter caixas em unidades, recalcular o custo médio e lançar as duplicatas no Contas a Pagar.',
    icon: FileUp,
    accent: 'text-[#38BDF8] bg-[#0EA5E9]/15 border-[#0EA5E9]/30',
    bullets: [
      'Bloqueio automático de XML duplicado pela chave de 44 dígitos',
      'Fator de conversão (ex.: 1 caixa = 12 unidades) com divisão automática do custo',
      'Cadastro automático do fornecedor a partir dos dados da nota',
    ],
  },
  {
    badge: 'Fiscal completo',
    title: 'Cupom Fiscal (NFC-e) com DANFE 58mm/80mm e impostos da Lei 12.741/12',
    description:
      'Emita NFC-e direto no fechamento da venda com integração Focus NFe na conta da sua empresa, preenchimento automático de dados via CNPJ e CEP, QR Code real da SEFAZ e tabela IBPT de transparência fiscal.',
    icon: Receipt,
    accent: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
    bullets: [
      'A venda nunca trava ou se perde caso a internet ou SEFAZ oscilem',
      'Importação oficial da tabela IBPT (CSV) e alíquotas por NCM ou produto',
      'Reenvio, cancelamento com justificativa e download de XML em 1 clique',
    ],
  },
  {
    badge: '100% na sua conta',
    title: 'Pix próprio na tela do caixa — zero taxa extra do TriPDV',
    description:
      'Receba o Pix das suas vendas direto na conta bancária da sua loja. Escolha entre QR Code BR Code (qualquer banco) ou conecte seu Mercado Pago via OAuth para confirmação automática assim que o cliente pagar.',
    icon: QrCode,
    accent: 'text-amber-300 bg-amber-500/15 border-amber-400/30',
    bullets: [
      'QR Code dinâmico gerado na hora com o valor exato da compra',
      'Botão Copia e Cola e modo teste de R$ 1,00 para validar antes de vender',
      'Pagamento misto: combine Pix, crédito, débito, dinheiro e voucher',
    ],
  },
  {
    badge: 'Retenção & Lucro',
    title: 'Dashboard em tempo real + CRM que avisa quando clientes somem',
    description:
      'Veja o faturamento hora a hora, margem bruta, DRE simplificado e desempenho por operador. No CRM, identifique automaticamente clientes VIPs e reative quem está há +30 ou +60 dias sem comprar direto pelo WhatsApp.',
    icon: Users,
    accent: 'text-violet-300 bg-violet-500/15 border-violet-400/30',
    bullets: [
      'Ficha 360º com LTV, ticket médio, frequência e Top 3 produtos comprados',
      'Modelos prontos e editáveis de WhatsApp com registro automático na timeline',
      'Alertas de estoque zerado ou abaixo do mínimo e saúde fiscal no Dashboard',
    ],
  },
];

const integrations = [
  { label: 'Leitor USB e Bluetooth', icon: Barcode },
  { label: 'Impressora 58mm / 80mm + QZ Tray', icon: Printer },
  { label: 'Venda por Peso / Balança', icon: Scale },
  { label: 'Importação XML NF-e', icon: FileUp },
  { label: 'Emissão NFC-e (Focus NFe)', icon: Receipt },
  { label: 'Pix BR Code & Mercado Pago', icon: QrCode },
  { label: '100% Nuvem & App Desktop', icon: Cloud },
  { label: 'PIN Gerencial & Auditoria', icon: ShieldCheck },
];

export default function PlatformHighlights() {
  return (
    <section
      id="diferenciais"
      className="relative overflow-hidden bg-gradient-to-b from-[#0B162C] via-[#0F1F3D] to-[#0B162C] py-20 text-white sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-80 w-[680px] -translate-x-1/2 rounded-full bg-[#0EA5E9]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-[#0EA5E9]/35 bg-[#0EA5E9]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
            Diferenciais na prática
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Automação de ponta a ponta — da chegada da mercadoria ao pós-venda
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">
            Cada módulo do TriPDV conversa entre si em tempo real para eliminar retrabalho, evitar
            furos de caixa e aumentar a margem do seu comércio.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {highlights.map(({ badge, title, description, icon: Icon, accent, bullets }) => (
            <div
              key={title}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition-all duration-200 hover:border-[#0EA5E9]/45 hover:bg-white/[0.07]"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${accent}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-200">
                  {badge}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-extrabold leading-snug text-white">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{description}</p>

              <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4">
                {bullets.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs text-slate-200 sm:text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Hardware & Ecosystem Compatibility Strip */}
        <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-7">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                Compatibilidade & Ecossistema
              </p>
              <h3 className="mt-1 text-lg font-bold text-white">
                Pronto para os equipamentos e rotinas do seu balcão
              </h3>
            </div>
            <a
              href={APP_SIGNUP_URL}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0EA5E9] px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-[#0EA5E9]/25 transition-all hover:bg-[#0284C7] sm:text-sm"
            >
              Testar tudo grátis por 7 dias
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {integrations.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#0B162C]/70 px-3.5 py-3 text-xs font-semibold text-slate-200"
              >
                <Icon className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                <span className="leading-snug">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
