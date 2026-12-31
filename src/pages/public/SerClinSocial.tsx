import { CheckCircle2, Eye, HeartHandshake } from "lucide-react";
import { PublicLayout } from "@/components/public/PublicLayout";
import { PageHeader } from "@/components/public/PageHeader";
import { CtaBand } from "@/components/public/CtaBand";

const CRITERIA = [
  "Renda familiar mensal de até 3 salários mínimos como condição obrigatória.",
  "Inscrição ativa no Cadastro Único.",
  "Dois ou mais dependentes menores de 18 anos.",
  "Comprometimento acima de 15% da renda familiar com saúde ou educação especial.",
  "Prioridade para encaminhamento de escola pública, CAPS, Conselho Tutelar, Defensoria Pública ou Ministério Público.",
];

export default function SerClinSocial() {
  return (
    <PublicLayout>
      <PageHeader
        breadcrumb="Programa SerClin Social"
        title="SerClin Social."
        subtitle="O acesso à neuropsicologia de qualidade não pode depender da capacidade de pagar o valor integral. O SerClin Social é o programa de acesso ampliado da clínica, com vagas abertas por ciclo trimestral, critério objetivo e seleção por comissão."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-5 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#d3d8e3] bg-white p-7 space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#061a44] text-white">
                <HeartHandshake className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-[#061a44]">Como funciona</h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#2a3858]">
                As vagas são abertas por ciclo trimestral, divulgadas no site e em instituições
                parceiras, com contrapartida reduzida definida em termo.
              </p>
            </div>

            <div className="rounded-2xl border border-[#d3d8e3] bg-white p-7 space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eef3fb] text-[#061a44]">
                <Eye className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-[#061a44]">Transparência</h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#2a3858]">
                Anualmente, a clínica publica nesta página o número de vagas oferecidas, o número de
                vagas concedidas e o número de famílias atendidas, sempre em dados agregados, sem
                qualquer identificação de beneficiário.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#d3d8e3] bg-white p-7 sm:p-8">
              <h2 className="text-2xl font-bold text-[#061a44]">Quem pode se inscrever</h2>
              <p className="mt-2 text-sm text-[#566079]">Os critérios publicados de inscrição são:</p>

              <ul className="mt-6 space-y-3.5">
                {CRITERIA.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-[#e3e7f0] bg-[#f8fafe] p-4 text-sm sm:text-base text-[#0d1b3a]"
                  >
                    <CheckCircle2
                      className="h-5 w-5 text-[#18be5c] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-sm font-medium text-[#2a3858]">
                Os critérios são analisados em conjunto. Apenas a renda é condição obrigatória
                isolada.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Inscrição para o próximo ciclo"
        description="Fale com a equipe do Instituto SerClin para receber as orientações de inscrição do próximo ciclo trimestral."
        buttonLabel="Quero me inscrever"
        origin="social"
      />
    </PublicLayout>
  );
}
