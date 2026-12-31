import { CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { PublicLayout } from "@/components/public/PublicLayout";
import { PageHeader } from "@/components/public/PageHeader";
import { CtaBand } from "@/components/public/CtaBand";
import { LaudosCounter } from "@/components/public/LaudosCounter";
import { SERCLIN } from "@/data/serclin";

const TEAM = [
  {
    name: "Dra. Helenara Chaves",
    role: "Neuropsicóloga e responsável técnica — CRP 24/02216",
    bio: "Formação em neuropsicologia pela USP de São Paulo, mais de 10 anos de atuação clínica e mais de 2.500 laudos emitidos. Atua em avaliação neuropsicológica de crianças, adolescentes, adultos e idosos, na coordenação dos grupos terapêuticos da clínica e no apoio técnico a escolas e organizações.",
  },
  {
    name: "Débora",
    role: "Psicóloga clínica",
    bio: "Responde pela psicoterapia individual e pela continuidade dos casos que já passaram por avaliação.",
  },
  {
    name: "Prof. Ramiro Mendes",
    role: "Psicopedagogo",
    bio: "Psicopedagogo com mais de 38 anos de experiência. Responde pela psicopedagogia e pelo apoio à habilidade acadêmica.",
  },
  {
    name: "Renata",
    role: "Atendimento e atividades dos grupos",
    bio: "Responde pelo atendimento da clínica e atua na aplicação das atividades dos grupos.",
  },
];

const PRINCIPLES = [
  "Avaliação não é teste único.",
  "Todo documento tem dono, nome e registro.",
  "O que a clínica não faz, ela diz.",
  "Nenhum resultado é prometido, porque resultado não se promete.",
  "Dado de paciente não circula.",
];

export default function Sobre() {
  return (
    <PublicLayout>
      <PageHeader
        breadcrumb="Sobre a clínica"
        title="Dra. Helenara Chaves"
        subtitle="Neuropsicóloga, responsável técnica do Instituto SerClin. Formação em neuropsicologia pela USP de São Paulo, mais de 10 anos de atuação clínica e mais de 2.500 laudos emitidos."
      />

      {/* Responsável técnica */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-5 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#2a3858]">
            <p>
              Atua em avaliação neuropsicológica de crianças, adolescentes, adultos e idosos, na
              coordenação dos grupos terapêuticos da clínica e no apoio técnico a escolas e
              organizações.
            </p>
            <p>
              A prática é construída sobre um{" "}
              <strong className="text-[#061a44]">protocolo próprio de testagem global</strong>,
              desenvolvido ao longo dessa trajetória. Nenhuma avaliação é um pacote fixo de testes:
              os instrumentos são escolhidos para responder à pergunta que aquela avaliação precisa
              responder.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#d3d8e3] bg-white p-6 space-y-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#061a44] text-white">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#566079]">
                    Responsável técnica
                  </p>
                  <p className="text-base font-bold text-[#061a44]">{SERCLIN.responsible.name}</p>
                </div>
              </div>
              <ul className="space-y-2.5 pt-2 text-sm text-[#2a3858] border-t border-[#e3e7f0]">
                <li>• {SERCLIN.responsible.crp}</li>
                <li>• {SERCLIN.responsible.education}</li>
                <li>• {SERCLIN.responsible.experience}</li>
                <li>
                  • Mais de <LaudosCounter className="text-[#071a38]" /> laudos emitidos (e subindo)
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Histórico institucional */}
      <section className="border-y border-[#d3d8e3] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-5">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#064999]">
              A clínica
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#061a44]">
              Histórico Institucional — Instituto SerClin
            </h2>
            <p className="text-base leading-relaxed text-[#2a3858]">
              O <strong className="text-[#061a44]">Instituto SerClin</strong> nasceu em janeiro de
              2026 com o propósito de oferecer um acompanhamento clínico mais próximo, técnico e
              contínuo às famílias, respondendo a uma demanda crescente na área de{" "}
              <strong className="text-[#061a44]">neuropsicologia</strong> e desenvolvimento humano
              na região.
            </p>
            <p className="text-base leading-relaxed text-[#2a3858]">
              Desde a sua fundação, o Instituto estruturou sua atuação sobre três pilares:{" "}
              <strong className="text-[#061a44]">
                rigor técnico, escuta qualificada e presença real
              </strong>{" "}
              junto a cada paciente. Com um modelo de gestão organizado e uma equipe
              multidisciplinar integrada — reunindo profissionais de neuropsicologia, psicologia
              clínica, psicopedagogia e psicologia organizacional —, o SerClin consolidou um padrão
              de cuidado pautado pela ética profissional e pela consistência dos resultados.
            </p>
            <p className="text-base leading-relaxed text-[#2a3858]">
              Em menos de um ano de atuação, a solidez desse trabalho gerou reconhecimento orgânico
              e abriu caminho para parcerias institucionais estratégicas. Por meio dessas
              colaborações, o Instituto expandiu sua presença regional e passou a atender, além de{" "}
              <strong className="text-[#061a44]">Rio Branco</strong>, importantes localidades
              vizinhas:
            </p>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2 md:grid-cols-4 max-w-4xl">
            {SERCLIN.surroundingRegions.map((city) => (
              <div
                key={city}
                className="flex items-center gap-2.5 rounded-xl border border-[#e3e7f0] bg-[#f8fafe] px-4 py-3 text-sm font-medium text-[#0d1b3a]"
              >
                <MapPin className="h-4 w-4 text-[#18be5c] shrink-0" aria-hidden="true" />
                <span>{city}</span>
              </div>
            ))}
          </div>

          <p className="mt-7 max-w-3xl text-base leading-relaxed text-[#2a3858]">
            Hoje, o Instituto SerClin reafirma seu compromisso com a saúde mental, a excelência
            técnica e o desenvolvimento sustentável de parcerias que aproximam o cuidado
            especializado de cada comunidade onde atua.
          </p>
        </div>
      </section>

      {/* Equipe */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-5">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#061a44]">
            A equipe
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {TEAM.map((member) => (
              <div
                key={member.name}
                className="rounded-2xl border border-[#d3d8e3] bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-bold text-[#061a44]">{member.name}</h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#064999]">
                  {member.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#566079]">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Princípios de prática */}
      <section className="border-t border-[#d3d8e3] bg-white py-16">
        <div className="mx-auto max-w-[1160px] px-5">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#061a44]">
            Princípios de prática
          </h2>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PRINCIPLES.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-[#e3e7f0] bg-[#f8fafe] p-4 text-sm font-medium text-[#0d1b3a]"
              >
                <CheckCircle2 className="h-5 w-5 text-[#18be5c] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Fale com a equipe"
        description="Conte o que está acontecendo. A primeira conversa serve para entender o caso e indicar o caminho."
        buttonLabel="Falar no WhatsApp"
        origin="geral"
      />
    </PublicLayout>
  );
}
