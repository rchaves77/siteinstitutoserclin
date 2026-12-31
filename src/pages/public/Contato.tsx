import { useState, type FormEvent } from "react";
import { CheckCircle2, Clock, Globe, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { PublicLayout } from "@/components/public/PublicLayout";
import { PageHeader } from "@/components/public/PageHeader";
import { getWhatsAppUrl, SERCLIN } from "@/data/serclin";

const WHO_OPTIONS = [
  "eu",
  "meu filho",
  "minha filha",
  "outro familiar",
  "um aluno",
  "um trabalhador",
  "um cliente",
];

const PRIOR_EVAL_OPTIONS = [
  "Não",
  "Sim, já existe avaliação ou laudo anterior",
  "Não tenho certeza",
];

const SOURCE_OPTIONS = [
  "Indicação de escola",
  "Indicação de médico ou profissional de saúde",
  "Indicação de familiar ou conhecido",
  "Indicação de empresa ou escritório",
  "Google / busca na internet",
  "Instagram",
  "Outro",
];

export default function Contato() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [quem, setQuem] = useState("");
  const [idade, setIdade] = useState("");
  const [relato, setRelato] = useState("");
  const [laudoAnterior, setLaudoAnterior] = useState("");
  const [comoChegou, setComoChegou] = useState("");
  const [consentimento, setConsentimento] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!consentimento) return;
    setSubmitted(true);
  };

  const buildSummaryWhatsApp = () => {
    const parts = [
      `Olá! Vim pela página de contato do Instituto SerClin.`,
      nome ? `Nome: ${nome}` : "",
      quem ? `Para quem: ${quem}` : "",
      idade ? `Idade: ${idade}` : "",
      laudoAnterior ? `Avaliação/laudo anterior: ${laudoAnterior}` : "",
      relato ? `Resumo: ${relato}` : "",
    ].filter(Boolean);
    return getWhatsAppUrl("geral", parts.join(" | "));
  };

  return (
    <PublicLayout>
      <PageHeader
        breadcrumb="Contato"
        title="Falar com a equipe."
        subtitle="A primeira conversa serve para entender o caso e indicar o caminho — sem exigir cadastro, documento ou dado sensível no primeiro contato."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-5 grid gap-10 lg:grid-cols-12">
          {/* Endereço e contato */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#d3d8e3] bg-white p-7 space-y-5 shadow-sm">
              <h2 className="text-xl font-bold text-[#061a44]">Endereço e contato</h2>

              <div className="space-y-4 text-sm text-[#2a3858]">
                <a
                  href={SERCLIN.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 hover:text-[#061a44]"
                >
                  <MapPin className="h-5 w-5 text-[#18be5c] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="block text-[#061a44]">{SERCLIN.name}</strong>
                    {SERCLIN.address}
                  </span>
                </a>

                <a
                  href={SERCLIN.phoneHref}
                  className="flex items-center gap-3 hover:text-[#061a44]"
                >
                  <Phone className="h-5 w-5 text-[#18be5c] shrink-0" aria-hidden="true" />
                  <span>Telefone e WhatsApp: {SERCLIN.phoneDisplay}</span>
                </a>

                <div className="flex items-center gap-3">
                  <Globe className="h-5 w-5 text-[#18be5c] shrink-0" aria-hidden="true" />
                  <span>Site: {SERCLIN.siteUrl}</span>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-[#18be5c] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Responsável técnica: {SERCLIN.responsible.name}, neuropsicóloga,{" "}
                    {SERCLIN.responsible.crp}.
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-[#18be5c] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Horário de atendimento humano: {SERCLIN.hours}.</span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#e3e7f0]">
                <a
                  href={getWhatsAppUrl("geral")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="serclin-btn-whatsapp w-full"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Falar no WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-[#e3e7f0] bg-[#eef3fb] p-6 text-sm text-[#2a3858]">
              <p className="font-semibold text-[#061a44]">Área de atendimento</p>
              <p className="mt-2 leading-relaxed">
                Atendemos Rio Branco e entornos: {SERCLIN.surroundingRegions.join(", ")}.
              </p>
            </div>
          </div>

          {/* Formulário nos 8 campos exatos */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#d3d8e3] bg-white p-7 sm:p-9 shadow-sm">
              {submitted ? (
                <div className="py-6 space-y-5">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#061a44]">Mensagem registrada</h2>
                  <p className="text-base leading-relaxed text-[#2a3858]">
                    Recebemos sua mensagem. A equipe responde em horário comercial, das 8h às 12h e
                    das 14h às 18h, de segunda a sexta.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={buildSummaryWhatsApp()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="serclin-btn-whatsapp"
                    >
                      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span>Enviar também pelo WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setNome("");
                        setTelefone("");
                        setQuem("");
                        setIdade("");
                        setRelato("");
                        setLaudoAnterior("");
                        setComoChegou("");
                        setConsentimento(false);
                      }}
                      className="rounded-xl border border-[#d3d8e3] px-5 py-3 text-sm font-semibold text-[#061a44] hover:bg-[#f5f7fb]"
                    >
                      Enviar outra mensagem
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="text-xl font-bold text-[#061a44]">Envie sua mensagem</h2>

                  {/* 1. Nome completo */}
                  <div>
                    <label
                      htmlFor="contato-nome"
                      className="block text-sm font-semibold text-[#0d1b3a] mb-1.5"
                    >
                      1. Nome completo
                    </label>
                    <input
                      id="contato-nome"
                      type="text"
                      required
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      placeholder="Seu nome completo"
                      className="w-full rounded-xl border border-[#cfd5e3] bg-white px-4 py-3 text-sm text-[#0d1b3a] outline-none focus:border-[#064999] focus:ring-2 focus:ring-[#064999]/15"
                    />
                  </div>

                  {/* 2. Telefone com WhatsApp */}
                  <div>
                    <label
                      htmlFor="contato-telefone"
                      className="block text-sm font-semibold text-[#0d1b3a] mb-1.5"
                    >
                      2. Telefone com WhatsApp
                    </label>
                    <input
                      id="contato-telefone"
                      type="tel"
                      required
                      value={telefone}
                      onChange={(e) => setTelefone(e.target.value)}
                      placeholder="(68) 99999-9999"
                      className="w-full rounded-xl border border-[#cfd5e3] bg-white px-4 py-3 text-sm text-[#0d1b3a] outline-none focus:border-[#064999] focus:ring-2 focus:ring-[#064999]/15"
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* 3. Quem precisa do atendimento */}
                    <div>
                      <label
                        htmlFor="contato-quem"
                        className="block text-sm font-semibold text-[#0d1b3a] mb-1.5"
                      >
                        3. Quem precisa do atendimento
                      </label>
                      <select
                        id="contato-quem"
                        required
                        value={quem}
                        onChange={(e) => setQuem(e.target.value)}
                        className="w-full rounded-xl border border-[#cfd5e3] bg-white px-4 py-3 text-sm text-[#0d1b3a] outline-none focus:border-[#064999] focus:ring-2 focus:ring-[#064999]/15"
                      >
                        <option value="">Selecione</option>
                        {WHO_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* 4. Idade */}
                    <div>
                      <label
                        htmlFor="contato-idade"
                        className="block text-sm font-semibold text-[#0d1b3a] mb-1.5"
                      >
                        4. Idade
                      </label>
                      <input
                        id="contato-idade"
                        type="text"
                        required
                        value={idade}
                        onChange={(e) => setIdade(e.target.value)}
                        placeholder="Ex.: 9 anos ou 34 anos"
                        className="w-full rounded-xl border border-[#cfd5e3] bg-white px-4 py-3 text-sm text-[#0d1b3a] outline-none focus:border-[#064999] focus:ring-2 focus:ring-[#064999]/15"
                      />
                    </div>
                  </div>

                  {/* 5. O que está acontecendo */}
                  <div>
                    <label
                      htmlFor="contato-relato"
                      className="block text-sm font-semibold text-[#0d1b3a] mb-1.5"
                    >
                      5. O que está acontecendo
                    </label>
                    <textarea
                      id="contato-relato"
                      rows={4}
                      required
                      value={relato}
                      onChange={(e) => setRelato(e.target.value)}
                      placeholder="Conte brevemente a situação ou a dúvida principal (não é necessário enviar documentos neste primeiro contato)."
                      className="w-full rounded-xl border border-[#cfd5e3] bg-white px-4 py-3 text-sm text-[#0d1b3a] outline-none focus:border-[#064999] focus:ring-2 focus:ring-[#064999]/15 resize-y"
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* 6. Já existe avaliação ou laudo anterior */}
                    <div>
                      <label
                        htmlFor="contato-laudo"
                        className="block text-sm font-semibold text-[#0d1b3a] mb-1.5"
                      >
                        6. Já existe avaliação ou laudo anterior
                      </label>
                      <select
                        id="contato-laudo"
                        required
                        value={laudoAnterior}
                        onChange={(e) => setLaudoAnterior(e.target.value)}
                        className="w-full rounded-xl border border-[#cfd5e3] bg-white px-4 py-3 text-sm text-[#0d1b3a] outline-none focus:border-[#064999] focus:ring-2 focus:ring-[#064999]/15"
                      >
                        <option value="">Selecione</option>
                        {PRIOR_EVAL_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* 7. Como chegou até a clínica */}
                    <div>
                      <label
                        htmlFor="contato-origem"
                        className="block text-sm font-semibold text-[#0d1b3a] mb-1.5"
                      >
                        7. Como chegou até a clínica
                      </label>
                      <select
                        id="contato-origem"
                        required
                        value={comoChegou}
                        onChange={(e) => setComoChegou(e.target.value)}
                        className="w-full rounded-xl border border-[#cfd5e3] bg-white px-4 py-3 text-sm text-[#0d1b3a] outline-none focus:border-[#064999] focus:ring-2 focus:ring-[#064999]/15"
                      >
                        <option value="">Selecione</option>
                        {SOURCE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* 8. Consentimento de contato */}
                  <label className="flex items-start gap-3 rounded-xl border border-[#e3e7f0] bg-[#f8fafe] p-4 text-sm text-[#2a3858] cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={consentimento}
                      onChange={(e) => setConsentimento(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-[#cfd5e3] accent-[#061a44]"
                    />
                    <span>
                      8. Autorizo o Instituto SerClin a entrar em contato comigo pelo WhatsApp ou
                      telefone informado para responder a esta mensagem.
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#061a44] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0d2a66] active:scale-[0.98] cursor-pointer"
                  >
                    Enviar mensagem
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
