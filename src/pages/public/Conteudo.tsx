import { useState } from "react";
import { ArrowRight, BookOpen, X } from "lucide-react";
import { PublicLayout } from "@/components/public/PublicLayout";
import { PageHeader } from "@/components/public/PageHeader";
import { CtaBand } from "@/components/public/CtaBand";
import { SERCLIN } from "@/data/serclin";

interface Article {
  id: string;
  category: string;
  title: string;
  summary: string;
  paragraphs: string[];
}

const ARTICLES: Article[] = [
  {
    id: "funcao-cognitiva",
    category: "Função cognitiva",
    title: "Atenção, memória e funções executivas: o que cada uma faz no dia a dia",
    summary:
      "Entenda o papel prático de cada domínio cognitivo e por que dificuldades cotidianas raramente têm uma única causa isolada.",
    paragraphs: [
      "Atenção é a capacidade de selecionar o que importa em meio a estímulos concorrentes, sustentar o foco durante uma tarefa e alternar entre demandas quando o contexto muda.",
      "Memória não é um bloco único: envolve registrar informações novas, retê-las por curto ou longo prazo e recuperá-las no momento necessário — seja na leitura, em uma prova ou na rotina profissional.",
      "Funções executivas coordenam planejamento, organização, controle inibitório e flexibilidade cognitiva. Na avaliação neuropsicológica, esses domínios são analisados em conjunto para responder à pergunta clínica de cada pessoa.",
    ],
  },
  {
    id: "sinais-dia-a-dia",
    category: "Sinais no dia a dia",
    title: "Quando a desatenção em sala passa a merecer uma avaliação",
    summary:
      "Critérios objetivos para distinguir oscilação esperada de desenvolvimento de sinais que justificam investigação técnica.",
    paragraphs: [
      "Toda criança ou adolescente apresenta dias de menor rendimento, cansaço ou distração pontual. O sinal que merece atenção técnica é a persistência do padrão em mais de um ambiente — escola e casa — com impacto concreto na aprendizagem ou na autonomia.",
      "Antes de iniciar qualquer testagem, a escuta da família e o levantamento de informações da escola ajudam a definir se o caso pede avaliação neuropsicológica completa, triagem inicial ou outra conduta.",
    ],
  },
  {
    id: "o-que-avaliacao-e",
    category: "O que a avaliação é e não é",
    title: "Avaliação neuropsicológica não é teste único: o que a testagem responde",
    summary:
      "Por que um único instrumento não fecha diagnóstico e como o cruzamento de dados sustenta o laudo técnico.",
    paragraphs: [
      "Nenhum teste isolado descreve o funcionamento cognitivo completo de uma pessoa. Um escore sem contexto clínico, história do desenvolvimento e observação qualitativa pode levar a conclusões incompletas.",
      "No protocolo próprio de testagem global do Instituto SerClin, os instrumentos são escolhidos conforme a pergunta da avaliação — não como pacote fixo — e os achados são cruzados com o relato da família e da escola antes da emissão do laudo e da devolutiva.",
    ],
  },
  {
    id: "escola-e-avaliacao",
    category: "Escola e avaliação",
    title: "Como a escola lê um laudo: o que o professor precisa receber por escrito",
    summary:
      "A diferença entre o laudo clínico entregue à família e o relatório escolar escrito para aplicação prática em sala de aula.",
    paragraphs: [
      "O laudo clínico é um documento sigiloso entregue à família. Muitas vezes, quando chega à escola sem tradução pedagógica, traz termos técnicos e escores que não dizem ao professor o que ajustar na rotina de sala.",
      "O relatório escolar — entregue à escola somente com autorização formal da família — preserva o sigilo clínico e traduz os achados em recomendações pedagógicas concretas e aplicáveis no cotidiano escolar.",
    ],
  },
  {
    id: "direitos-e-documentos",
    category: "Direitos e documentos",
    title: "Laudo, relatório e declaração: qual documento pedir e para quê",
    summary:
      "Guia prático para famílias, escolas e empresas evitarem recusas por solicitação do documento inadequado.",
    paragraphs: [
      "Laudo é o documento conclusivo da avaliação neuropsicológica, usado quando o pedido exige análise técnica do perfil de funções — podendo fundamentar pedidos de CIPTEA, BPC/LOAS, isenções e adaptações escolares, conforme perícia.",
      "Relatório orienta terceiros (como escola ou empresa) sobre condutas práticas. Declaração atesta comparecimento ou finalidade específica, sem conclusão diagnóstica. Solicitar o documento certo economiza tempo e evita indeferimentos formais.",
    ],
  },
];

export default function Conteudo() {
  const [selected, setSelected] = useState<Article | null>(null);

  return (
    <PublicLayout>
      <PageHeader
        breadcrumb="Conteúdo"
        title="Conteúdo."
        subtitle="Artigos escritos pela equipe sobre função cognitiva, avaliação, escola, documentos e direitos."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-5">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ARTICLES.map((article) => (
              <article
                key={article.id}
                className="flex flex-col rounded-2xl border border-[#d3d8e3] bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#064999]/40 hover:shadow-md"
              >
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#eef3fb] px-3 py-1 text-xs font-semibold text-[#064999]">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  {article.category}
                </span>
                <h2 className="mt-4 text-lg font-bold leading-snug text-[#061a44]">
                  {article.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#566079]">
                  {article.summary}
                </p>
                <button
                  type="button"
                  onClick={() => setSelected(article)}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#064999] hover:text-[#061a44] cursor-pointer self-start"
                >
                  <span>Ler o artigo</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Modal de leitura do artigo */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061a44]/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <span className="inline-flex items-center rounded-full bg-[#eef3fb] px-3 py-1 text-xs font-semibold text-[#064999]">
                {selected.category}
              </span>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Fechar artigo"
                className="rounded-lg p-1.5 text-[#566079] hover:bg-[#eef0f4] hover:text-[#061a44]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <h2
              id="article-modal-title"
              className="mt-4 text-2xl font-bold leading-snug text-[#061a44]"
            >
              {selected.title}
            </h2>

            <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-[#2a3858]">
              {selected.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <p className="mt-7 border-t border-[#e3e7f0] pt-4 text-xs text-[#566079]">
              Conteúdo informativo elaborado pela equipe do {SERCLIN.name}. Responsável técnica:{" "}
              {SERCLIN.responsible.name} ({SERCLIN.responsible.crp}).
            </p>
          </div>
        </div>
      )}

      <CtaBand
        title="Fale com a equipe"
        description="Tem alguma dúvida específica sobre avaliação, documento ou encaminhamento? A primeira conversa serve para entender o caso."
        buttonLabel="Falar no WhatsApp"
        origin="geral"
      />
    </PublicLayout>
  );
}
