import { Check, ArrowRight, Sparkles } from 'lucide-react';
import { APP_SIGNUP_URL } from '../config';

interface Plan {
  name: string;
  price: string;
  description: string;
  popular?: boolean;
  features: string[];
}

const plans: Plan[] = [
  {
    name: 'Essencial',
    price: '99,90',
    description: 'Ideal para pequenos estabelecimentos que querem organizar o caixa com rapidez.',
    features: [
      'Frente de Caixa (PDV) ágil com leitor de código de barras',
      'Pix próprio na sua conta (BR Code de qualquer banco)',
      'Cadastro completo de produtos, EAN, categorias e fornecedores',
      'Controle de estoque com trava de venda com estoque zerado',
      'Abertura, sangria, suprimento e fechamento de caixa',
      'Impressão térmica 58mm/80mm (QZ Tray e navegador)',
      'Logotipo do seu comércio e acesso 100% em nuvem',
    ],
  },
  {
    name: 'Profissional',
    price: '199,90',
    popular: true,
    description: 'Para mercados e comércios em crescimento que precisam de fiscal, XML e retenção.',
    features: [
      'Tudo do plano Essencial',
      'Emissão de NFC-e (Cupom Fiscal) com DANFE 58mm/80mm e IBPT',
      'Compras com Importação de XML (NF-e) e conversão de estoque',
      'Dashboard Gerencial em tempo real com lucro bruto e margem',
      'CRM de inteligência de vendas, VIPs e reativação via WhatsApp',
      'Estoque com insumos, Ficha Técnica (CMV) e Custo Médio',
      'Financeiro (Contas a Pagar), múltiplos usuários e PIN gerencial',
    ],
  },
  {
    name: 'Premium',
    price: '399,90',
    description: 'Para operações estruturadas que exigem controle total de resultado e equipe.',
    features: [
      'Tudo do plano Profissional',
      'DRE Simplificado (Faturamento − CMV − Despesas Fixas e Caixa)',
      'Desempenho por Operador e análises avançadas no Dashboard',
      'Auditoria detalhada de vendas, descontos, estornos e turnos',
      'Múltiplos operadores com controle avançado de permissões',
      'Atendimento e implantação prioritários via WhatsApp',
    ],
  },
];

export default function Pricing() {
  return (
    <section id="planos" className="border-y border-slate-200/80 bg-[#F8FAFC] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-sky-100/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0284C7]">
            Planos e Preços
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B162C] sm:text-4xl">
            Planos transparentes que crescem com o seu negócio
          </h2>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#0EA5E9]/30 bg-white px-4 py-2 text-sm font-semibold text-[#0B162C] shadow-sm">
            <Sparkles className="h-4 w-4 shrink-0 text-[#0EA5E9]" />
            <span>Condição especial para os 10 primeiros Clientes Fundadores.</span>
          </div>
        </div>

        <div className="mt-14 grid items-stretch gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl bg-white p-8 transition-all duration-200 hover:-translate-y-1 ${
                plan.popular
                  ? 'border-2 border-[#0EA5E9] shadow-xl shadow-[#0EA5E9]/15 lg:-my-2'
                  : 'border border-slate-200 shadow-soft hover:shadow-lg'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center rounded-full bg-[#0EA5E9] px-4 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-md shadow-[#0EA5E9]/30">
                    Mais Popular
                  </span>
                </div>
              )}

              <div>
                <h3 className="text-xl font-extrabold text-[#0B162C]">{plan.name}</h3>
                <p className="mt-2 min-h-[44px] text-sm leading-relaxed text-slate-600">
                  {plan.description}
                </p>

                <div className="mt-6 flex items-baseline gap-1 border-b border-slate-100 pb-6">
                  <span className="text-sm font-semibold text-slate-500">R$</span>
                  <span className="text-4xl font-black tracking-tight text-[#0B162C] tabular-nums">
                    {plan.price}
                  </span>
                  <span className="text-sm font-medium text-slate-500">/mês</span>
                </div>
              </div>

              <ul className="mt-6 flex-1 space-y-3.5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-slate-700">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-50 text-[#0EA5E9]">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.8} />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={APP_SIGNUP_URL}
                className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition-all duration-200 ${
                  plan.popular
                    ? 'bg-[#0EA5E9] text-white shadow-md shadow-[#0EA5E9]/30 hover:bg-[#0284C7] hover:shadow-lg'
                    : 'bg-[#0B162C] text-white hover:bg-[#132342]'
                }`}
              >
                Faça o teste agora
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm font-medium text-slate-500">
          Planos de implantação orientada disponíveis sob medida (Básica e Profissional).
        </p>
      </div>
    </section>
  );
}
