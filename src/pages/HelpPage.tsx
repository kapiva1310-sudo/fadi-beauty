import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Package, Palette, Plus, RotateCcw, Search, Truck } from 'lucide-react';

interface FaqItem {
  q: string;
  a: string;
}

interface FaqSection {
  id: string;
  title: string;
  icon: typeof Truck;
  items: FaqItem[];
}

const SECTIONS: FaqSection[] = [
  {
    id: 'tons',
    title: 'Tons & produtos',
    icon: Palette,
    items: [
      {
        q: 'Como descubro o meu tom?',
        a: 'Acesse “Descubra seu tom”. Você pode usar uma foto — analisada somente no seu navegador, sem envio para servidores — ou escolher manualmente entre 14 modelos de referência e indicar seu subtom. Em seguida, mostramos o tom ideal de cada produto.',
      },
      {
        q: 'O que significam as letras nos códigos dos tons?',
        a: 'O número indica a profundidade (do 01, mais claro, ao 24, mais profundo) e a letra indica o subtom: F para frio, N para neutro, Q para quente e O para oliva.',
      },
      {
        q: 'A base funciona em peles com albinismo e em peles retintas?',
        a: 'Sim. A escala FADI foi desenvolvida a partir dos extremos: os tons mais claros não puxam para o laranja e não oxidam, e os tons mais profundos não deixam aspecto acinzentado.',
      },
      {
        q: 'Os produtos são veganos e cruelty-free?',
        a: 'Toda a linha é vegana, cruelty-free e dermatologicamente testada. As fórmulas não levam parabenos nem fragrância adicionada.',
      },
      {
        q: 'Como funciona o teste virtual?',
        a: 'O teste virtual aplica a cor do produto sobre um modelo ilustrado ou sobre a sua própria foto, por zonas do rosto. Você ajusta a intensidade e compara o antes e depois. As cores na tela são uma aproximação: a iluminação e o brilho do monitor podem alterar a percepção.',
      },
    ],
  },
  {
    id: 'entregas',
    title: 'Pedidos & entregas',
    icon: Truck,
    items: [
      {
        q: 'Qual é o prazo de envio?',
        a: 'Os pedidos são preparados em até 2 dias úteis. O prazo de entrega varia conforme a região e é informado no checkout antes da finalização.',
      },
      {
        q: 'Quando o frete é grátis?',
        a: 'Em compras acima de R$ 249 para todo o Brasil, na modalidade padrão.',
      },
      {
        q: 'Como acompanho meu pedido?',
        a: 'Na área “Minha conta” você encontra o histórico e o status dos seus pedidos.',
      },
      {
        q: 'Vocês embrulham para presente?',
        a: 'Sim. No checkout, escolha a opção de embrulho: o pedido segue em caixa colecionável com cartão para mensagem.',
      },
    ],
  },
  {
    id: 'trocas',
    title: 'Trocas & devoluções',
    icon: RotateCcw,
    items: [
      {
        q: 'Posso trocar se o tom não ficar perfeito?',
        a: 'Pode. Você tem até 30 dias após o recebimento para trocar a tonalidade, mesmo com o produto aberto. A primeira troca de tom é por nossa conta.',
      },
      {
        q: 'E se eu me arrepender da compra?',
        a: 'Você pode desistir da compra em até 7 dias após o recebimento, com o produto lacrado, conforme o Código de Defesa do Consumidor. O reembolso é feito no mesmo meio de pagamento.',
      },
      {
        q: 'Recebi um produto com defeito. O que faço?',
        a: 'Fale com a gente pela área “Minha conta” em até 30 dias. Enviamos um produto novo sem custo algum.',
      },
    ],
  },
  {
    id: 'pagamento',
    title: 'Pagamento',
    icon: Package,
    items: [
      {
        q: 'Quais formas de pagamento são aceitas?',
        a: 'Pix, cartões de crédito Visa, Mastercard e Elo (em até 3x sem juros) e boleto bancário.',
      },
      {
        q: 'Esta loja faz cobranças reais?',
        a: 'Não. Esta é uma loja demonstrativa: o checkout simula todo o processo, mas nenhuma cobrança é realizada.',
      },
    ],
  },
];

export const HelpPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState<string | null>(`${SECTIONS[0].id}-0`);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SECTIONS;
    return SECTIONS.map((s) => ({
      ...s,
      items: s.items.filter((i) => `${i.q} ${i.a}`.toLowerCase().includes(q)),
    })).filter((s) => s.items.length > 0);
  }, [query]);

  return (
    <div>
      <section className="border-b border-[#1E1428]/[0.08]">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:py-24">
          <span className="fadi-eyebrow">Central de ajuda</span>
          <h1 className="mt-5 font-headline text-4xl font-medium leading-[1.08] text-[#1E1428] sm:text-5xl">
            Como podemos ajudar?
          </h1>
          <div className="relative mx-auto mt-10 max-w-xl">
            <Search className="pointer-events-none absolute left-5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1E1428]/60" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Busque por tom, entrega, troca…"
              className="fadi-input !py-4 pl-12"
              aria-label="Buscar nas perguntas frequentes"
            />
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#1E1428]/10 bg-white px-4 py-2 text-xs font-semibold text-[#1E1428]/85 transition hover:border-[#1E1428]/40 hover:text-[#1E1428]"
              >
                <s.icon className="h-3.5 w-3.5 text-[#A67C37]" />
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        {filtered.length === 0 && (
          <p className="text-center text-sm text-[#1E1428]/80">
            Nenhuma pergunta encontrada para “{query}”.
          </p>
        )}

        <div className="space-y-16">
          {filtered.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-32">
              <h2 className="flex items-center gap-3 font-display text-3xl font-medium text-[#1E1428]">
                <section.icon className="h-5 w-5 text-[#A67C37]" strokeWidth={1.6} />
                {section.title}
              </h2>
              <div className="mt-6 divide-y divide-[#1E1428]/10 border-y border-[#1E1428]/10">
                {section.items.map((item, i) => {
                  const key = `${section.id}-${i}`;
                  const isOpen = open === key || query.trim().length > 0;
                  return (
                    <div key={key}>
                      <button
                        type="button"
                        onClick={() => setOpen(open === key ? null : key)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-6 py-5 text-left"
                      >
                        <span className="text-base font-semibold text-[#1E1428]">{item.q}</span>
                        {isOpen ? (
                          <Minus className="h-4 w-4 shrink-0" />
                        ) : (
                          <Plus className="h-4 w-4 shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <p className="pb-6 pr-10 text-sm leading-relaxed text-[#1E1428]/85">{item.a}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-20 rounded-[28px] bg-[#1E1428] p-10 text-center text-[#FBF7F2]">
          <h2 className="font-headline text-3xl font-medium">Ainda em dúvida sobre o seu tom?</h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-white/75">
            Em dois minutos você descobre sua profundidade e subtom — e vê o tom ideal de cada
            produto.
          </p>
          <Link to="/descubra-seu-tom" className="fadi-btn-gold mt-8">
            Descobrir meu tom <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
