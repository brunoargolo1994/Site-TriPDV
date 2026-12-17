import {
  Zap,
  Package,
  Wallet,
  BarChart3,
  CloudCog,
  Headset,
} from 'lucide-react';

const features = [
  {
    title: 'Frente de Caixa (PDV) Ágil',
    description:
      'Vendas rápidas, leitor de código de barras, descontos e múltiplos meios de pagamento.',
    icon: Zap,
  },
  {
    title: 'Controle de Estoque',
    description:
      'Cadastro de produtos, códigos de barras, entradas, saídas e saldo atualizado em tempo real.',
    icon: Package,
  },
  {
    title: 'Caixa e Financeiro',
    description:
      'Abertura, fechamento, sangria, suprimento e visão clara do que entra e sai.',
    icon: Wallet,
  },
  {
    title: 'Relatórios Gerenciais',
    description:
      'Acompanhe faturamento, produtos mais vendidos e margens para tomar decisões rápidas.',
    icon: BarChart3,
  },
  {
    title: 'Acesso Seguro e em Nuvem',
    description:
      'Controle de usuários e permissões (dono e operador de caixa) acessível de qualquer lugar.',
    icon: CloudCog,
  },
  {
    title: 'Implantação e Suporte Real',
    description:
      'Acompanhamento próximo na configuração inicial e suporte dedicado para a sua equipe.',
    icon: Headset,
  },
];

export default function Features() {
  return (
    <section id="funcionalidades" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-sky-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0284C7]">
            O que o TriPDV oferece
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B162C] sm:text-4xl">
            Tudo o que o seu balcão precisa, sem complicação
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Recursos pensados para o dia a dia corrido do varejo — fáceis de aprender e rápidos de
            operar.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ title, description, icon: Icon }) => (
            <div
              key={title}
              className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:border-[#0EA5E9]/60 hover:shadow-lg"
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B162C] text-[#38BDF8] shadow-sm transition-all duration-200 group-hover:scale-105 group-hover:bg-[#0EA5E9] group-hover:text-white">
                <Icon className="h-6 w-6" strokeWidth={2} />
              </div>
              <h3 className="text-lg font-bold text-[#0B162C]">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
