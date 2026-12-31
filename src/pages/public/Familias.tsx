import {
  BookOpen,
  Brain,
  CalendarCheck,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Compass,
  FileCheck2,
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { PublicLayout } from "@/components/public/PublicLayout";
import { GoogleReviewsBand } from "@/components/public/GoogleReviewsBand";
import { getWhatsAppUrl, SERCLIN } from "@/data/serclin";
import heroBg from "@/assets/hero-bg.jpg";
import logoMark from "@/assets/logo-serclin.png";

const INDICATIONS = [
  "Dificuldades persistentes de atenção, memória, organização ou planejamento",
  "Queixas escolares de aprendizagem, leitura, escrita ou baixo rendimento",
  "Suspeita de TDAH, TEA ou outras condições do neurodesenvolvimento",
  "Dificuldade em lidar com emoções, regras, frustrações ou convivência social",
  "Mudanças cognitivas ou queixas de memória em adultos e idosos",
  "Quem já tem um documento ou laudo anterior e não sabe como agir a partir dele",
];

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Escuta e história",
    description:
      "A queixa é levantada com a família e com a escola quando aplicável, definindo exatamente o que investigar.",
    icon: CalendarCheck,
  },
  {
    number: "02",
    title: "Testagem individualizada",
    description:
      "De 6 a 8 sessões de aplicação dos instrumentos escolhidos para a pergunta daquela avaliação, sem pacote fixo.",
    icon: ClipboardCheck,
  },
  {
    number: "03",
    title: "Análise e laudo técnico",
    description:
      "Cruzamento entre escores, observação clínica, relato da família e escola. Laudo entregue em até 30 dias após a última sessão.",
    icon: FileCheck2,
  },
  {
    number: "04",
    title: "Devolutiva e plano de 30 dias",
    description:
      "Conversa em linguagem clara com plano escrito, relatório escolar, Guia de Bolso dos Primeiros 30 Dias e ajuste em 30 dias.",
    icon: MessageCircle,
  },
];

const MODALITIES_TOP = [
  {
    title: "Avaliação Neuropsicológica Completa",
    description:
      "Investiga atenção, memória, linguagem, funções executivas, visuoconstrução e comportamento, comparando funções e cruzando informação da família com a da escola.",
    format:
      "De 6 a 8 sessões de testagem, laudo em até 30 dias após a última sessão de testagem, devolutiva com plano escrito, relatório escolar, devolutiva de ajuste em 30 dias e Guia de Bolso dos Primeiros 30 Dias. Não exige encaminhamento médico.",
    icon: Brain,
  },
  {
    title: "Triagem Neuropsicológica Inicial",
    description:
      "Sessão única de 40 minutos com a responsável técnica, para quem ainda não consegue decidir sobre a avaliação completa.",
    format:
      "Sessão única, com declaração de orientação por escrito. Gerar declaração não é gerar laudo, e a diferença é explicada na devolutiva.",
    icon: Compass,
  },
  {
    title: "Programa de Intervenção de 12 Semanas",
    description:
      "Acompanhamento estruturado, com doze sessões, encontros de orientação familiar, relatório de evolução e articulação com a escola.",
    format: "Doze semanas, com ajuste a cada encontro.",
    icon: CalendarCheck,
  },
  {
    title: "Psicoterapia individual",
    description:
      "Acompanhamento clínico com a psicóloga Débora, para quem precisa de continuidade e não de investigação.",
    format: "Sessões de 40 minutos, avulsas ou em pacote.",
    icon: HeartHandshake,
  },
];

const MODALITIES_BOTTOM = [
  {
    title: "Psicopedagogia",
    description: "Apoio à aprendizagem e à habilidade acadêmica, com o Prof. Ramiro Mendes.",
    format: "Sessões de 40 minutos, avulsas ou em pacote.",
    icon: BookOpen,
  },
  {
    title: "Grupo de Habilidades Sociais, infantil",
    description:
      "Grupo pequeno para crianças de 5 a 12 anos, em turmas separadas por faixa de desenvolvimento, que trabalha espera de vez, seguimento de regra, resolução de conflito e regulação emocional.",
    format:
      "Doze encontros semanais de 90 minutos às segundas-feiras, com duas devolutivas de família, relatório comparativo, contato estruturado com a escola, plano de manutenção de doze meses e certificado. Exige avaliação neuropsicológica feita na clínica. Não é terapia de grupo.",
    icon: Users,
  },
  {
    title: "Mapa Cognitivo Adulto",
    description:
      "Três encontros para adultos que já fizeram avaliação na clínica e querem entender como o próprio funcionamento aparece no trabalho, com um documento de perfil cognitivo e três alavancas práticas.",
    format:
      "Três encontros de 90 minutos em grupo pequeno, com conversa individual antes do primeiro encontro e devolutiva individual no fim.",
    icon: Sparkles,
  },
];

const DIFFERENTIATORS = [
  {
    title: "Protocolo próprio de testagem global",
    text: "Construído a partir de mais de 2.500 laudos emitidos, escolhendo instrumentos pela pergunta do caso — nunca uma bateria genérica.",
  },
  {
    title: "Prazo declarado por escrito",
    text: "Laudo em até 30 dias após a última sessão de testagem, com escopo e entregáveis claros antes de iniciar.",
  },
  {
    title: "Devolutiva que orienta a prática",
    text: "Plano escrito, relatório escolar mediante autorização e devolutiva de ajuste em 30 dias para que o documento gere ação.",
  },
];

const FAMILY_FAQS = [
  {
    q: "Preciso de encaminhamento médico para fazer a avaliação?",
    a: "Não. A Avaliação Neuropsicológica Completa não exige encaminhamento médico. A primeira conversa com a equipe serve para entender a queixa e indicar o caminho adequado.",
  },
  {
    q: "Quantas sessões dura a avaliação e qual o prazo do laudo?",
    a: "A Avaliação Neuropsicológica Completa envolve de 6 a 8 sessões de testagem, com entrega do laudo em até 30 dias após a última sessão de testagem, seguida de devolutiva com plano escrito.",
  },
  {
    q: "Qual a diferença entre a Triagem Inicial e a Avaliação Completa?",
    a: "A Triagem Neuropsicológica Inicial é uma sessão única de 40 minutos com a responsável técnica e emite uma declaração de orientação por escrito — ela não substitui o laudo da avaliação completa.",
  },
  {
    q: "O laudo serve para CIPTEA, BPC/LOAS ou adaptações escolares?",
    a: "O laudo neuropsicológico pode fundamentar pedidos de CIPTEA, de BPC/LOAS, de isenções e de adaptações escolares, conforme perícia. O laudo fundamenta o pedido e não define o resultado, porque a decisão é de órgão público.",
  },
  {
    q: "O Grupo de Habilidades Sociais é terapia de grupo?",
    a: "Não. O Grupo de Habilidades Sociais infantil (5 a 12 anos) não é terapia de grupo: é um programa estruturado de 12 encontros semanais focado em espera de vez, seguimento de regra, resolução de conflito e regulação emocional, exigindo avaliação neuropsicológica prévia na clínica.",
  },
  {
    q: "A escola recebe o laudo clínico da criança?",
    a: "O laudo clínico é sigiloso e entregue à família. A escola recebe o relatório escolar com orientações pedagógicas aplicáveis em sala, sempre mediante autorização formal da família.",
  },
];

export default function Familias() {
  return (
    <PublicLayout>
      {/* 1. HERO EDITORIAL MARINHO & DOURADO (referência Behance) */}
      <section className="relative overflow-hidden bg-[#071a38] pt-28 pb-28 sm:pt-36 sm:pb-36 text-white rounded-b-[32px] sm:rounded-b-[48px]">
        {/* Iluminação radial e arcos dourados sutis */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 20% 25%, rgba(28, 78, 155, 0.35), transparent 55%), radial-gradient(ellipse at 85% 60%, rgba(212, 168, 75, 0.16), transparent 50%)",
          }}
          aria-hidden="true"
        />
        {/* Marca d'água da árvore do logo em branco translúcido ao fundo */}
        <img
          src={logoMark}
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -left-36 sm:-left-44 top-1/2 -translate-y-1/2 h-[540px] sm:h-[680px] w-auto object-contain brightness-0 invert opacity-[0.075]"
        />
        <svg
          className="pointer-events-none absolute right-0 top-0 h-full w-full opacity-35"
          viewBox="0 0 1200 700"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M420 720 C 760 560, 960 320, 1220 -20"
            stroke="url(#goldArc1)"
            strokeWidth="2.5"
          />
          <path
            d="M640 720 C 900 590, 1080 410, 1240 160"
            stroke="url(#goldArc1)"
            strokeWidth="1.5"
            opacity="0.65"
          />
          <defs>
            <linearGradient id="goldArc1" x1="420" y1="720" x2="1220" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#c29032" stopOpacity="0.1" />
              <stop offset="0.5" stopColor="#e8c266" stopOpacity="0.9" />
              <stop offset="1" stopColor="#c29032" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>

        <div className="relative mx-auto max-w-[1160px] px-5 grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-sm">
              <Brain className="h-3.5 w-3.5 text-[#e8c266]" aria-hidden="true" />
              <span>Avaliação Neuropsicológica Completa • {SERCLIN.responsible.crp}</span>
            </div>

            <h1 className="mt-6 font-['Playfair_Display',Georgia,serif] text-3xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.1] tracking-tight text-white">
              Avaliação, laudo e acompanhamento para{" "}
              <span className="serclin-gold-text">crianças, adolescentes e adultos.</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-300 max-w-xl">
              Para quem está em dúvida sobre o que está acontecendo, ou para quem já tem um
              documento e não sabe o que fazer com ele. Atendimento em Rio Branco e entornos sob
              responsabilidade técnica da Dra. Helenara Chaves ({SERCLIN.responsible.crp}).
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={getWhatsAppUrl("familias")}
                target="_blank"
                rel="noopener noreferrer"
                className="serclin-btn-gold"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Falar no WhatsApp</span>
              </a>
              <span className="text-xs text-slate-300/80">
                Não exige encaminhamento médico
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-[400px]">
              <div className="overflow-hidden rounded-[28px] border border-[#d4a84b]/35 bg-[#0c2344] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.65)]">
                <img
                  src={heroBg}
                  alt="Atendimento clínico no Instituto SerClin em Rio Branco"
                  className="h-[380px] sm:h-[430px] w-full object-cover"
                />
              </div>
              {/* Selo circular institucional */}
              <div className="absolute -bottom-5 -left-4 sm:-left-6 flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#e8c266]/80 bg-white p-3.5 shadow-xl">
                <img src={logoMark} alt="Selo Instituto SerClin" className="h-full w-full object-contain" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CARD FLUTUANTE SOBREPOSTO COM CHEVRON DOURADO */}
      <section className="serclin-pattern-light pb-16 sm:pb-24">
        <div className="mx-auto max-w-[920px] px-5 -mt-14 sm:-mt-16 relative z-10">
          <div className="relative rounded-2xl border border-[#d4a84b]/25 bg-[#081b38] px-7 py-9 sm:px-12 sm:py-11 text-center text-white shadow-[0_24px_50px_-20px_rgba(7,26,56,0.55)]">
            <h2 className="font-['Playfair_Display',Georgia,serif] text-2xl sm:text-3xl font-semibold text-white">
              Quando é preciso fazer uma{" "}
              <span className="serclin-gold-text">Avaliação Neuropsicológica?</span>
            </h2>
            <p className="mt-4 mx-auto max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300">
              A avaliação neuropsicológica investiga atenção, memória, linguagem, funções
              executivas, visuoconstrução e comportamento — comparando funções e cruzando a escuta
              da família com as informações da escola.
            </p>
            <div
              className="absolute left-1/2 -bottom-4 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-[#d4a84b]/40 bg-[#081b38] text-[#e8c266]"
              aria-hidden="true"
            >
              <ChevronDown className="h-4 w-4" />
            </div>
          </div>
        </div>

        {/* 3. QUANDO É INDICADA (Grid 2x3 com quadrado dourado >) */}
        <div className="mx-auto max-w-[1040px] px-5 pt-16 sm:pt-20">
          <h2 className="text-center font-['Playfair_Display',Georgia,serif] text-2xl sm:text-3xl font-semibold text-[#071a38]">
            Ela é recomendada em situações como:
          </h2>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {INDICATIONS.map((item) => (
              <div
                key={item}
                className="flex items-center gap-4 rounded-xl border border-[#e5e9f2] bg-white px-5 py-4 shadow-[0_6px_20px_-14px_rgba(7,26,56,0.18)]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#c29032] to-[#e8c266] text-white shadow-sm">
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="text-sm sm:text-[15px] font-medium leading-snug text-[#1e293b]">
                  {item}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-8 mx-auto max-w-xl text-center text-sm sm:text-base text-[#475569]">
            A primeira conversa serve para entender o caso e indicar o caminho, com{" "}
            <strong className="text-[#071a38]">escopo escrito e prazo declarado</strong>.
          </p>

          <div className="mt-7 flex justify-center">
            <a
              href={getWhatsAppUrl("familias")}
              target="_blank"
              rel="noopener noreferrer"
              className="serclin-btn-gold"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>
        </div>

        {/* 4. COMO FUNCIONA — BLOCO MARINHO FLUTUANTE COM TIMELINE VERTICAL 01-04 */}
        <div className="relative mx-auto max-w-[1160px] px-5 pt-20 sm:pt-28">
          <div
            className="pointer-events-none select-none text-center font-['Playfair_Display',Georgia,serif] text-[72px] sm:text-[130px] font-bold leading-none tracking-tight text-[#071a38]/[0.045] -mb-8 sm:-mb-12"
            aria-hidden="true"
          >
            SerClin
          </div>

          <div className="relative overflow-hidden rounded-[28px] bg-[#071a38] px-6 py-12 sm:px-12 sm:py-16 text-white shadow-[0_30px_70px_-28px_rgba(7,26,56,0.65)]">
            <div className="grid gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-medium text-slate-200">
                  Como Funciona
                </span>
                <h2 className="mt-5 font-['Playfair_Display',Georgia,serif] text-3xl sm:text-4xl font-semibold leading-[1.15] text-white">
                  O <span className="serclin-gold-text">processo</span> acontece de forma organizada
                  e transparente:
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                  Um percurso estruturado em quatro etapas para responder à pergunta clínica da
                  família com método, prazo e documento.
                </p>
              </div>

              <div className="lg:col-span-7 relative">
                <div
                  className="hidden sm:block absolute left-[22px] top-6 bottom-6 w-px bg-white/15"
                  aria-hidden="true"
                />
                <div className="space-y-4">
                  {PROCESS_STEPS.map((step) => {
                    const Icon = step.icon;
                    return (
                      <div key={step.number} className="flex items-center gap-4 sm:gap-5">
                        <div className="relative z-10 hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#0c2344] font-['Playfair_Display',Georgia,serif] text-base font-semibold text-white">
                          {step.number}
                        </div>
                        <div className="flex-1 flex items-start gap-4 rounded-2xl border border-white/12 bg-white/[0.05] p-5 backdrop-blur-sm">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#c29032] to-[#e8c266] text-[#071a38] shadow-sm">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <div>
                            <h3 className="text-base font-bold text-white">
                              <span className="sm:hidden text-[#e8c266] mr-1.5">{step.number}.</span>
                              {step.title}
                            </h3>
                            <p className="mt-1 text-sm leading-relaxed text-slate-300">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. AS 7 MODALIDADES PARA FAMÍLIAS (Grid escalonado 4 em cima + 3 centralizados embaixo) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e5e9f2] bg-[#f7f8fb] px-4 py-1.5 text-xs font-medium text-[#475569]">
              <Brain className="h-3.5 w-3.5 text-[#c29032]" aria-hidden="true" />
              <span>Modalidades de atendimento</span>
            </span>
            <h2 className="mt-4 font-['Playfair_Display',Georgia,serif] text-3xl sm:text-4xl font-semibold text-[#071a38]">
              Como o Instituto SerClin{" "}
              <span className="serclin-gold-text">acompanha a sua família</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569]">
              Cada modalidade tem escopo, número de encontros e entregáveis definidos por escrito.
            </p>
          </div>

          {/* Linha 1: 4 cards */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MODALITIES_TOP.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="serclin-card-text flex flex-col rounded-2xl border border-[#e5e9f2] bg-white p-6 shadow-[0_10px_28px_-18px_rgba(7,26,56,0.22)] transition-all hover:-translate-y-0.5 hover:border-[#d4a84b]/50"
                >
                  <div className="lg:min-h-[255px] flex flex-col">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#071a38] text-[#e8c266]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-bold leading-snug text-[#071a38] lg:min-h-[44px]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-4 flex-1 flex">
                    <div className="w-full rounded-xl bg-[#f7f8fb] p-4 text-xs leading-relaxed text-[#334155] border border-[#edf0f7]">
                      <strong className="text-[#071a38]">Formato: </strong>
                      {item.format}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Linha 2: 3 cards centralizados */}
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:max-w-[960px] lg:mx-auto">
            {MODALITIES_BOTTOM.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="serclin-card-text flex flex-col rounded-2xl border border-[#e5e9f2] bg-white p-6 shadow-[0_10px_28px_-18px_rgba(7,26,56,0.22)] transition-all hover:-translate-y-0.5 hover:border-[#d4a84b]/50"
                >
                  <div className="lg:min-h-[250px] flex flex-col">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#071a38] text-[#e8c266]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-bold leading-snug text-[#071a38] lg:min-h-[44px]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-4 flex-1 flex">
                    <div className="w-full rounded-xl bg-[#f7f8fb] p-4 text-xs leading-relaxed text-[#334155] border border-[#edf0f7]">
                      <strong className="text-[#071a38]">Formato: </strong>
                      {item.format}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-10 flex justify-center">
            <a
              href={getWhatsAppUrl("familias")}
              target="_blank"
              rel="noopener noreferrer"
              className="serclin-btn-gold"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 6. FAIXA DIFERENCIAL MARINHO ESCURO */}
      <section className="bg-[#071a38] py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-[1160px] px-5 grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-medium text-slate-200">
              Diferencial técnico
            </span>
            <h2 className="mt-4 font-['Playfair_Display',Georgia,serif] text-3xl sm:text-4xl font-semibold leading-[1.15] text-white">
              Por que famílias confiam no{" "}
              <span className="serclin-gold-text">Instituto SerClin</span>
            </h2>
          </div>

          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-3">
            {DIFFERENTIATORS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/12 bg-white/[0.06] p-5 backdrop-blur-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e8c266]/40 bg-[#0c2344] text-[#e8c266]">
                  <Brain className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-sm font-bold text-white leading-snug">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. RESPONSÁVEL TÉCNICA (Layout 2 colunas com barra vertical dourada) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5 grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-[380px]">
              <div className="overflow-hidden rounded-2xl border border-[#e5e9f2] shadow-lg">
                <img
                  src={heroBg}
                  alt="Instituto SerClin — Responsável técnica Dra. Helenara Chaves"
                  className="h-[380px] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#d4a84b]/80 bg-white p-3 shadow-lg">
                <img src={logoMark} alt="Instituto SerClin" className="h-full w-full object-contain" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e5e9f2] bg-[#f7f8fb] px-3.5 py-1 text-xs font-medium text-[#475569]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#c29032]" aria-hidden="true" />
              <span>Responsável técnica</span>
            </span>

            <h2 className="font-['Playfair_Display',Georgia,serif] text-3xl sm:text-4xl font-semibold text-[#071a38]">
              {SERCLIN.responsible.name}
            </h2>
            <p className="text-sm sm:text-base font-semibold text-[#0c4a8a]">
              Neuropsicóloga | {SERCLIN.responsible.crp}
            </p>

            <p className="text-sm sm:text-base leading-relaxed text-[#475569]">
              Formação em neuropsicologia pela <strong className="text-[#071a38]">USP de São Paulo</strong>,
              mais de 10 anos de atuação clínica e mais de 2.500 laudos emitidos.
            </p>

            <div className="border-l-[3px] border-[#d4a84b] pl-4 py-1 text-sm sm:text-base leading-relaxed text-[#334155]">
              Atua em avaliação neuropsicológica de crianças, adolescentes, adultos e idosos, na
              coordenação dos grupos da clínica e no apoio técnico a escolas e organizações, ao lado
              da psicóloga clínica <strong className="text-[#071a38]">Débora</strong>, do psicopedagogo{" "}
              <strong className="text-[#071a38]">Prof. Ramiro Mendes</strong> e de{" "}
              <strong className="text-[#071a38]">Renata</strong>.
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-[#475569]">
              A prática é construída sobre um protocolo próprio de testagem global: nenhuma
              avaliação é um pacote fixo de testes, e todo documento tem dono, nome e registro.
            </p>
          </div>
        </div>
      </section>

      {/* 8. PROVA SOCIAL — AVALIAÇÕES REAIS DO GOOGLE */}
      <GoogleReviewsBand />

      {/* 8b. BENEFÍCIOS E DOCUMENTOS (Ressalva obrigatória) */}
      <section className="bg-white py-14 border-b border-[#e2e6ef]">
        <div className="mx-auto max-w-[1000px] px-5 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e5e9f2] bg-[#f7f8fb] px-3.5 py-1 text-xs font-medium text-[#b6862c]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Benefícios e documentos</span>
          </span>
          <h2 className="mt-4 font-editorial text-2xl sm:text-3xl font-medium text-[#071a38]">
            O alcance técnico do laudo neuropsicológico
          </h2>
          <div className="mt-6 rounded-2xl border border-[#e5e9f2] bg-[#f7f8fb] p-7 sm:p-8">
            <p className="text-sm sm:text-base leading-relaxed text-[#334155] max-w-3xl mx-auto">
              O laudo neuropsicológico pode fundamentar pedidos de{" "}
              <strong className="text-[#071a38]">
                CIPTEA, de BPC/LOAS, de isenções e de adaptações escolares, conforme perícia
              </strong>
              . O laudo fundamenta o pedido e não define o resultado, porque a decisão é de órgão
              público.
            </p>
          </div>
        </div>
      </section>

      {/* 9. DÚVIDAS FREQUENTES (2 colunas com quadrado dourado v — referência Behance) */}
      <section className="bg-[#f7f8fb] py-16 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-10">
            <h2 className="font-['Playfair_Display',Georgia,serif] text-3xl sm:text-4xl font-semibold text-[#071a38]">
              Dúvidas Frequentes
            </h2>
            <p className="text-sm text-[#475569]">
              Tire suas dúvidas sobre a avaliação neuropsicológica
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {FAMILY_FAQS.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl border border-[#e5e9f2] bg-white px-5 py-4 shadow-[0_6px_20px_-14px_rgba(7,26,56,0.14)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm sm:text-[15px] font-semibold text-[#071a38]">
                  <span>{item.q}</span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[#c29032] to-[#e8c266] text-white transition-transform group-open:rotate-180">
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </span>
                </summary>
                <p className="mt-3.5 text-sm leading-relaxed text-[#475569] border-t border-[#eef1f7] pt-3">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 10. BANNER FINAL DE CONVERSÃO (Como falar com a clínica) */}
      <section className="relative overflow-hidden bg-[#071a38] py-16 sm:py-20 text-white">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 85% 20%, rgba(212, 168, 75, 0.2), transparent 50%), radial-gradient(circle at 15% 85%, rgba(28, 78, 155, 0.28), transparent 55%)",
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1160px] px-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-medium text-[#f0cf7b]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Como falar com a clínica</span>
            </span>
            <h2 className="font-['Playfair_Display',Georgia,serif] text-3xl sm:text-4xl font-semibold text-white leading-tight">
              Pronto para entender qual avaliação{" "}
              <span className="serclin-gold-text">faz sentido para o seu caso?</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-300">
              A primeira conversa serve para entender o caso e indicar o caminho. A equipe responde
              de {SERCLIN.hours}, pelo telefone e WhatsApp{" "}
              <strong className="text-white">{SERCLIN.phoneDisplay}</strong>. A S.A.R.A. atendente
              virtual funciona 24h.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={getWhatsAppUrl("familias")}
              target="_blank"
              rel="noopener noreferrer"
              className="serclin-btn-gold"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
