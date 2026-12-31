import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { ArrowLeft, KeyRound, Loader2, Lock, Mail, ShieldCheck } from "lucide-react";
import logoMark from "@/assets/logo-serclin.png";
import { SERCLIN } from "@/data/serclin";

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError("E-mail ou senha incorretos.");
      setLoading(false);
    } else {
      navigate("/sistema");
    }
  };

  return (
    <div className="serclin-public relative min-h-screen overflow-hidden bg-[#071a38] flex flex-col items-center justify-center p-5 text-white">
      {/* Iluminação e arcos dourados sutis */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 20% 20%, rgba(28, 78, 155, 0.38), transparent 55%), radial-gradient(ellipse at 85% 80%, rgba(212, 168, 75, 0.16), transparent 55%)",
        }}
        aria-hidden="true"
      />
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
        viewBox="0 0 1200 700"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-40 660 C 320 500, 740 340, 1240 40"
          stroke="url(#loginGoldArc)"
          strokeWidth="2"
        />
        <defs>
          <linearGradient id="loginGoldArc" x1="0" y1="660" x2="1240" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#c29032" stopOpacity="0.1" />
            <stop offset="0.5" stopColor="#e8c266" stopOpacity="0.85" />
            <stop offset="1" stopColor="#c29032" stopOpacity="0.15" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative z-10 w-full max-w-md">
        {/* Identidade */}
        <div className="mb-7 flex flex-col items-center text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white p-2.5 ring-2 ring-[#e8c266]/70 shadow-xl">
            <img
              src={logoMark}
              alt="Instituto SerClin"
              className="h-full w-full object-contain"
            />
          </div>
          <h1 className="mt-4 font-editorial text-3xl font-normal text-white">
            {SERCLIN.name}
          </h1>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#e8c266]">
            Acesso da Equipe • {SERCLIN.responsible.crp}
          </p>
        </div>

        {/* Cartão de Login */}
        <div className="rounded-3xl border border-[#d4a84b]/30 bg-white p-7 sm:p-9 text-[#071a38] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.6)]">
          <div className="mb-6">
            <h2 className="font-editorial text-2xl font-medium text-[#071a38]">
              Área restrita
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Acesso exclusivo para profissionais e gestão clínica.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-bold uppercase tracking-wider text-[#071a38] mb-1.5"
              >
                E-mail profissional
              </label>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748b]"
                  aria-hidden="true"
                />
                <input
                  id="login-email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-xl border border-[#cfd5e3] bg-[#f8fafe] pl-10 pr-4 py-3 text-sm text-[#071a38] outline-none focus:border-[#c29032] focus:bg-white focus:ring-2 focus:ring-[#c29032]/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-bold uppercase tracking-wider text-[#071a38] mb-1.5"
              >
                Senha
              </label>
              <div className="relative">
                <Lock
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748b]"
                  aria-hidden="true"
                />
                <input
                  id="login-password"
                  type="password"
                  placeholder="Sua senha"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full rounded-xl border border-[#cfd5e3] bg-[#f8fafe] pl-10 pr-4 py-3 text-sm text-[#071a38] outline-none focus:border-[#c29032] focus:bg-white focus:ring-2 focus:ring-[#c29032]/20"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="serclin-btn-gold w-full !rounded-xl !py-3.5 mt-2 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Entrando...</span>
                </>
              ) : (
                <span>Entrar no Sistema</span>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#e5e9f2] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 font-semibold text-[#475569] hover:text-[#071a38] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Voltar ao site</span>
            </Link>

            <Link
              to="/portal"
              className="inline-flex items-center gap-1.5 font-semibold text-[#b6862c] hover:text-[#071a38] transition-colors"
            >
              <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sou paciente (ir para o Portal)</span>
            </Link>
          </div>
        </div>

        <p className="mt-6 flex items-center justify-center gap-1.5 text-xs text-slate-400">
          <ShieldCheck className="h-4 w-4 text-[#e8c266]" aria-hidden="true" />
          <span>Ambiente protegido • Instituto SerClin, Rio Branco (AC)</span>
        </p>
      </div>
    </div>
  );
}
