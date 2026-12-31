import { Link } from "react-router-dom";
import {
  ArrowRight,
  Brain,
  Building2,
  ChevronDown,
  ChevronRight,
  GraduationCap,
  MessageCircle,
  Users,
} from "lucide-react";
import { PublicLayout } from "@/components/public/PublicLayout";
import { LaudosCounter } from "@/components/public/LaudosCounter";
import { getWhatsAppUrl, SERCLIN } from "@/data/serclin";
import heroBg from "@/assets/hero-bg.jpg";
import logoMark from "@/assets/logo-serclin.png";

const INDICATIONS = [
  "Avaliação neuropsicológica para crianças, adolescentes, adultos e idosos",
  "Queixas escolares de atenção, memória, linguagem e funções executivas",
  "Relatório escolar e assessoria pedagógica continuada para equipes docentes",
  "Inventário de riscos psicossociais (NR-1) como retaguarda para equipes de SST",
  "Laudos com descrição funcional para escritórios previdenciários e órgãos públicos",
  "Quem já tem um documento ou laudo anterior e precisa de orientação técnica clara",
];

export default function Home() {
  return (
    <PublicLayout>
      {/* 1. HERO EDITORIAL MARINHO & DOURADO COM OS 2 CAMINHOS */}
      <section className="relative overflow-hidden bg-[#071a38] pt-28 pb-28 sm:pt-36 sm:pb-36 text-white rounded-b-[32px] sm:rounded-b-[48px]">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 20% 25%, rgba(28, 78, 155, 0.38), transparent 55%), radial-gradient(ellipse at 85% 60%, rgba(212, 168, 75, 0.18), transparent 50%)",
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
          className="pointer-events-none absolute right-0 top-0 h-full w-full opacity-40"
          viewBox="0 0 1200 700"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M420 720 C 760 560, 960 320, 1220 -20"
            stroke="url(#homeGoldArc)"
            strokeWidth="2.5"
          />
          <path
            d="M640 720 C 900 590, 1080 410, 1240 160"
            stroke="url(#homeGoldArc)"
            strokeWidth="1.5"
            opacity="0.65"
          />
          <defs>
            <linearGradient
              id="homeGoldArc"
              x1="420"
              y1="720"
              x2="1220"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#c29032" stopOpacity="0.1" />
              <stop offset="0.5" stopColor="#e8c266" stopOpacity="0.95" />
              <stop offset="1" stopColor="#c29032" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>

        <div className="relative mx-auto max-w-[1160px] px-5 grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-sm">
              <Brain className="h-3.5 w-3.5 text-[#e8c266]" aria-hidden="true" />
              <span>
                {SERCLIN.responsible.name} • {SERCLIN.responsible.crp} • Rio Branco (AC)
              </span>
            </div>

            <h1 className="mt-6 font-editorial text-4xl sm:text-5xl lg:text-[56px] font-normal leading-[1.08] tracking-tight text-white">
              Neuropsicologia com{" "}
              <span className="serclin-gold-text">método, prazo e documento.</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-300 max-w-xl">
              O Instituto SerClin atende famílias, escolas, escritórios e organizações em Rio
              Branco e entornos (Senador Guiomard, Acrelândia, Distrito de Extrema, Nova
              Califórnia, Vista Alegre do Abunã, Porto Acre, Vila do V e Vila do INCRA). Avaliação
              neuropsicológica, laudo e apoio técnico especializado sob responsabilidade da Dra.
              Helenara Chaves, neuropsicóloga com formação pela USP, mais de 10 anos de prática e
              mais de 2.500 laudos emitidos.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/familias" className="serclin-btn-gold">
                <Users className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Para Famílias</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/empresas"
                className="inline-flex items-center gap-2 rounded-full border border-[#e8c266]/70 bg-white/8 px-5 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white transition-all hover:border-[#e8c266] hover:bg-[#e8c266]/18 active:scale-[0.97]"
              >
                <Building2 className="h-4 w-4 text-[#e8c266]" aria-hidden="true" />
                <span>Para Empresas</span>
              </Link>
              <Link
                to="/escolas"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-5 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white transition-all hover:border-[#e8c266] hover:bg-[#e8c266]/15 active:scale-[0.97]"
              >
                <GraduationCap className="h-4 w-4 text-[#e8c266]" aria-hidden="true" />
                <span>Para Escolas</span>
              </Link>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300/90">
              <a
                href={getWhatsAppUrl("geral")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#f0cf7b] hover:text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Ou fale direto no WhatsApp: {SERCLIN.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Espaço de destaque pronto para a foto da Dra. Helenara */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-[400px]">
              <div className="overflow-hidden rounded-[28px] border border-[#d4a84b]/35 bg-[#0c2344] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.65)]">
                <img
                  src={heroBg}
                  alt="Instituto SerClin — Neuropsicologia e Psicologia em Rio Branco (AC)"
                  className="h-[380px] sm:h-[440px] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -left-4 sm:-left-6 flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#e8c266]/80 bg-white p-3.5 shadow-xl">
                <img
                  src={logoMark}
                  alt="Selo Instituto SerClin"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CARD MARINHO FLUTUANTE SOBREPOSTO — ESCOLHA SEU CAMINHO (FAMÍLIAS OU EMPRESAS) */}
      <section className="serclin-pattern-light pb-20 sm:pb-24">
        <div className="mx-auto max-w-[1040px] px-5 -mt-14 sm:-mt-16 relative z-10">
          <div className="relative rounded-2xl border border-[#d4a84b]/30 bg-[#081b38] px-6 py-9 sm:px-10 sm:py-11 text-white shadow-[0_24px_50px_-20px_rgba(7,26,56,0.55)]">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-center text-xs font-bold uppercase tracking-widest text-[#e8c266]">
                Escolha seu caminho
              </p>
              <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-medium text-white">
                Como o Instituto SerClin pode{" "}
                <span className="serclin-gold-text">atender você hoje?</span>
              </h2>
            </div>

            <div className="mt-7 grid gap-5 md:grid-cols-2">
              {/* Caminho 1: Famílias */}
              <div className="flex flex-col rounded-2xl border border-[#d4a84b]/40 bg-white/[0.06] p-6 transition-all hover:border-[#e8c266]">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#c29032] to-[#e8c266] text-[#071a38]">
                    <Users className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-full border border-[#e8c266]/35 bg-[#e8c266]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#f0cf7b]">
                    Caminho 01 • Famílias
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-white">Para Famílias e Pessoas</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-300">
                  Avaliação neuropsicológica, laudo e acompanhamento para crianças, adolescentes e
                  adultos, com devolutiva em linguagem clara, relatório escolar e plano escrito
                  para os primeiros 30 dias.
                </p>
                <div className="mt-6 space-y-2.5">
                  <div className="grid grid-cols-2 gap-2.5">
                    <Link
                      to="/familias"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#e8c266]/55 bg-[#e8c266]/12 px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#f0cf7b] transition-colors hover:bg-[#e8c266] hover:text-[#071a38]"
                    >
                      <span>Para Famílias</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                    <Link
                      to="/laudos"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#e8c266]/55 bg-[#e8c266]/12 px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#f0cf7b] transition-colors hover:bg-[#e8c266] hover:text-[#071a38]"
                    >
                      <span>Laudos</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="flex justify-center">
                    <Link
                      to="/serclin-social"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/5 px-5 py-2 text-xs font-bold uppercase tracking-wider text-slate-200 transition-colors hover:border-[#e8c266] hover:text-white"
                    >
                      <span>Programa SerClin Social</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Caminho 2: Empresas, Escolas e Instituições */}
              <div className="flex flex-col rounded-2xl border border-[#d4a84b]/40 bg-white/[0.06] p-6 transition-all hover:border-[#e8c266]">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#c29032] to-[#e8c266] text-[#071a38]">
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-full border border-[#e8c266]/35 bg-[#e8c266]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#f0cf7b]">
                    Caminho 02 • B2B & Escolas
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-white">
                  Para Empresas, Escolas e Instituições
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-300">
                  Inventário de riscos psicossociais (NR-1) em 9 etapas para empresas, retaguarda
                  neuropsicológica com relatório escolar e assessoria pedagógica para escolas, e
                  laudos funcionais para escritórios e órgãos públicos.
                </p>
                <div className="mt-6 space-y-2.5">
                  <div className="grid grid-cols-2 gap-2.5">
                    <Link
                      to="/empresas"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#e8c266]/55 bg-[#e8c266]/12 px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#f0cf7b] transition-colors hover:bg-[#e8c266] hover:text-[#071a38]"
                    >
                      <span>Empresas (NR-1)</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                    <Link
                      to="/escolas"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#e8c266]/55 bg-[#e8c266]/12 px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#f0cf7b] transition-colors hover:bg-[#e8c266] hover:text-[#071a38]"
                    >
                      <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Escolas</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="flex justify-center">
                    <Link
                      to="/escritorios"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/5 px-5 py-2 text-xs font-bold uppercase tracking-wider text-slate-200 transition-colors hover:border-[#e8c266] hover:text-white"
                    >
                      <span>Escritórios e Órgãos</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Faixa compacta de credenciais */}
            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-300">
              <span>• CRP 24/02216</span>
              <span>• Formação em neuropsicologia pela USP</span>
              <span>
                • Mais de <LaudosCounter className="text-[#f0cf7b]" /> laudos emitidos (e subindo)
              </span>
              <span>• Mais de 10 anos de atuação clínica</span>
            </div>

            <div
              className="absolute left-1/2 -bottom-4 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-[#d4a84b]/40 bg-[#081b38] text-[#e8c266]"
              aria-hidden="true"
            >
              <ChevronDown className="h-4 w-4" />
            </div>
          </div>
        </div>

        {/* 3. EM QUAIS SITUAÇÕES O INSTITUTO SERCLIN ATUA */}
        <div className="mx-auto max-w-[1040px] px-5 pt-16 sm:pt-20">
          <h2 className="text-center font-editorial text-2xl sm:text-3xl font-medium text-[#071a38]">
            Em quais situações o Instituto SerClin atua:
          </h2>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {INDICATIONS.map((item) => (
              <div
                key={item}
                className="serclin-card-text flex items-center gap-4 rounded-xl border border-[#e5e9f2] bg-white px-5 py-4 shadow-[0_6px_20px_-14px_rgba(7,26,56,0.18)]"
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
            A primeira conversa serve para entender o caso e indicar o caminho,{" "}
            <strong className="text-[#071a38]">não para vender um pacote.</strong>
          </p>

          <div className="mt-7 flex justify-center">
            <a
              href={getWhatsAppUrl("geral")}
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
