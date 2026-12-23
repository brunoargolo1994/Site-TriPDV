import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Como funciona o teste grátis?',
    answer:
      'Você cria sua conta em menos de 1 minuto e testa o TriPDV gratuitamente por 7 dias com acesso real ao sistema — sem precisar cadastrar cartão de crédito. Ao final do período, você escolhe o plano que melhor atende ao seu comércio.',
  },
  {
    question: 'O TriPDV emite Cupom Fiscal (NFC-e) e importa XML de compras?',
    answer:
      'Sim! Nos planos Profissional e Premium você emite NFC-e (Modelo 65) pela integração Focus NFe usando a conta da sua empresa, com consulta automática de CNPJ e CEP, impressão do DANFE térmico (58mm ou 80mm) com QR Code e destaque dos impostos da Lei 12.741/2012 (IBPT). Também é possível importar o XML da NF-e de compras para cadastrar/atualizar estoque, custo médio, fornecedores e contas a pagar automaticamente.',
  },
  {
    question: 'O dinheiro das vendas no Pix cai direto na minha conta?',
    answer:
      'Sim, 100% direto na conta bancária do seu estabelecimento, sem taxas extras do TriPDV. Você pode configurar sua chave Pix de qualquer banco (BR Code dinâmico por valor da venda) ou conectar sua conta Mercado Pago (OAuth) para confirmação automática de pagamento direto na tela do caixa.',
  },
  {
    question: 'Funciona com leitor de código de barras e impressora térmica?',
    answer:
      'Sim! O TriPDV reconhece qualquer leitor de código de barras USB ou Bluetooth (modo teclado) com lançamento direto no carrinho, bip sonoro e atalho de multiplicação (ex.: 5*código). Para impressão, funciona com impressoras térmicas de 58mm e 80mm tanto via QZ Tray (impressão silenciosa automática) quanto pelo navegador.',
  },
  {
    question: 'Como funciona o CRM de retenção e o controle da equipe?',
    answer:
      'O CRM analisa automaticamente suas vendas para identificar clientes VIPs (top 20% do faturamento ou recorrentes) e sinalizar quem está há mais de 30 ou 60 dias sem comprar, permitindo enviar mensagens pelo WhatsApp com modelos prontos e histórico de contatos. Já no controle de equipe, você separa acessos de Administrador e Operacional e define uma Senha Gerencial (PIN) para autorizar descontos e estornos.',
  },
  {
    question: 'Preciso instalar algum programa pesado no computador?',
    answer:
      'Não! O TriPDV funciona direto no navegador, 100% em nuvem, e também conta com suporte para uso em computador desktop. Basta internet para operar o caixa e acompanhar o Dashboard em tempo real de qualquer lugar.',
  },
  {
    question: 'Vocês ajudam na implantação e posso cancelar quando quiser?',
    answer:
      'Sim! Oferecemos suporte próximo pelo WhatsApp (11) 91355-7133 e planos opcionais de implantação orientada para configurar produtos e treinar sua equipe. Não há fidelidade obrigatória nos planos mensais — você tem total liberdade para fazer upgrade ou cancelar quando quiser.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="duvidas" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-sky-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0284C7]">
            Dúvidas Frequentes
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B162C] sm:text-4xl">
            Perguntas frequentes sobre o TriPDV
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Respostas diretas para você começar com tranquilidade.
          </p>
        </div>

        <div className="mt-12 space-y-3.5">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${
                  isOpen
                    ? 'border-[#0EA5E9]/50 bg-[#F8FAFC] shadow-sm'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-base font-bold text-[#0B162C]">{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#0EA5E9] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  className={`grid transition-all duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
