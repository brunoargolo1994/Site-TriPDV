import {
  ShoppingBasket,
  Croissant,
  Beef,
  Pill,
  Shirt,
  IceCreamCone,
} from 'lucide-react';

const segments = [
  { name: 'Mercadinhos e Empórios', icon: ShoppingBasket },
  { name: 'Padarias', icon: Croissant },
  { name: 'Açougues', icon: Beef },
  { name: 'Farmácias', icon: Pill },
  { name: 'Lojas de Roupas', icon: Shirt },
  { name: 'Açaíterias e Sorveterias', icon: IceCreamCone },
];

export default function Segments() {
  return (
    <section id="segmentos" className="border-b border-slate-200/80 bg-[#F8FAFC] py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0EA5E9]">
            Segmentos atendidos
          </p>
          <h2 className="mt-2 text-xl font-bold text-[#0B162C] sm:text-2xl">
            Tecnologia simples e eficiente para quem vive do comércio
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
          {segments.map(({ name, icon: Icon }) => (
            <div
              key={name}
              className="group flex flex-col items-center justify-center rounded-2xl border border-slate-200/90 bg-white px-4 py-5 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#0EA5E9]/50 hover:shadow-md"
            >
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-[#0EA5E9] transition-colors duration-200 group-hover:bg-[#0EA5E9] group-hover:text-white">
                <Icon className="h-6 w-6" strokeWidth={1.9} />
              </div>
              <span className="text-xs font-semibold leading-snug text-slate-700 sm:text-sm">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
