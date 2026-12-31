import { Link } from "react-router-dom";
import { MapPin, Phone, MessageCircle, Clock, Instagram, Lock } from "lucide-react";
import logoMark from "@/assets/logo-serclin.png";
import { getWhatsAppUrl, SERCLIN } from "@/data/serclin";

export function PublicFooter() {
  return (
    <footer className="bg-[#071a38] text-white border-t border-[#d4a84b]/20">
      <div className="mx-auto max-w-[1160px] px-5 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white p-1.5 ring-1 ring-[#d4a84b]/60 shadow-sm">
                <img
                  src={logoMark}
                  alt="Instituto SerClin"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="leading-none">
                <p className="font-editorial text-[24px] font-medium text-white leading-none">
                  {SERCLIN.name}
                </p>
                <p className="mt-1.5 text-xs text-[#e8c266]">{SERCLIN.tagline}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              Responsável técnica: <strong className="text-white">{SERCLIN.responsible.name}</strong>,
              neuropsicóloga, <strong className="text-[#f0cf7b]">{SERCLIN.responsible.crp}</strong>.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={SERCLIN.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram do Instituto SerClin"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#d4a84b] hover:bg-[#d4a84b]/20"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={getWhatsAppUrl("geral")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp do Instituto SerClin"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#d4a84b] hover:bg-[#d4a84b]/20"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#e8c266] mb-4">
              Atendimento
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/familias" className="hover:text-white transition-colors">
                  Para famílias
                </Link>
              </li>
              <li>
                <Link to="/empresas" className="hover:text-white transition-colors">
                  Para empresas (NR-1)
                </Link>
              </li>
              <li>
                <Link to="/escolas" className="hover:text-white transition-colors">
                  Para escolas
                </Link>
              </li>
              <li>
                <Link to="/escritorios" className="hover:text-white transition-colors">
                  Escritórios e órgãos públicos
                </Link>
              </li>
              <li>
                <Link to="/serclin-social" className="hover:text-white transition-colors">
                  Programa SerClin Social
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#e8c266] mb-4">
              Institucional
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/sobre" className="hover:text-white transition-colors">
                  Sobre a clínica e a equipe
                </Link>
              </li>
              <li>
                <Link to="/laudos" className="hover:text-white transition-colors">
                  Laudos, relatórios e declarações
                </Link>
              </li>
              <li>
                <Link to="/conteudo" className="hover:text-white transition-colors">
                  Conteúdo técnico
                </Link>
              </li>
              <li>
                <Link to="/contato" className="hover:text-white transition-colors">
                  Contato e endereço
                </Link>
              </li>
              <li>
                <Link to="/portal" className="text-[#f0cf7b] hover:text-white transition-colors font-medium">
                  Portal do Paciente
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
                >
                  <Lock className="w-3.5 h-3.5 text-[#e8c266]" aria-hidden="true" />
                  <span>Acesso da equipe</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#e8c266] mb-4">
              Contato
            </h3>
            <a
              href={SERCLIN.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2.5 text-sm text-slate-300 hover:text-white transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#e8c266] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{SERCLIN.address}</span>
            </a>
            <a
              href={SERCLIN.phoneHref}
              className="flex items-center gap-2.5 text-sm text-slate-300 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-[#e8c266] shrink-0" aria-hidden="true" />
              <span>{SERCLIN.phoneDisplay}</span>
            </a>
            <div className="flex items-start gap-2.5 text-sm text-slate-300">
              <Clock className="w-4 h-4 text-[#e8c266] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Atendimento humano: {SERCLIN.hours}.</span>
            </div>
            <div className="pt-2">
              <a
                href={getWhatsAppUrl("geral")}
                target="_blank"
                rel="noopener noreferrer"
                className="serclin-btn-gold !py-2.5 !px-5 !text-xs"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Falar no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {SERCLIN.name} — Rio Branco (AC). Responsável técnica:{" "}
            {SERCLIN.responsible.name} ({SERCLIN.responsible.crp}).
          </p>
          <p>{SERCLIN.siteUrl}</p>
        </div>
      </div>
    </footer>
  );
}
