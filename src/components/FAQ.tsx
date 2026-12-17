import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Como funciona o teste grátis?',
    answer:
      'Você cria sua conta em poucos instantes e testa o TriPDV gratuitamente por 7 dias com acesso real ao sistema — sem precisar cadastrar cartão de crédito. Ao final do período, você escolhe o plano que melhor atende ao seu comércio.',
  },
  {
    question: 'Preciso instalar algum programa pesado no computador?',
    answer:
      'Não! O TriPDV funciona direto no navegador, 100% em nuvem. Basta um computador, notebook ou tablet com acesso à internet para operar o caixa e acompanhar suas vendas de qualquer lugar, sem instalações demoradas ou servidores locais.',
  },
  {
    question: 'Funciona com leitor de código de barras e impressora térmica?',
    answer:
      'Sim! O TriPDV é compatível com leitores de código de barras USB/Bluetooth (padrão teclado) e impressoras térmicas não fiscais de 58mm ou 80mm configuradas no seu computador, agilizando o atendimento no balcão.',
  },
  {
    question: 'Vocês ajudam na implantação e no cadastro inicial?',
    answer:
      'Com certeza. Além do suporte próximo para tirar dúvidas no dia a dia, oferecemos planos de implantação orientada (Básica e Profissional) para apoiar você na configuração inicial, cadastro de produtos e treinamento da equipe.',
  },
  {
    question: 'Posso cancelar quando quiser?',
    answer:
      'Sim, sem letras miúdas e sem fidelidade obrigatória nos planos mensais. Você tem total liberdade para fazer upgrade, downgrade ou cancelar sua assinatura quando achar melhor.',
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
