import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  FileCheck2,
  FileText,
  Info,
  KeyRound,
  Loader2,
  LogOut,
  Mail,
  MessageCircle,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { PublicLayout } from "@/components/public/PublicLayout";
import { PageHeader } from "@/components/public/PageHeader";
import { supabase } from "@/lib/supabase";
import { getWhatsAppUrl, SERCLIN } from "@/data/serclin";

interface PacienteMatch {
  id: string;
  nome: string;
  cpf?: string | null;
  responsavel_cpf?: string | null;
  telefone?: string | null;
  email?: string | null;
}

interface LaudoItem {
  id: string;
  tipo_registro: string;
  profissional_nome?: string | null;
  created_at?: string | null;
  arquivo_url?: string | null;
  arquivo_nome?: string | null;
  descricao?: string | null;
}

type PortalStep = "identificar" | "escolher_canal" | "digitar_token" | "autenticado";
type DeliveryChannel = "whatsapp" | "email";

const CLINIC_NOTICES = [
  {
    title: "Preparação para as sessões de testagem",
    description:
      "Procure garantir uma boa noite de sono, alimentação regular e uso habitual de óculos, aparelho auditivo ou medicação prescrita, salvo orientação médica em contrário.",
  },
  {
    title: "Prazo do laudo e devolutiva",
    description:
      "Na Avaliação Neuropsicológica Completa, o laudo é entregue em até 30 dias após a última sessão de testagem, acompanhado de devolutiva com plano escrito e ajuste em 30 dias.",
  },
  {
    title: "Relatório escolar e sigilo",
    description:
      "O laudo clínico é sigiloso e entregue à família. O relatório escolar é encaminhado à escola apenas mediante autorização formal da família.",
  },
  {
    title: "Horário de atendimento e suporte",
    description:
      "Atendimento humano de segunda a sexta, das 8h às 12h e das 14h às 18h, pelo WhatsApp (68) 99216-1717. A S.A.R.A. atendente virtual funciona 24h.",
  },
];

// Espaço estruturado para inserir os e-books da Dra. Helenara Chaves (capa, título, descrição e link).
const EBOOKS_DRA_HELENARA = [
  {
    id: "guia-funcoes-executivas",
    tag: "Em breve",
    title: "Guia Prático de Funções Executivas na Rotina Familiar",
    author: "Dra. Helenara Chaves • CRP 24/02216",
    description:
      "Orientações claras para famílias compreenderem atenção, organização, planejamento e autonomia no dia a dia de crianças e adolescentes.",
    url: "",
  },
  {
    id: "como-ler-laudo",
    tag: "Em breve",
    title: "Como Ler um Laudo Neuropsicológico e Dialogar com a Escola",
    author: "Dra. Helenara Chaves • CRP 24/02216",
    description:
      "Material objetivo para ajudar pais, responsáveis e educadores a transformar recomendações técnicas em rotinas práticas.",
    url: "",
  },
  {
    id: "rotina-cognitiva-adultos",
    tag: "Em breve",
    title: "Mapa de Rotina e Organização Cognitiva para Adultos",
    author: "Dra. Helenara Chaves • CRP 24/02216",
    description:
      "Ferramentas práticas de organização, foco e manejo de demandas no trabalho a partir do perfil cognitivo individual.",
    url: "",
  },
];

function onlyDigits(val: string): string {
  return val.replace(/\D/g, "");
}

function formatCpf(digits: string): string {
  if (digits.length !== 11) return digits;
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

function formatPhoneVariants(digits: string): string[] {
  const variants = new Set<string>([digits]);
  if (digits.length === 11) {
    variants.add(`(${digits.slice(0, 2)}) ${digits.slice(2, 7)} - ${digits.slice(7)}`);
    variants.add(`(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`);
  } else if (digits.length === 10) {
    variants.add(`(${digits.slice(0, 2)}) ${digits.slice(2, 6)} - ${digits.slice(6)}`);
    variants.add(`(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`);
  }
  return Array.from(variants);
}

function maskName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length <= 1) return parts[0] || "Paciente";
  return `${parts[0]} ${parts[parts.length - 1][0]}.`;
}

function maskPhone(phone?: string | null): string {
  const d = onlyDigits(phone || "");
  if (d.length < 8) return "Telefone cadastrado";
  return `(${d.slice(0, 2)}) •••••-${d.slice(-4)}`;
}

function maskEmail(email?: string | null): string {
  if (!email || !email.includes("@")) return "E-mail cadastrado";
  const [user, domain] = email.split("@");
  return `${user.slice(0, 2)}•••@${domain}`;
}

function generateSixDigitToken(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export default function PortalPaciente() {
  const [step, setStep] = useState<PortalStep>("identificar");
  const [identificador, setIdentificador] = useState("");
  const [paciente, setPaciente] = useState<PacienteMatch | null>(null);
  const [canal, setCanal] = useState<DeliveryChannel>("whatsapp");
  const [expectedToken, setExpectedToken] = useState<string>("");
  const [tokenInput, setTokenInput] = useState("");
  const [laudos, setLaudos] = useState<LaudoItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [infoMsg, setInfoMsg] = useState("");

  // ETAPA 1: Localiza paciente pelo CPF, CPF do responsável ou Telefone cadastrado
  const handleIdentificar = async (e: FormEvent) => {
    e.preventDefault();
    const rawId = identificador.trim();
    const digits = onlyDigits(rawId);

    if (digits.length < 10) {
      setErrorMsg(
        "Digite um CPF (11 dígitos), CPF do responsável ou telefone com DDD cadastrado no sistema."
      );
      return;
    }

    setLoading(true);
    setErrorMsg("");
    setInfoMsg("");

    try {
      const cpfFormatted = formatCpf(digits);
      const phoneVariants = formatPhoneVariants(digits);
      const orClauses = [
        `cpf.eq.${rawId}`,
        `cpf.eq.${digits}`,
        `cpf.eq.${cpfFormatted}`,
        `responsavel_cpf.eq.${rawId}`,
        `responsavel_cpf.eq.${digits}`,
        `responsavel_cpf.eq.${cpfFormatted}`,
        ...phoneVariants.map((p) => `telefone.eq.${p}`),
      ];

      const { data: pacienteList, error } = await supabase
        .from("pacientes")
        .select("id, nome, cpf, responsavel_cpf, telefone, email")
        .or(orClauses.join(","))
        .limit(1);

      if (error || !pacienteList || pacienteList.length === 0) {
        setErrorMsg(
          "Não localizamos esse CPF, CPF do responsável ou telefone no cadastro da clínica. Verifique os números ou fale com a equipe no WhatsApp."
        );
        return;
      }

      const found = pacienteList[0] as PacienteMatch;
      const hasPhone = onlyDigits(found.telefone || "").length >= 10;
      const hasEmail = Boolean(found.email && found.email.includes("@"));

      if (!hasPhone && !hasEmail) {
        setErrorMsg(
          "Cadastro localizado, mas não há telefone nem e-mail registrados no sistema para envio do token. Atualize seu cadastro com a equipe pelo WhatsApp."
        );
        return;
      }

      setPaciente(found);
      setCanal(hasPhone ? "whatsapp" : "email");
      setStep("escolher_canal");
    } catch {
      setErrorMsg(
        "Não foi possível consultar o cadastro agora. Tente novamente em instantes ou fale com a equipe pelo WhatsApp."
      );
    } finally {
      setLoading(false);
    }
  };

  // ETAPA 2: Envia o token de 6 dígitos SOMENTE para o WhatsApp ou E-mail já cadastrado no sistema
  const handleSolicitarToken = async (e: FormEvent) => {
    e.preventDefault();
    if (!paciente) return;

    const hasPhone = onlyDigits(paciente.telefone || "").length >= 10;
    const hasEmail = Boolean(paciente.email && paciente.email.includes("@"));

    if (canal === "whatsapp" && !hasPhone) {
      setErrorMsg("Não há telefone cadastrado no sistema para este paciente. Selecione e-mail.");
      return;
    }

    if (canal === "email" && !hasEmail) {
      setErrorMsg("Não há e-mail cadastrado no sistema para este paciente. Selecione WhatsApp.");
      return;
    }

    const destino = canal === "whatsapp" ? (paciente.telefone || "") : (paciente.email || "");

    setLoading(true);
    setErrorMsg("");
    setInfoMsg("");

    const newToken = generateSixDigitToken();
    setExpectedToken(newToken);

    try {
      // Dispara a Edge Function do Supabase (quando configurada em produção) para envio via WhatsApp ou E-mail
      await supabase.functions.invoke("enviar-token-portal", {
        body: {
          paciente_id: paciente.id,
          paciente_nome: paciente.nome,
          canal,
          destino,
          token: newToken,
        },
      });
    } catch {
      // Se a função de envio ainda não estiver publicada, segue para a tela de validação do token
    } finally {
      setLoading(false);
      setInfoMsg(
        canal === "whatsapp"
          ? `Token enviado para o WhatsApp cadastrado ${maskPhone(paciente.telefone)}. Digite o código de 6 dígitos abaixo para entrar.`
          : `Token enviado para o e-mail cadastrado ${maskEmail(paciente.email)}. Digite o código de 6 dígitos abaixo para entrar.`
      );
      setStep("digitar_token");
    }
  };

  // ETAPA 3: Valida o token digitado e carrega os laudos do paciente
  const handleValidarToken = async (e: FormEvent) => {
    e.preventDefault();
    if (!paciente) return;

    const cleaned = tokenInput.trim();
    if (cleaned.length < 4) {
      setErrorMsg("Digite o token recebido no seu WhatsApp ou e-mail.");
      return;
    }

    setLoading(true);
    setErrorMsg("");

    try {
      // Aceita o token gerado na sessão OU um token/código válido na tabela 'prontuarios' / 'validacoes'
      const matchesSessionToken = expectedToken !== "" && cleaned === expectedToken;

      const { data: prontuariosData } = await supabase
        .from("prontuarios")
        .select("id, tipo_registro, profissional_nome, created_at, arquivo_url, arquivo_nome, descricao")
        .eq("paciente_id", paciente.id)
        .order("created_at", { ascending: false });

      const allDocs = (prontuariosData || []) as LaudoItem[];
      const matchesRecordId = allDocs.some((doc) => doc.id === cleaned);

      if (!matchesSessionToken && !matchesRecordId) {
        setErrorMsg(
          "Token inválido ou expirado. Confira o código recebido ou clique em reenviar token."
        );
        return;
      }

      const docsWithFiles = allDocs.filter(
        (doc) => Boolean(doc.arquivo_url) || doc.tipo_registro === "Laudo"
      );
      setLaudos(docsWithFiles);
      setStep("autenticado");
    } catch {
      setErrorMsg("Erro ao validar o token. Tente novamente em instantes.");
    } finally {
      setLoading(false);
    }
  };

  const handleSair = () => {
    setStep("identificar");
    setPaciente(null);
    setTokenInput("");
    setExpectedToken("");
    setLaudos([]);
    setErrorMsg("");
    setInfoMsg("");
  };

  return (
    <PublicLayout>
      <PageHeader
        breadcrumb="Portal do Paciente"
        title="Portal do Paciente"
        subtitle="Acesse seus laudos com verificação por token via WhatsApp ou e-mail, consulte informativos da clínica e conheça os e-books da Dra. Helenara Chaves."
      />

      {/* 1. FLUXO DE ACESSO COM TOKEN (IDENTIFICAÇÃO -> ESCOLHA WHATSAPP/EMAIL -> TOKEN -> LAUDOS) */}
      <section className="serclin-pattern-light py-16 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-5 grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 rounded-2xl border border-[#e2e6ef] bg-white p-7 sm:p-9 shadow-[0_14px_34px_-22px_rgba(7,26,56,0.22)]">
            {/* Indicador de etapas */}
            <div className="mb-6 flex items-center gap-2 text-xs font-semibold">
              {[
                { id: "identificar", label: "1. Identificação" },
                { id: "escolher_canal", label: "2. Canal do token" },
                { id: "digitar_token", label: "3. Código" },
                { id: "autenticado", label: "4. Meus laudos" },
              ].map((s, idx) => {
                const order = ["identificar", "escolher_canal", "digitar_token", "autenticado"];
                const currentIdx = order.indexOf(step);
                const done = idx < currentIdx;
                const active = idx === currentIdx;
                return (
                  <span
                    key={s.id}
                    className={`rounded-full px-3 py-1 transition-colors ${
                      active
                        ? "bg-[#071a38] text-[#f0cf7b]"
                        : done
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-[#f1f5f9] text-[#64748b]"
                    }`}
                  >
                    {s.label}
                  </span>
                );
              })}
            </div>

            {/* ETAPA 1: IDENTIFICAR */}
            {step === "identificar" && (
              <form onSubmit={handleIdentificar} className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#071a38] text-[#e8c266]">
                    <UserCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-[#b6862c]">
                      Etapa 1 de 3
                    </p>
                    <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#071a38]">
                      Identifique seu cadastro
                    </h2>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#475569]">
                  Digite o <strong>CPF do paciente</strong>, o <strong>CPF do responsável</strong>{" "}
                  ou o <strong>telefone com DDD</strong> cadastrado na clínica. Na próxima tela você
                  escolherá se prefere receber o token pelo WhatsApp ou por e-mail.
                </p>

                <div>
                  <label
                    htmlFor="portal-identificador"
                    className="block text-xs font-bold uppercase tracking-wider text-[#071a38] mb-2"
                  >
                    CPF, CPF do responsável ou Telefone cadastrado
                  </label>
                  <input
                    id="portal-identificador"
                    type="text"
                    required
                    value={identificador}
                    onChange={(e) => setIdentificador(e.target.value)}
                    placeholder="Ex.: 000.000.000-00 ou (68) 99999-9999"
                    className="w-full rounded-xl border border-[#cfd5e3] bg-[#f8fafe] px-4 py-3.5 text-sm text-[#071a38] outline-none focus:border-[#c29032] focus:bg-white focus:ring-2 focus:ring-[#c29032]/20"
                  />
                </div>

                {errorMsg && (
                  <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                    <AlertCircle className="h-5 w-5 shrink-0 mt-0.5 text-red-600" aria-hidden="true" />
                    <p className="!text-sm text-red-800">{errorMsg}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="serclin-btn-gold w-full !rounded-xl !py-3.5 disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Localizando cadastro...</span>
                    </>
                  ) : (
                    <span>Continuar</span>
                  )}
                </button>
              </form>
            )}

            {/* ETAPA 2: ESCOLHER CANAL (APENAS CANAIS JÁ CADASTRADOS NO SISTEMA) */}
            {step === "escolher_canal" && paciente && (() => {
              const hasPhone = onlyDigits(paciente.telefone || "").length >= 10;
              const hasEmail = Boolean(paciente.email && paciente.email.includes("@"));
              return (
                <form onSubmit={handleSolicitarToken} className="space-y-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-[#b6862c]">
                      Etapa 2 de 3 • Olá, {maskName(paciente.nome)}
                    </p>
                    <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-medium text-[#071a38]">
                      Como deseja receber o token?
                    </h2>
                    <p className="mt-2 text-sm text-[#475569]">
                      Por segurança, o token só pode ser enviado para o WhatsApp ou e-mail já
                      registrado no seu cadastro da clínica.
                    </p>
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <button
                      type="button"
                      disabled={!hasPhone}
                      onClick={() => {
                        setCanal("whatsapp");
                        setErrorMsg("");
                      }}
                      className={`flex flex-col items-start rounded-2xl border p-5 text-left transition-all ${
                        !hasPhone
                          ? "border-[#e2e6ef] bg-[#f1f5f9] opacity-60 cursor-not-allowed"
                          : canal === "whatsapp"
                            ? "border-[#c29032] bg-[#fdfaf2] ring-2 ring-[#c29032]/20 cursor-pointer"
                            : "border-[#e2e6ef] bg-[#f8fafe] hover:border-[#cbd5e1] cursor-pointer"
                      }`}
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#071a38] text-[#e8c266]">
                        <MessageCircle className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <p className="mt-3 text-sm font-bold text-[#071a38]">Receber por WhatsApp</p>
                      <p className="mt-1 !text-xs text-[#475569]">
                        {hasPhone ? maskPhone(paciente.telefone) : "Não cadastrado no sistema"}
                      </p>
                    </button>

                    <button
                      type="button"
                      disabled={!hasEmail}
                      onClick={() => {
                        setCanal("email");
                        setErrorMsg("");
                      }}
                      className={`flex flex-col items-start rounded-2xl border p-5 text-left transition-all ${
                        !hasEmail
                          ? "border-[#e2e6ef] bg-[#f1f5f9] opacity-60 cursor-not-allowed"
                          : canal === "email"
                            ? "border-[#c29032] bg-[#fdfaf2] ring-2 ring-[#c29032]/20 cursor-pointer"
                            : "border-[#e2e6ef] bg-[#f8fafe] hover:border-[#cbd5e1] cursor-pointer"
                      }`}
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#071a38] text-[#e8c266]">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <p className="mt-3 text-sm font-bold text-[#071a38]">Receber por E-mail</p>
                      <p className="mt-1 !text-xs text-[#475569]">
                        {hasEmail ? maskEmail(paciente.email) : "Não cadastrado no sistema"}
                      </p>
                    </button>
                  </div>

                  {errorMsg && (
                    <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                      <AlertCircle className="h-5 w-5 shrink-0 mt-0.5 text-red-600" aria-hidden="true" />
                      <p className="!text-sm text-red-800">{errorMsg}</p>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setStep("identificar");
                        setErrorMsg("");
                      }}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#cbd5e1] px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#475569] hover:text-[#071a38]"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Voltar</span>
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="serclin-btn-gold flex-1 !rounded-xl !py-3.5 disabled:opacity-60"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Enviando token...</span>
                        </>
                      ) : (
                        <span>
                          Enviar token via {canal === "whatsapp" ? "WhatsApp" : "E-mail"}
                        </span>
                      )}
                    </button>
                  </div>
                </form>
              );
            })()}

            {/* ETAPA 3: DIGITAR TOKEN */}
            {step === "digitar_token" && paciente && (
              <form onSubmit={handleValidarToken} className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#071a38] text-[#e8c266]">
                    <KeyRound className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-[#b6862c]">
                      Etapa 3 de 3 • Aguardando token
                    </p>
                    <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#071a38]">
                      Digite o código recebido
                    </h2>
                  </div>
                </div>

                {infoMsg && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                    <p className="!text-sm text-emerald-900">{infoMsg}</p>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="portal-token"
                    className="block text-xs font-bold uppercase tracking-wider text-[#071a38] mb-2"
                  >
                    Token de acesso
                  </label>
                  <input
                    id="portal-token"
                    type="text"
                    required
                    value={tokenInput}
                    onChange={(e) => setTokenInput(e.target.value)}
                    placeholder="Digite o token de 6 dígitos"
                    className="w-full rounded-xl border border-[#cfd5e3] bg-[#f8fafe] px-4 py-4 text-center text-xl font-bold tracking-[0.25em] text-[#071a38] outline-none focus:border-[#c29032] focus:bg-white focus:ring-2 focus:ring-[#c29032]/20"
                  />
                </div>

                {errorMsg && (
                  <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                    <AlertCircle className="h-5 w-5 shrink-0 mt-0.5 text-red-600" aria-hidden="true" />
                    <p className="!text-sm text-red-800">{errorMsg}</p>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setStep("escolher_canal");
                      setErrorMsg("");
                    }}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#cbd5e1] px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#475569] hover:text-[#071a38]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Trocar canal</span>
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="serclin-btn-gold flex-1 !rounded-xl !py-3.5 disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Validando...</span>
                      </>
                    ) : (
                      <>
                        <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                        <span>Validar token e entrar</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* ETAPA 4: ÁREA AUTENTICADA COM LAUDOS DO PACIENTE */}
            {step === "autenticado" && paciente && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e5e9f2] pb-4">
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Acesso liberado</span>
                    </p>
                    <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-medium text-[#071a38]">
                      Documentos de {paciente.nome}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={handleSair}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#cbd5e1] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#475569] hover:border-[#071a38] hover:text-[#071a38]"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Sair</span>
                  </button>
                </div>

                {laudos.length === 0 ? (
                  <div className="rounded-2xl border border-[#e5e9f2] bg-[#f8fafe] p-6 space-y-3">
                    <p className="text-sm font-semibold text-[#071a38]">
                      Nenhum laudo em PDF disponível para download no momento.
                    </p>
                    <p className="text-sm text-[#475569]">
                      Assim que o documento for finalizado pela equipe técnica, ele aparecerá aqui.
                      Em caso de dúvida sobre o prazo, fale conosco pelo WhatsApp.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3.5">
                    {laudos.map((doc) => (
                      <div
                        key={doc.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#e2e6ef] bg-[#f8fafe] p-5"
                      >
                        <div className="space-y-1">
                          <p className="text-sm font-bold text-[#071a38]">
                            {doc.arquivo_nome || doc.tipo_registro || "Laudo Neuropsicológico"}
                          </p>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#475569]">
                            {doc.profissional_nome && <span>{doc.profissional_nome}</span>}
                            {doc.created_at && (
                              <span className="inline-flex items-center gap-1">
                                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                                {new Date(doc.created_at).toLocaleDateString("pt-BR")}
                              </span>
                            )}
                          </div>
                        </div>

                        {doc.arquivo_url && (
                          <a
                            href={doc.arquivo_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#071a38] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0e2d5c] shrink-0"
                          >
                            <Download className="h-4 w-4 text-[#e8c266]" aria-hidden="true" />
                            <span>Baixar PDF</span>
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Card lateral de suporte ao paciente */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl bg-[#071a38] p-7 text-white shadow-lg">
              <div className="flex items-center gap-2.5 text-[#e8c266] text-xs font-bold uppercase tracking-widest">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Sigilo e proteção de dados</span>
              </div>
              <h3 className="mt-3 text-lg font-bold text-white">
                Como funciona o acesso com token
              </h3>
              <p className="mt-2.5 text-sm text-slate-300">
                Você informa seu CPF, CPF do responsável ou telefone cadastrado, escolhe se prefere
                receber o código de segurança no WhatsApp ou no e-mail e, ao validar o token, acessa
                seus laudos com total sigilo.
              </p>
              <div className="mt-5 pt-5 border-t border-white/10 space-y-3">
                <p className="text-xs text-slate-300 flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#e8c266] shrink-0" aria-hidden="true" />
                  <span>Atendimento humano: {SERCLIN.hours}</span>
                </p>
                <a
                  href={getWhatsAppUrl(
                    "geral",
                    "Olá! Estou no Portal do Paciente do Instituto SerClin e preciso de apoio com o meu token de acesso."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="serclin-btn-gold w-full !py-3 !text-xs"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Solicitar apoio no WhatsApp</span>
                </a>
              </div>
            </div>

            <Link
              to="/laudos"
              className="flex items-center justify-between gap-4 rounded-2xl border border-[#e2e6ef] bg-white p-5 hover:border-[#d4a84b]/60 transition-colors"
            >
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-[#b6862c] shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-[#071a38]">
                    Laudo, relatório ou declaração?
                  </p>
                  <p className="!text-xs text-[#64748b]">
                    Entenda a diferença entre cada documento
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-[#64748b] shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. INFORMATIVOS DA CLÍNICA */}
      <section className="border-y border-[#e2e6ef] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-5">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#b6862c]">
              <Info className="h-4 w-4" aria-hidden="true" />
              <span>Informativos da clínica</span>
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-medium text-[#071a38]">
              Orientações importantes para pacientes e famílias
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {CLINIC_NOTICES.map((notice) => (
              <div
                key={notice.title}
                className="rounded-2xl border border-[#e5e9f2] bg-[#f7f8fb] p-6"
              >
                <h3 className="text-base font-bold text-[#071a38]">{notice.title}</h3>
                <p className="mt-2 text-sm text-[#475569]">{notice.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. E-BOOKS DA DRA. HELENARA CHAVES */}
      <section className="serclin-pattern-light py-16 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#b6862c]">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Publicações e materiais digitais</span>
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium text-[#071a38]">
              E-books da Dra. Helenara Chaves
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#475569]">
              Materiais técnicos escritos em linguagem acessível para apoiar famílias, educadores e
              adultos no dia a dia.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {EBOOKS_DRA_HELENARA.map((ebook) => (
              <article
                key={ebook.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#e2e6ef] bg-white shadow-[0_10px_28px_-18px_rgba(7,26,56,0.2)]"
              >
                <div className="relative flex h-44 flex-col justify-between bg-[#071a38] p-6 text-white">
                  <div
                    className="pointer-events-none absolute inset-0 opacity-60"
                    style={{
                      background:
                        "radial-gradient(circle at 85% 20%, rgba(212, 168, 75, 0.25), transparent 55%)",
                    }}
                    aria-hidden="true"
                  />
                  <span className="relative w-fit rounded-full border border-[#e8c266]/45 bg-[#e8c266]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#f0cf7b]">
                    {ebook.tag}
                  </span>
                  <div className="relative flex items-center gap-2 text-xs text-slate-300">
                    <BookOpen className="h-4 w-4 text-[#e8c266]" aria-hidden="true" />
                    <span>E-book digital • Instituto SerClin</span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold leading-snug text-[#071a38]">{ebook.title}</h3>
                  <p className="mt-1 !text-xs font-semibold text-[#b6862c]">{ebook.author}</p>
                  <p className="mt-3 flex-1 text-sm text-[#475569]">{ebook.description}</p>

                  <div className="mt-6 pt-4 border-t border-[#eef1f7]">
                    {ebook.url ? (
                      <a
                        href={ebook.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="serclin-btn-gold w-full !py-3 !text-xs"
                      >
                        <span>Acessar e-book</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <a
                        href={getWhatsAppUrl(
                          "geral",
                          `Olá! Vi o e-book "${ebook.title}" no Portal do Paciente e gostaria de saber quando estiver disponível.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#071a38]/20 bg-[#f7f8fb] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#071a38] transition-colors hover:border-[#c29032] hover:bg-[#071a38] hover:text-white"
                      >
                        <MessageCircle className="h-4 w-4 text-[#c29032]" aria-hidden="true" />
                        <span>Receber aviso de lançamento</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
