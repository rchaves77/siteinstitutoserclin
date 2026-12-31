import { Link } from "react-router-dom";
import {
  Ban,
  Building2,
  ChevronDown,
  ChevronRight,
  Clock,
  FileSpreadsheet,
  Lock,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { PublicLayout } from "@/components/public/PublicLayout";
import { CtaBand } from "@/components/public/CtaBand";
import { getWhatsAppUrl, SERCLIN } from "@/data/serclin";
import trainingImg from "@/assets/training.jpg";

const B2B_METRICS = [
  { label: "Escopo escrito", value: "9 etapas", detail: "Do alinhamento à capacitação" },
  { label: "Cronograma", value: "45 dias corridos", detail: "A partir do envio das informações" },
  { label: "Sigilo e LGPD", value: "100% anônimo", detail: "Dados agregados por recorte" },
  { label: "Responsabilidade", value: "Retaguarda da SST", detail: "PGR permanece com a empresa" },
];

const NINE_STEPS = [
  {
    step: "1. Contrato e alinhamento de escopo",
    what: "Reunião com a área de SST, assinatura de contrato e termo de sigilo",
    deliverable: "Termo assinado",
    deadline: "3 dias",
  },
  {
    step: "2. Leitura da organização do trabalho",
    what: "Análise documental de organograma, jornada, metas e indicadores de afastamento, com entrevistas à liderança de SST",
    deliverable: "Documento de pré-análise",
    deadline: "7 dias",
  },
  {
    step: "3. Instrumento quantitativo anônimo",
    what: "Aplicação de questionário anônimo a todos os trabalhadores, com número mínimo de respondentes por recorte",
    deliverable: "Questionário aplicado e tabulado",
    deadline: "7 dias",
  },
  {
    step: "4. Grupos focais",
    what: "De 2 a 4 sessões de 90 minutos por amostragem de setores e turnos, conduzidas pela responsável técnica",
    deliverable: "Relatório de escuta coletiva anonimizado",
    deadline: "10 dias",
  },
  {
    step: "5. Análise e gradação de risco",
    what: "Consolidação dos dados quantitativos e qualitativos e gradação de severidade e probabilidade",
    deliverable: "Matriz de risco",
    deadline: "5 dias",
  },
  {
    step: "6. Relatório de inventário",
    what: "Redação do documento técnico consolidado, em linguagem acessível à direção e utilizável pela SST",
    deliverable: "Relatório de inventário de riscos psicossociais",
    deadline: "5 dias",
  },
  {
    step: "7. Plano de ação",
    what: "Doze medidas priorizadas, cada uma com responsável sugerido e prazo",
    deliverable: "Plano em planilha",
    deadline: "3 dias",
  },
  {
    step: "8. Devolutiva à direção e à CIPA",
    what: "Sessão de 90 minutos com resultados, matriz e plano",
    deliverable: "Apresentação realizada",
    deadline: "a agendar",
  },
  {
    step: "9. Capacitação",
    what: "Quatro horas para gestores e CIPA sobre riscos psicossociais e conduta diante de situações de risco",
    deliverable: "Certificados emitidos",
    deadline: "a agendar",
  },
];

const LGPD_RULES = [
  "Nenhum dado individual é entregue ao empregador.",
  "Todos os resultados são apresentados de forma agregada e anônima, com número mínimo de respondentes por recorte para evitar identificação.",
  "A participação é voluntária e informada.",
  "A SerClin não fornece nome, cargo ou qualquer informação que permita identificar quem respondeu.",
  "Qualquer solicitação nesse sentido é respondida com negativa, com comunicação imediata à responsável técnica.",
];

const LIMITS = [
  "Não assina o PGR da contratante.",
  "Não emite laudo de insalubridade ou periculosidade.",
  "Não realiza diagnóstico de saúde individual de trabalhador.",
  "Não emite atestado de afastamento.",
  "Não opina sobre nexo causal de doença ocupacional.",
  "Não representa a empresa em fiscalização, autos administrativos ou processos judiciais.",
  "Não garante resultado de fiscalização ou de decisão judicial.",
];

const FAQS = [
  {
    q: "A NR-1 exige que a empresa contrate um psicólogo?",
    a: "Não. A NR-1 e a NR-17 não definem profissão nem categoria profissional exclusiva para identificar perigos e avaliar riscos. O psicólogo não é obrigatório. O que a norma pede é que a organização identifique perigos e avalie riscos ocupacionais, incluindo os psicossociais, com método. A SerClin entrega essa parte como apoio técnico especializado.",
  },
  {
    q: "Vocês assinam o PGR?",
    a: "Não. O PGR é responsabilidade da organização e do seu profissional de segurança e saúde do trabalho. A SerClin entrega o inventário psicossocial e o plano de ação para que a sua equipe incorpore ao documento.",
  },
  {
    q: "Os trabalhadores serão identificados?",
    a: "Não, em nenhuma hipótese. Os dados são agregados e anônimos, com número mínimo de respondentes por recorte justamente para impedir identificação.",
  },
  {
    q: "E se a exigência mudar por decisão judicial?",
    a: "O calendário pode mudar, e há decisões que suspenderam exigências por períodos determinados. O inventário e o plano continuam válidos e úteis em qualquer cenário, porque descrevem risco real da operação.",
  },
  {
    q: "Quanto tempo leva?",
    a: "45 dias corridos a partir do recebimento das informações da empresa, com as etapas de devolutiva e capacitação agendadas conforme disponibilidade.",
  },
  {
    q: "Como funciona o investimento?",
    a: "O Instituto SerClin não publica valores no site. O escopo é apresentado primeiro, em reunião de diagnóstico de 20 minutos sem custo, e a proposta é emitida depois, por escrito, com validade de 30 dias e faixa definida pelo porte da organização.",
  },
  {
    q: "A participação é obrigatória para os trabalhadores?",
    a: "A participação é voluntária e informada. Isso é condição do método, porque dado coletado sob obrigação não descreve risco, descreve medo.",
  },
  {
    q: "Vocês atendem fora de Rio Branco?",
    a: "A sede é em Rio Branco, no Acre. O escopo e a logística de atendimento a outras cidades são definidos caso a caso na proposta.",
  },
];

export default function Empresas() {
  return (
    <PublicLayout>
      {/* EXECUTIVE B2B HERO COM IMAGEM CORPORATIVA AO FUNDO */}
      <section className="relative overflow-hidden bg-[#071a38] pt-28 pb-16 sm:pt-32 sm:pb-20 text-white border-b border-[#d4a84b]/25">
        <img
          src={trainingImg}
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
            <span className="text-[#e8c266]">Para empresas (NR-1)</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-md border border-[#d4a84b]/35 bg-[#d4a84b]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#f0cf7b]">
                <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Corporativo & SST • {SERCLIN.responsible.crp}</span>
              </div>
              <h1 className="mt-5 font-['Playfair_Display',Georgia,serif] text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.12] text-white">
                Riscos psicossociais no gerenciamento de riscos da sua{" "}
                <span className="serclin-gold-text">organização.</span>
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-300 max-w-2xl">
                Apoio técnico especializado à equipe de segurança e saúde do trabalho. Escopo
                escrito em nove etapas, entrega em 45 dias e resultados sempre anônimos. A
                responsabilidade pelo PGR continua sendo da sua organização.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={getWhatsAppUrl("empresas")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="serclin-btn-gold"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Solicitar proposta técnica</span>
                </a>
                <span className="text-xs text-slate-300">
                  Reunião de diagnóstico de 20 minutos, sem custo
                </span>
              </div>
            </div>

            {/* Painel Executivo B2B com vidro fosco sobre a imagem de fundo */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {B2B_METRICS.map((metric) => (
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

      {/* CONTEXTO REGULATÓRIO & ENCAIXE NA SST */}
      <section className="bg-[#f7f8fb] py-16">
        <div className="mx-auto max-w-[1160px] px-5 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-2xl border border-[#e2e6ef] bg-white p-7 sm:p-8 space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#b6862c]">
              Enquadramento técnico
            </p>
            <h2 className="font-['Playfair_Display',Georgia,serif] text-2xl sm:text-3xl font-semibold text-[#071a38]">
              O que mudou
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#334155]">
              Os fatores de risco psicossociais passaram a integrar o gerenciamento de riscos
              ocupacionais, e a exigência vale para as organizações que mantêm PGR,
              independentemente do porte.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#334155]">
              Vale registrar com clareza: a NR-1 e a NR-17 não definem profissão nem categoria
              profissional exclusiva para identificar perigos e avaliar riscos. O psicólogo não é
              obrigatório. Quem diz o contrário está errado.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#334155]">
              Há discussão judicial em curso sobre prazos, com decisões que suspenderam exigências
              por períodos determinados. O calendário pode mudar. O que não muda é que a leitura da
              organização do trabalho, o inventário de riscos e o plano de ação continuam úteis e
              defensáveis em qualquer cenário.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-2xl border border-[#e2e6ef] bg-white p-7 space-y-3">
              <h2 className="font-['Playfair_Display',Georgia,serif] text-2xl font-semibold text-[#071a38]">
                Como a SerClin entra
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#334155]">
                Não como concorrente do seu profissional de SST, e sim como retaguarda dele. A
                SerClin entrega a parte psicossocial em formato que a sua equipe consegue incorporar
                ao gerenciamento de riscos, com método, prazo e sigilo.
              </p>
            </div>

            <div className="rounded-2xl border-l-4 border-[#d4a84b] bg-[#071a38] p-7 text-white space-y-3">
              <h2 className="font-['Playfair_Display',Georgia,serif] text-xl font-semibold text-white">
                Para quem esta frente foi desenhada
              </h2>
              <p className="text-sm leading-relaxed text-slate-300">
                Para organizações que mantêm PGR e precisam documentar a parte psicossocial com
                método — e, especialmente, para empresas de 50 a 150 trabalhadores em que a parte
                psicossocial ainda não está documentada, ou em que afastamentos por saúde mental já
                aparecem nos indicadores.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ESCOPO EM NOVE ETAPAS */}
      <section className="border-y border-[#e2e6ef] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-5">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#b6862c]">
                <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
                <span>Cronograma e entregáveis</span>
              </p>
              <h2 className="mt-2 font-['Playfair_Display',Georgia,serif] text-3xl font-semibold text-[#071a38]">
                Escopo em nove etapas
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#475569]">
                A entrega é de <strong className="text-[#071a38]">45 dias corridos</strong> a partir
                do recebimento das informações da contratante. As etapas 8 e 9 são agendadas
                conforme a disponibilidade da empresa.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-lg border border-[#e2e6ef] bg-[#f7f8fb] px-4 py-2.5 text-xs font-semibold text-[#071a38]">
              <Clock className="h-4 w-4 text-[#b6862c]" aria-hidden="true" />
              <span>Prazo total: 45 dias corridos</span>
            </div>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-[#e2e6ef] shadow-sm">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#071a38] text-white">
                  <th className="px-5 py-4 font-semibold">Etapa</th>
                  <th className="px-5 py-4 font-semibold">O que acontece</th>
                  <th className="px-5 py-4 font-semibold">Entregável</th>
                  <th className="px-5 py-4 font-semibold whitespace-nowrap text-[#e8c266]">Prazo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e9f2] bg-white">
                {NINE_STEPS.map((row) => (
                  <tr key={row.step} className="hover:bg-[#f7f8fb] transition-colors">
                    <td className="px-5 py-4 font-semibold text-[#071a38] align-top">{row.step}</td>
                    <td className="px-5 py-4 text-[#334155] leading-relaxed align-top">
                      {row.what}
                    </td>
                    <td className="px-5 py-4 text-[#334155] align-top">{row.deliverable}</td>
                    <td className="px-5 py-4 font-bold text-[#b6862c] whitespace-nowrap align-top">
                      {row.deadline}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* GOVERNANÇA: SIGILO/LGPD VS LIMITES */}
      <section className="bg-[#f7f8fb] py-16 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-5 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl bg-[#071a38] p-7 sm:p-8 text-white">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#e8c266]">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-['Playfair_Display',Georgia,serif] text-2xl font-semibold text-white">
                Sigilo e LGPD
              </h2>
            </div>
            <ul className="space-y-3.5 text-sm leading-relaxed text-slate-200">
              {LGPD_RULES.map((rule) => (
                <li key={rule} className="flex items-start gap-3">
                  <ShieldCheck className="h-4 w-4 text-[#e8c266] shrink-0 mt-1" aria-hidden="true" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#e2e6ef] bg-white p-7 sm:p-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f7f8fb] text-[#071a38] border border-[#e2e6ef]">
                <Ban className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-['Playfair_Display',Georgia,serif] text-2xl font-semibold text-[#071a38]">
                O que a SerClin não faz
              </h2>
            </div>
            <p className="mb-5 text-sm text-[#475569]">
              Dizer o que não fazemos é parte do que fazemos. Estes limites estão em toda proposta e
              em todo contrato.
            </p>
            <ul className="space-y-2.5 text-sm leading-relaxed text-[#334155]">
              {LIMITS.map((limit) => (
                <li key={limit} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#b6862c] shrink-0" />
                  <span>{limit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ 2 COLUNAS */}
      <section className="border-t border-[#e2e6ef] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-5">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-10">
            <h2 className="font-['Playfair_Display',Georgia,serif] text-3xl font-semibold text-[#071a38]">
              Perguntas frequentes
            </h2>
            <p className="text-sm text-[#475569]">
              Esclarecimentos objetivos para diretoria, RH e equipe de SST
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl border border-[#e5e9f2] bg-[#f7f8fb] px-5 py-4"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm sm:text-[15px] font-semibold text-[#071a38]">
                  <span>{item.q}</span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[#c29032] to-[#e8c266] text-white transition-transform group-open:rotate-180">
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </span>
                </summary>
                <p className="mt-3.5 text-sm leading-relaxed text-[#475569] border-t border-[#e5e9f2] pt-3">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Solicitar reunião de diagnóstico"
        description="Vinte minutos, sem custo. A empresa sai com uma leitura objetiva de onde estão seus riscos psicossociais e o que fazer com eles."
        buttonLabel="Solicitar proposta técnica"
        origin="empresas"
      />
    </PublicLayout>
  );
}
