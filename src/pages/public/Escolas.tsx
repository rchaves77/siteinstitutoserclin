import { Link } from "react-router-dom";
import {
  CheckCircle2,
  ChevronRight,
  FileText,
  GraduationCap,
  Lock,
  MessageCircle,
} from "lucide-react";
import { PublicLayout } from "@/components/public/PublicLayout";
import { CtaBand } from "@/components/public/CtaBand";
import { getWhatsAppUrl, SERCLIN } from "@/data/serclin";
import escolasInclusivaImg from "@/assets/escolas-inclusiva.jpg";

const SCHOOL_METRICS = [
  { label: "Modalidades", value: "3 frentes", detail: "Contratadas juntas ou separadas" },
  { label: "Laudo institucional", value: "15 dias úteis", detail: "Tradução pedagógica de laudo" },
  { label: "Devolutiva", value: "60 minutos", detail: "Reunião formal com a coordenação" },
  { label: "Sigilo", value: "Autorização formal", detail: "Conteúdo clínico preservado" },
];

const FRONTS = [
  {
    code: "Frente 01",
    title: "Avaliação neuropsicológica com relatório escolar",
    description:
      "Avaliação completa com laudo entregue à família e relatório pedagógico entregue à escola, com autorização formal, mais reunião de devolutiva com a coordenação.",
  },
  {
    code: "Frente 02",
    title: "Laudo institucional escolar",
    description:
      "Traduz em recomendações pedagógicas concretas um laudo que o aluno já tem, com prazo de 15 dias úteis.",
  },
  {
    code: "Frente 03",
    title: "Assessoria pedagógica continuada",
    description:
      "Quatro encontros anuais de duas horas com o corpo docente, plantão mensal de dúvidas e dois relatórios de devolutiva para a coordenação.",
  },
];

const FLOW = [
  {
    step: "01",
    title: "Identificação",
    text: "A escola identifica o aluno e preenche a ficha padronizada de encaminhamento.",
  },
  {
    step: "02",
    title: "Conversa com a família",
    text: "A SerClin conversa com a família e apresenta o caminho.",
  },
  {
    step: "03",
    title: "Decisão",
    text: "A família decide sobre a continuidade.",
  },
  {
    step: "04",
    title: "Avaliação",
    text: "A avaliação é realizada, quando o caso segue.",
  },
  {
    step: "05",
    title: "Devolutiva",
    text: "A escola recebe o relatório com recomendações e participa da reunião de devolutiva de 60 minutos.",
  },
];

const PRACTICAL_OUTCOMES = [
  "Reduz o improviso diante de cada pedido de laudo.",
  "Dá ao professor uma orientação aplicável em sala, e não um diagnóstico.",
  "Cria um canal formal entre família, escola e clínica, com prazo.",
];

export default function Escolas() {
  return (
    <PublicLayout>
      {/* EXECUTIVE B2B HERO PARA ESCOLAS COM IMAGEM DE EDUCAÇÃO INCLUSIVA AO FUNDO */}
      <section className="relative overflow-hidden bg-[#071a38] pt-28 pb-16 sm:pt-32 sm:pb-20 text-white border-b border-[#d4a84b]/25">
        <img
          src={escolasInclusivaImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 h-full w-full object-cover object-center opacity-35"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(7, 26, 56, 0.94) 0%, rgba(7, 26, 56, 0.82) 52%, rgba(7, 26, 56, 0.62) 100%), radial-gradient(ellipse at 90% 15%, rgba(212, 168, 75, 0.16), transparent 55%)",
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1160px] px-5">
          <nav
            aria-label="Navegação estrutural"
            className="mb-6 flex items-center gap-1.5 text-xs font-medium text-slate-300/80"
          >
            <Link to="/" className="hover:text-white transition-colors">
              Início
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400/70" aria-hidden="true" />
            <span className="text-[#e8c266]">Para escolas</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-md border border-[#d4a84b]/35 bg-[#d4a84b]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#f0cf7b]">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Institucional & Pedagógico • {SERCLIN.responsible.crp}</span>
              </div>
              <h1 className="mt-5 font-['Playfair_Display',Georgia,serif] text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.12] text-white">
                Retaguarda técnica de neuropsicologia para a{" "}
                <span className="serclin-gold-text">equipe pedagógica.</span>
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-300 max-w-2xl">
                A família entrega um laudo que a escola não sabe interpretar. O professor fica sem
                ferramenta em sala. É nessa lacuna que o Instituto SerClin entra, com documento
                técnico, prazo e linguagem que o professor consegue aplicar.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={getWhatsAppUrl("escolas")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="serclin-btn-gold"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Agendar conversa de 20 minutos</span>
                </a>
                <a
                  href={getWhatsAppUrl("ficha-escolar")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#e8c266] hover:bg-white/10"
                >
                  <span>Enviar ficha de encaminhamento</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {SCHOOL_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-white/15 bg-[#071a38]/65 p-4 backdrop-blur-md shadow-lg"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#e8c266]">
                    {metric.label}
                  </p>
                  <p className="mt-1.5 text-lg font-bold text-white">{metric.value}</p>
                  <p className="mt-1 text-xs text-slate-200 leading-snug">{metric.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTEXTO */}
      <section className="bg-[#f7f8fb] py-12">
        <div className="mx-auto max-w-[1160px] px-5">
          <div className="rounded-2xl border-l-4 border-[#d4a84b] bg-white p-7 sm:p-8 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-widest text-[#b6862c]">Contexto</p>
            <p className="mt-2 font-['Playfair_Display',Georgia,serif] text-xl sm:text-2xl font-semibold text-[#071a38]">
              O que a coordenação recebe não é o laudo clínico. É um documento escrito para ser lido
              por quem dá aula.
            </p>
          </div>
        </div>
      </section>

      {/* TRÊS FRENTES */}
      <section className="border-y border-[#e2e6ef] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-5">
          <h2 className="font-['Playfair_Display',Georgia,serif] text-3xl font-semibold text-[#071a38]">
            Três frentes, que podem ser contratadas juntas ou separadas
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {FRONTS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col rounded-2xl border border-[#e5e9f2] bg-[#f7f8fb] p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#b6862c]">
                    {item.code}
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#071a38] text-[#e8c266]">
                    <FileText className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#071a38]">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FLUXO DE ENCAMINHAMENTO */}
      <section className="bg-[#f7f8fb] py-16 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-5">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#b6862c]">
                Fluxo institucional
              </p>
              <h2 className="mt-2 font-['Playfair_Display',Georgia,serif] text-3xl font-semibold text-[#071a38]">
                Fluxo de encaminhamento
              </h2>
            </div>

            <a
              href={getWhatsAppUrl("ficha-escolar")}
              target="_blank"
              rel="noopener noreferrer"
              className="serclin-btn-gold self-start"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Enviar ficha de encaminhamento</span>
            </a>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {FLOW.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#e2e6ef] bg-white p-5 shadow-sm"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#071a38] font-['Playfair_Display',Georgia,serif] text-sm font-semibold text-[#e8c266]">
                  {item.step}
                </span>
                <h3 className="mt-3.5 text-sm font-bold text-[#071a38]">{item.title}</h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#475569]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SIGILO + O QUE RESOLVE NA PRÁTICA */}
      <section className="border-t border-[#e2e6ef] bg-white py-16">
        <div className="mx-auto max-w-[1160px] px-5 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl bg-[#071a38] p-7 sm:p-8 text-white">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#e8c266]">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-['Playfair_Display',Georgia,serif] text-2xl font-semibold text-white">
                Sigilo
              </h2>
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-slate-200">
              A avaliação neuropsicológica é sigilosa. O laudo é entregue à família. O relatório
              escolar é entregue à escola, sempre com autorização formal da família. O SerClin não
              informa à escola conteúdo clínico além das recomendações pedagógicas necessárias ao
              trabalho em sala. A decisão pedagógica é da escola; a recomendação técnica é da
              clínica.
            </p>
          </div>

          <div className="rounded-2xl border border-[#e5e9f2] bg-[#f7f8fb] p-7 sm:p-8">
            <h2 className="font-['Playfair_Display',Georgia,serif] text-2xl font-semibold text-[#071a38] mb-5">
              O que a assessoria resolve na prática
            </h2>
            <ul className="space-y-4 text-sm sm:text-base text-[#334155]">
              {PRACTICAL_OUTCOMES.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    className="h-5 w-5 text-[#c29032] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Apresentar as modalidades à coordenação"
        description="Converse com a equipe do Instituto SerClin para alinhar qual frente faz sentido para a sua escola."
        buttonLabel="Agendar conversa de 20 minutos"
        origin="escolas"
      />
    </PublicLayout>
  );
}
