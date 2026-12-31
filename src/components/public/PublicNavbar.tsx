import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, MessageCircle, ChevronDown, KeyRound, Lock } from "lucide-react";
import logoMark from "@/assets/logo-serclin.png";
import { getWhatsAppUrl, SERCLIN } from "@/data/serclin";
import { cn } from "@/lib/utils";

const PRIMARY_LINKS = [
  { label: "Início", to: "/" },
  { label: "Famílias", to: "/familias" },
  { label: "Empresas", to: "/empresas" },
  { label: "Escolas", to: "/escolas" },
  { label: "Sobre", to: "/sobre" },
];

const MORE_LINKS = [
  { label: "Portal do Paciente", to: "/portal" },
  { label: "Escritórios e Órgãos", to: "/escritorios" },
  { label: "Laudos e Documentos", to: "/laudos" },
  { label: "SerClin Social", to: "/serclin-social" },
  { label: "Conteúdo", to: "/conteudo" },
  { label: "Contato", to: "/contato" },
];

const ALL_LINKS = [...PRIMARY_LINKS, ...MORE_LINKS];

export function PublicNavbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const hasDarkHero = pathname === "/" || pathname === "/familias";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  const solidHeader = scrolled || !hasDarkHero || mobileOpen;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-200",
        solidHeader
          ? "bg-white/95 text-[#071a38] shadow-[0_1px_0_#e2e6ef,0_12px_28px_-18px_rgba(7,26,56,0.22)] backdrop-blur-md"
          : "bg-[#071a38]/40 text-white backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-3 px-5">
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white p-1.5 ring-1 ring-[#d4a84b]/60 shadow-sm">
            <img
              src={logoMark}
              alt="Instituto SerClin"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="leading-none">
            <span
              className={cn(
                "block font-editorial text-[23px] font-medium tracking-tight leading-none",
                solidHeader ? "text-[#071a38]" : "text-white"
              )}
            >
              {SERCLIN.name}
            </span>
            <span
              className={cn(
                "mt-1 block text-[10px] font-semibold tracking-[0.14em] uppercase",
                solidHeader ? "text-[#b6862c]" : "text-[#e8c266]"
              )}
            >
              {SERCLIN.responsible.crp}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-0.5 shrink-0" aria-label="Navegação principal">
          {PRIMARY_LINKS.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition-colors",
                  solidHeader
                    ? active
                      ? "bg-[#071a38]/8 text-[#071a38] font-semibold"
                      : "text-[#334155] hover:text-[#071a38] hover:bg-[#071a38]/5"
                    : active
                      ? "bg-white/15 text-[#f0cf7b] font-semibold"
                      : "text-slate-200 hover:text-white hover:bg-white/10"
                )}
              >
                {item.label}
              </Link>
            );
          })}

          <div
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              className={cn(
                "inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                solidHeader
                  ? "text-[#334155] hover:text-[#071a38] hover:bg-[#071a38]/5"
                  : "text-slate-200 hover:text-white hover:bg-white/10"
              )}
            >
              <span>Mais</span>
              <ChevronDown
                className={cn("w-4 h-4 transition-transform", moreOpen && "rotate-180")}
              />
            </button>

            {moreOpen && (
              <div className="absolute right-0 top-full pt-1.5 w-56">
                <div className="rounded-xl border border-[#e2e6ef] bg-white p-1.5 shadow-xl text-[#071a38]">
                  {MORE_LINKS.map((item) => {
                    const active = pathname === item.to;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={cn(
                          "block rounded-lg px-3 py-2 text-sm transition-colors",
                          active
                            ? "bg-[#071a38]/8 font-semibold text-[#071a38]"
                            : "text-[#334155] hover:bg-[#f7f8fb] hover:text-[#071a38]"
                        )}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/contato"
            className={cn(
              "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
              solidHeader
                ? pathname === "/contato"
                  ? "bg-[#071a38]/8 text-[#071a38] font-semibold"
                  : "text-[#334155] hover:text-[#071a38] hover:bg-[#071a38]/5"
                : "text-slate-200 hover:text-white hover:bg-white/10"
            )}
          >
            Contato
          </Link>
        </nav>

        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <Link
            to="/portal"
            className={cn(
              "inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-xs font-semibold transition-all active:scale-[0.97]",
              solidHeader
                ? "border border-[#d4a84b]/70 bg-[#f7f8fb] text-[#071a38] hover:border-[#c29032] hover:bg-[#071a38] hover:text-white"
                : "border border-[#e8c266]/65 bg-[#e8c266]/12 text-[#f0cf7b] hover:bg-[#e8c266] hover:text-[#071a38]"
            )}
          >
            <KeyRound className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Portal do Paciente</span>
          </Link>

          <Link
            to="/login"
            title="Acesso da Equipe"
            className={cn(
              "inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-xs font-semibold transition-all active:scale-[0.97]",
              solidHeader
                ? "border border-[#cbd5e1] bg-white text-[#334155] hover:border-[#071a38] hover:text-[#071a38]"
                : "border border-white/25 bg-white/5 text-slate-200 hover:border-white/60 hover:text-white"
            )}
          >
            <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Equipe</span>
          </Link>

          <a
            href={getWhatsAppUrl("geral")}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 text-xs font-bold uppercase tracking-wider transition-all active:scale-[0.97]",
              solidHeader
                ? "bg-[#071a38] text-white hover:bg-[#0e2d5c]"
                : "border border-white/40 bg-white/5 text-white hover:border-[#e8c266] hover:bg-[#e8c266]/15"
            )}
          >
            <MessageCircle className="w-4 h-4 shrink-0 text-[#e8c266]" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>

        <button
          type="button"
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <X className="w-6 h-6 text-[#071a38]" />
          ) : (
            <Menu className={cn("w-6 h-6", solidHeader ? "text-[#071a38]" : "text-white")} />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#e2e6ef] bg-white px-5 pb-6 pt-3 shadow-xl">
          <nav className="grid grid-cols-1 gap-1" aria-label="Navegação móvel">
            {ALL_LINKS.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "rounded-lg px-3 py-2.5 text-sm font-medium",
                    active
                      ? "bg-[#071a38]/8 text-[#071a38] font-semibold"
                      : "text-[#334155] hover:bg-[#f7f8fb]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 pt-4 border-t border-[#e2e6ef] flex flex-col gap-2.5">
            <Link
              to="/portal"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#c29032] bg-[#f7f8fb] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#071a38]"
            >
              <KeyRound className="w-4 h-4 text-[#c29032]" aria-hidden="true" />
              <span>Portal do Paciente</span>
            </Link>
            <a
              href={getWhatsAppUrl("geral")}
              target="_blank"
              rel="noopener noreferrer"
              className="serclin-btn-gold w-full"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Falar no WhatsApp</span>
            </a>
            <Link
              to="/login"
              className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#475569] hover:text-[#071a38] py-1.5"
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Acesso da equipe</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
