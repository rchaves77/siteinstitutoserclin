import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { SERCLIN } from "@/data/serclin";
import heroBg from "@/assets/hero-bg.jpg";
import logoMark from "@/assets/logo-serclin.png";

interface PageHeaderProps {
  breadcrumb: string;
  title: string;
  subtitle?: string;
  backgroundImage?: string;
}

export function PageHeader({
  breadcrumb,
  title,
  subtitle,
  backgroundImage = heroBg,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-[#071a38] pt-28 pb-16 sm:pt-32 sm:pb-20 text-white border-b border-[#d4a84b]/25">
      <img
        src={backgroundImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 h-full w-full object-cover object-center opacity-30"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(95deg, rgba(7, 26, 56, 0.94) 0%, rgba(7, 26, 56, 0.84) 55%, rgba(7, 26, 56, 0.66) 100%), radial-gradient(ellipse at 85% 20%, rgba(212, 168, 75, 0.16), transparent 55%)",
        }}
        aria-hidden="true"
      />
      <img
        src={logoMark}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-24 top-1/2 -translate-y-1/2 h-[380px] sm:h-[440px] w-auto object-contain brightness-0 invert opacity-[0.06]"
      />
      <div className="relative mx-auto max-w-[1160px] px-5">
        <nav
          aria-label="Navegação estrutural"
          className="mb-5 flex items-center gap-1.5 text-xs font-medium text-slate-300/80"
        >
          <Link to="/" className="hover:text-white transition-colors">
            Início
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400/70" aria-hidden="true" />
          <span className="text-[#e8c266]">{breadcrumb}</span>
        </nav>

        <div className="max-w-3xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d4a84b]/35 bg-white/5 px-3.5 py-1 text-xs font-medium text-[#f0cf7b] backdrop-blur-sm">
            <span>
              {SERCLIN.responsible.name} • {SERCLIN.responsible.crp}
            </span>
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[48px] font-normal tracking-tight leading-[1.12] text-white">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-200 max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
