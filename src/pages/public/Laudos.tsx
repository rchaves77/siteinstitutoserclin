import { ClipboardList, FileCheck2, FileText } from "lucide-react";
import { PublicLayout } from "@/components/public/PublicLayout";
import { PageHeader } from "@/components/public/PageHeader";
import { CtaBand } from "@/components/public/CtaBand";
import escritoriosApoioImg from "@/assets/escritorios-apoio.jpg";

const DOCUMENTS = [
  {
    title: "Laudo",
    definition:
      "Documento conclusivo da avaliação neuropsicológica. Descreve o perfil de funções, o que foi observado e a recomendação.",
    when: "Quando o pedido exige conclusão técnica sobre o perfil de funções, para fundamentar um direito, uma adaptação ou uma decisão clínica.",
    icon: FileCheck2,
  },
  {
    title: "Relatório",
    definition:
      "Documento descritivo de acompanhamento ou de orientação a terceiros, como o relatório escolar.",
    when: "Quando alguém que não é o paciente precisa aplicar uma orientação — a escola, a empresa, o serviço de referência.",
    icon: FileText,
  },
  {
    title: "Declaração",
    definition:
      "Documento que atesta comparecimento ou finalidade específica, sem conclusão diagnóstica.",
    when: "Quando é preciso comprovar presença, comparecimento ou finalidade específica, sem análise de resultado.",
    icon: ClipboardList,
  },
];

export default function Laudos() {
  return (
    <PublicLayout>
      <PageHeader
        breadcrumb="Laudos e documentos"
        title="Laudo, relatório e declaração não são a mesma coisa."
        subtitle="Boa parte da confusão entre família, escola e empresa nasce do pedido do documento errado. Cada um serve para uma finalidade, e pedir o documento errado faz o pedido ser recusado."
        backgroundImage={escritoriosApoioImg}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-5">
          <div className="grid gap-6 md:grid-cols-3">
            {DOCUMENTS.map((doc) => {
              const Icon = doc.icon;
              return (
                <article
                  key={doc.title}
                  className="flex flex-col rounded-2xl border border-[#d3d8e3] bg-white p-7 shadow-sm"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#061a44] text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-5 text-2xl font-bold text-[#061a44]">{doc.title}</h2>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#2a3858]">
                    {doc.definition}
                  </p>
                  <div className="mt-6 pt-5 border-t border-[#e3e7f0]">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#064999]">
                      Quando é pedido
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#566079]">{doc.when}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        title="Em dúvida sobre qual documento pedir?"
        description="Conte à equipe qual é a necessidade da família, da escola ou da organização. Orientamos o caminho adequado antes de qualquer início."
        buttonLabel="Falar no WhatsApp"
        origin="geral"
      />
    </PublicLayout>
  );
}
