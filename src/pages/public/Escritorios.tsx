import { Link } from "react-router-dom";
import { Building2, ChevronRight, MessageCircle, Scale, ShieldCheck } from "lucide-react";
import { PublicLayout } from "@/components/public/PublicLayout";
import { CtaBand } from "@/components/public/CtaBand";
import { getWhatsAppUrl, SERCLIN } from "@/data/serclin";
import escritoriosApoioImg from "@/assets/escritorios-apoio.jpg";

const INSTITUTIONAL_METRICS = [
  { label: "Prazo", value: "Em contrato", detail: "Definido por escrito antes do início" },
  { label: "Formato", value: "Descrição funcional", detail: "Não apenas escore numérico" },
  { label: "Órgãos públicos", value: "Relatório agregado", detail: "Para prestação de contas" },
  { label: "Limites", value: "Declarados", detail: "Sem promessa de deferimento" },
];

export default function Escritorios() {
  return (
    <PublicLayout>
      {/* EXECUTIVE B2B HERO PARA ESCRITÓRIOS E ÓRGÃOS PÚBLICOS COM IMAGEM AO FUNDO */}
      <section className="relative overflow-hidden bg-[#071a38] pt-28 pb-16 sm:pt-32 sm:pb-20 text-white border-b border-[#d4a84b]/25">
        <img
          src={escritoriosApoioImg}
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
            <span className="text-[#e8c266]">Escritórios e órgãos públicos</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-md border border-[#d4a84b]/35 bg-[#d4a84b]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#f0cf7b]">
                <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Convênios & Apoio Técnico • {SERCLIN.responsible.crp}</span>
              </div>
              <h1 className="mt-5 font-['Playfair_Display',Georgia,serif] text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.12] text-white">
                Apoio técnico a escritórios previdenciários e a{" "}
                <span className="serclin-gold-text">órgãos públicos.</span>
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-300 max-w-2xl">
                Prazo acordado por escrito e laudo com descrição funcional, redigido em linguagem
                técnica e objetiva.
              </p>

              <div className="mt-8">
                <a
                  href={getWhatsAppUrl("escritorios")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="serclin-btn-gold"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Falar sobre convênio institucional</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {INSTITUTIONAL_METRICS.map((metric) => (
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

      <section className="bg-[#f7f8fb] py-16 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-5 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#e2e6ef] bg-white p-7 sm:p-8 space-y-5 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#071a38] text-[#e8c266]">
              <Scale className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="font-['Playfair_Display',Georgia,serif] text-2xl font-semibold text-[#071a38]">
              Escritórios de direito previdenciário
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#334155]">
              Dois gargalos são recorrentes: o cliente que espera o laudo por meses e a perícia
              indeferida por descrição funcional insuficiente. O Instituto SerClin atua como apoio
              técnico do escritório, com prazo definido em contrato e laudo que descreve função, não
              apenas escore.
            </p>
            <div className="rounded-xl border-l-4 border-[#d4a84b] bg-[#071a38] p-5 text-white space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e8c266]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Alcance e limites declarados</span>
              </div>
              <p className="text-sm leading-relaxed text-slate-200">
                Para que não haja dúvida sobre o alcance do trabalho: o SerClin não emite atestado
                de incapacidade, não promete deferimento de benefício e não opina sobre nexo causal.
                O produto é a prova técnica da avaliação. A decisão sobre o pedido é do INSS e da
                Justiça, e a estratégia do caso é do advogado.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#e2e6ef] bg-white p-7 sm:p-8 space-y-5 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#071a38] text-[#e8c266]">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="font-['Playfair_Display',Georgia,serif] text-2xl font-semibold text-[#071a38]">
              Órgãos públicos
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#334155]">
              Secretarias de educação, de assistência social, conselhos e defensorias convivem com
              fila de espera e demanda reprimida. A frente de trabalho é laudo padronizado e prazo
              definido, com relatório agregado para prestação de contas.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title="Falar sobre convênio institucional"
        description="Apresentamos escopo escrito, fluxo de encaminhamento e prazos definidos em contrato."
        buttonLabel="Falar sobre convênio institucional"
        origin="escritorios"
      />
    </PublicLayout>
  );
}
