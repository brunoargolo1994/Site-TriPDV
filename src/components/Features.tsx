import { useState } from 'react';
import {
  Zap,
  QrCode,
  Receipt,
  FileUp,
  LayoutDashboard,
  Users,
  Package,
  DollarSign,
  Wallet,
  Truck,
  Printer,
  ShieldCheck,
  Check,
} from 'lucide-react';

type FeatureCategory = 'all' | 'pdv' | 'fiscal_compras' | 'estoque_financeiro' | 'gestao_crm';

interface FeatureItem {
  title: string;
  category: Exclude<FeatureCategory, 'all'>;
  categoryLabel: string;
  description: string;
  highlights: string[];
  icon: typeof Zap;
  planTag?: string;
}

const categories: { key: FeatureCategory; label: string }[] = [
  { key: 'all', label: 'Todos os Módulos (12)' },
  { key: 'pdv', label: 'Vendas & PDV' },
  { key: 'fiscal_compras', label: 'Fiscal & Compras' },
  { key: 'estoque_financeiro', label: 'Estoque & Financeiro' },
  { key: 'gestao_crm', label: 'Dashboard, CRM & Segurança' },
];

const features: FeatureItem[] = [
  {
    title: 'Frente de Caixa (PDV) & Leitor de Código de Barras',
    category: 'pdv',
    categoryLabel: 'Vendas & PDV',
    description:
      'Atendimento ultrarrápido no balcão com lançamento automático por leitor USB/Bluetooth — bipou, entrou no carrinho.',
    highlights: [
      'Atalho de quantidade (ex.: 5* + código) e bip sonoro',
      'Venda unitária, por peso (100g/kg) e grupos de adicionais',
      'Múltiplas formas de pagamento na mesma venda com troco automático',
    ],
    icon: Zap,
  },
  {
    title: 'Pix Próprio & Confirmação Automática',
    category: 'pdv',
    categoryLabel: 'Vendas & PDV',
    description:
      'Receba 100% do Pix direto na conta do seu comércio, sem intermediários nem taxas extras do TriPDV.',
    highlights: [
      'QR Code BR Code estático compatível com qualquer banco',
      'Integração Mercado Pago OAuth com baixa automática no caixa',
      'Botão Copia e Cola + teste de QR Code (R$ 1,00) nas configurações',
    ],
    icon: QrCode,
  },
  {
    title: 'Fiscal — Emissão de NFC-e (Modelo 65)',
    category: 'fiscal_compras',
    categoryLabel: 'Fiscal & Compras',
    planTag: 'Profissional+',
    description:
      'Emissão de Cupom Fiscal integrada à Focus NFe com preenchimento automático de CNPJ e CEP e transparência de impostos.',
    highlights: [
      'DANFE NFC-e térmico (58mm/80mm) com QR Code real e XML',
      'Lei da Transparência (12.741/2012) com importação de tabela IBPT',
      'CPF/CNPJ na nota, reenvio de rejeitadas e cancelamento com justificativa',
    ],
    icon: Receipt,
  },
  {
    title: 'Compras com Importação de XML (NF-e)',
    category: 'fiscal_compras',
    categoryLabel: 'Fiscal & Compras',
    planTag: 'Profissional+',
    description:
      'Importe o XML das notas de fornecedores em segundos e mantenha estoque, custo e financeiro sincronizados.',
    highlights: [
      'Vínculo automático por EAN/nome ou criação rápida de novos produtos',
      'Fator de conversão (caixa → unidade) com recálculo de custo unitário',
      'Lançamento automático das duplicatas no Contas a Pagar',
    ],
    icon: FileUp,
  },
  {
    title: 'Dashboard Gerencial em Tempo Real',
    category: 'gestao_crm',
    categoryLabel: 'Dashboard & CRM',
    description:
      'Painel executivo ao vivo com filtro por período, comparativo percentual automático e visão completa da operação.',
    highlights: [
      'Evolução de vendas (hora a hora ou dia a dia) e rosca de pagamentos',
      'Faturamento, ticket médio, lucro bruto estimado e Top 5 produtos',
      'Status do caixa ao vivo, alertas de estoque e saúde fiscal/CRM',
    ],
    icon: LayoutDashboard,
  },
  {
    title: 'CRM de Inteligência de Vendas e Retenção',
    category: 'gestao_crm',
    categoryLabel: 'Dashboard & CRM',
    planTag: 'Profissional+',
    description:
      'Transforme o histórico de vendas em recompra: descubra quem são seus VIPs e reative clientes sumidos pelo WhatsApp.',
    highlights: [
      'Segmentação automática: Ativos, VIPs (Top 20%), Em Risco (+30d) e Inativos (+60d)',
      'Ficha 360º com LTV, ticket médio, frequência e Top 3 produtos',
      'Envio via WhatsApp com 3 modelos editáveis e timeline automática',
    ],
    icon: Users,
  },
  {
    title: 'Estoque Inteligente, Insumos e Ficha Técnica (CMV)',
    category: 'estoque_financeiro',
    categoryLabel: 'Estoque & Financeiro',
    description:
      'Controle rigoroso de mercadorias e insumos brutos com baixa automática na venda e proteção contra furo de estoque.',
    highlights: [
      'Trava automática de venda para produtos com estoque zerado',
      'Ficha Técnica (BOM) com cálculo automático de CMV e Custo Médio',
      'Alertas de estoque mínimo e registro de perdas ou recontagens',
    ],
    icon: Package,
  },
  {
    title: 'Controle de Caixa por Turno',
    category: 'estoque_financeiro',
    categoryLabel: 'Estoque & Financeiro',
    description:
      'Acompanhe cada centavo da gaveta desde a abertura até a conferência de fechamento, sem sair do sistema.',
    highlights: [
      'Abertura rápida com fundo de caixa e responsável pelo turno',
      'Sangrias, suprimentos e despesas de balcão registradas na hora',
      'Resumo automático de saldo esperado por forma de pagamento',
    ],
    icon: DollarSign,
  },
  {
    title: 'Financeiro, Contas a Pagar e DRE Simplificado',
    category: 'estoque_financeiro',
    categoryLabel: 'Estoque & Financeiro',
    planTag: 'Profissional / Premium',
    description:
      'Organize despesas fixas e operacionais, acompanhe o lucro real do negócio e exporte relatórios gerenciais.',
    highlights: [
      'Contas a pagar (aluguel, energia, fornecedores) com status pago/aberto',
      'DRE Simplificado: Faturamento − CMV − Despesas Fixas e de Caixa',
      'Desempenho por operador de caixa e histórico de vendas detalhado',
    ],
    icon: Wallet,
  },
  {
    title: 'Fornecedores e Catálogo Completo de Produtos',
    category: 'fiscal_compras',
    categoryLabel: 'Fiscal & Compras',
    description:
      'Centralize fornecedores e produtos com fotos, impostos por item, EAN, NCM, CFOP, CSOSN e busca instantânea.',
    highlights: [
      'Cadastro automático de fornecedores durante a importação de XML',
      'Exibição transparente de imposto incluído ou acrescido no preço',
      'Duplicação rápida de produtos e busca por nome, EAN ou NCM',
    ],
    icon: Truck,
  },
  {
    title: 'Impressão Térmica Silenciosa (58mm e 80mm)',
    category: 'pdv',
    categoryLabel: 'Vendas & PDV',
    description:
      'Imprima cupons fiscais (DANFE NFC-e) e comprovantes de venda de forma limpa e instantânea na sua impressora térmica.',
    highlights: [
      'Integração nativa com QZ Tray para impressão silenciosa em 1 clique',
      'Fallback automático pelo navegador com layout otimizado 58mm/80mm',
      'Reimpressão rápida de qualquer cupom no histórico Fiscal',
    ],
    icon: Printer,
  },
  {
    title: 'Segurança, Permissões, PIN Gerencial e Auditoria',
    category: 'gestao_crm',
    categoryLabel: 'Segurança & Equipe',
    description:
      'Dê autonomia para sua equipe vender no caixa mantendo o controle total das decisões críticas nas mãos do gestor.',
    highlights: [
      'Perfis Administrador e Operacional com restrição automática de telas',
      'Senha Gerencial (PIN) para autorizar descontos e estornos de venda',
      'Log completo de auditoria, senha provisória no 1º acesso e logo da sua loja',
    ],
    icon: ShieldCheck,
  },
];

export default function Features() {
  const [activeCategory, setActiveCategory] = useState<FeatureCategory>('all');

  const visibleFeatures =
    activeCategory === 'all'
      ? features
      : features.filter((item) => item.category === activeCategory);

  return (
    <section id="funcionalidades" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-sky-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0284C7]">
            Ecossistema Completo TriPDV
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B162C] sm:text-4xl">
            Tudo o que o seu comércio precisa em um só sistema
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Do leitor de código de barras no balcão ao Cupom Fiscal (NFC-e), importação de XML,
            CRM de retenção e Dashboard em tempo real — simples de usar e pronto para crescer com você.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setActiveCategory(cat.key)}
              className={`rounded-xl px-4 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                activeCategory === cat.key
                  ? 'bg-[#0B162C] text-white shadow-md shadow-[#0B162C]/15'
                  : 'border border-slate-200 bg-[#F8FAFC] text-slate-600 hover:border-[#0EA5E9]/50 hover:text-[#0B162C]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleFeatures.map(
            ({ title, categoryLabel, description, highlights, icon: Icon, planTag }) => (
              <div
                key={title}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:border-[#0EA5E9]/60 hover:shadow-lg"
              >
                <div className="mb-4 flex items-start justify-between gap-2">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B162C] text-[#38BDF8] shadow-sm transition-all duration-200 group-hover:scale-105 group-hover:bg-[#0EA5E9] group-hover:text-white">
                    <Icon className="h-6 w-6" strokeWidth={2} />
                  </div>
                  <div className="flex flex-wrap justify-end gap-1.5">
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-600">
                      {categoryLabel}
                    </span>
                    {planTag && (
                      <span className="rounded-full bg-sky-50 border border-sky-200 px-2.5 py-1 text-[10px] font-bold text-[#0284C7]">
                        {planTag}
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="text-base font-extrabold leading-snug text-[#0B162C] sm:text-lg">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>

                <ul className="mt-4 flex-1 space-y-2 border-t border-slate-100 pt-4">
                  {highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-600"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-sky-50 text-[#0EA5E9]">
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
