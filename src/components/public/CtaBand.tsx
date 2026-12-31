import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl, type WhatsAppOrigin } from "@/data/serclin";

interface CtaBandProps {
  title: string;
  description?: string;
  buttonLabel: string;
  origin: WhatsAppOrigin;
  note?: string;
}

export function CtaBand({
  title,
  description,
  buttonLabel,
  origin,
  note,
}: CtaBandProps) {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-[1160px] px-5">
        <div className="relative overflow-hidden rounded-3xl bg-[#071a38] px-7 py-12 sm:px-12 sm:py-14 text-white shadow-[0_24px_60px_-28px_rgba(7,26,56,0.65)] border border-white/10">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 90% 15%, rgba(212, 168, 75, 0.2), transparent 50%), radial-gradient(circle at 10% 90%, rgba(30, 82, 164, 0.28), transparent 55%)",
            }}
            aria-hidden="true"
          />
          <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="font-['Playfair_Display',Georgia,serif] text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white">
                {title}
              </h2>
              {description && (
                <p className="mt-3.5 text-base leading-relaxed text-slate-300">{description}</p>
              )}
              {note && <p className="mt-3 text-xs text-[#e8c266]/90">{note}</p>}
            </div>

            <div className="shrink-0">
              <a
                href={getWhatsAppUrl(origin)}
                target="_blank"
                rel="noopener noreferrer"
                className="serclin-btn-gold"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{buttonLabel}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
