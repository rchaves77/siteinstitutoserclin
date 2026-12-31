import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ClipboardCheck, Clock, ShieldCheck, MessageCircle, ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import workshopImg from "@/assets/workshop.jpg";
import trainingImg from "@/assets/training.jpg";
import { mountVerusGradient } from "@/lib/verusGradient";
import { getWhatsAppUrl, SERCLIN } from "@/data/serclin";

interface HeroPanel {
  id: string;
  image: string;
  alt: string;
  title: string;
  subtitle: string;
  icon: "shield" | "clock" | "clipboard";
}

const PANELS: HeroPanel[] = [
  {
    id: "protocolo",
    image: trainingImg,
    alt: "Ambiente de trabalho técnico em neuropsicologia",
    title: "Protocolo próprio",
    subtitle: "Mais de 2.500 laudos emitidos",
    icon: "clipboard",
  },
  {
    id: "prazo",
    image: workshopImg,
    alt: "Atuação técnica com famílias, escolas e empresas",
    title: "Prazo por escrito",
    subtitle: "Escopo e entrega declarados",
    icon: "clock",
  },
  {
    id: "atendimento",
    image: heroBg,
    alt: "Atendimento clínico no Instituto SerClin em Rio Branco",
    title: "Atendimento humano",
    subtitle: "Seg a sex, 8h–12h e 14h–18h",
    icon: "shield",
  },
];

const PANEL_ORDER = [2, 1, 0];

export function VerusHero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(2);
  const [notePhase, setNotePhase] = useState<"idle" | "go" | "in">("idle");
  const [dimmedIndex, setDimmedIndex] = useState<number | null>(null);
  const [pausedByUser, setPausedByUser] = useState(false);

  // WebGL animated gradient background (Hero Verus)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let handle: ReturnType<typeof mountVerusGradient> | null = null;
    try {
      handle = mountVerusGradient(canvas, mq.matches);
    } catch {
      // Fallback gracefully to solid navy gradient background
    }

    const onVisibility = () => {
      if (document.hidden) handle?.pause();
      else handle?.play();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      handle?.destroy();
    };
  }, []);

  // Choreographed expandable panel & pill loop (Hero Verus)
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setActiveIndex(2);
      setNotePhase("in");
      setDimmedIndex(null);
      return;
    }

    let cancelled = false;
    let visible = true;
    const stageEl = stageRef.current;
    const observer =
      stageEl &&
      new IntersectionObserver(
        ([entry]) => {
          visible = entry.intersectionRatio >= 0.35;
        },
        { threshold: 0.35 }
      );
    if (observer && stageEl) observer.observe(stageEl);

    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        window.setTimeout(resolve, ms);
      });

    let cur = activeIndex;
    let step = PANEL_ORDER.indexOf(cur);
    if (step === -1) step = 0;

    async function runLoop() {
      const compact = window.matchMedia("(max-width: 860px)").matches;
      await sleep(compact ? 260 : 520);
      while (!cancelled) {
        while ((document.hidden || !visible || pausedByUser) && !cancelled) {
          await sleep(160);
        }
        if (cancelled) break;

        setDimmedIndex(null);
        setNotePhase("go");
        await sleep(compact ? 2850 : 4600);
        if (cancelled) break;

        setNotePhase("idle");
        await sleep(compact ? 80 : 120);
        if (cancelled) break;

        setDimmedIndex(cur);
        await sleep(compact ? 380 : 580);
        if (cancelled) break;

        while ((document.hidden || !visible || pausedByUser) && !cancelled) {
          await sleep(160);
        }
        if (cancelled) break;

        step = (step + 1) % PANEL_ORDER.length;
        cur = PANEL_ORDER[step];
        setActiveIndex(cur);
        setDimmedIndex(null);
      }
    }

    runLoop();

    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, [pausedByUser]);

  const handleSelectPanel = (index: number) => {
    setPausedByUser(true);
    setActiveIndex(index);
    setDimmedIndex(null);
    setNotePhase("in");
  };

  const renderIcon = (icon: HeroPanel["icon"]) => {
    if (icon === "clipboard") return <ClipboardCheck className="w-5 h-5 text-white" />;
    if (icon === "clock") return <Clock className="w-5 h-5 text-white" />;
    return <ShieldCheck className="w-5 h-5 text-white" />;
  };

  return (
    <section className="serclin-hero" id="top">
      <canvas ref={canvasRef} id="gc" aria-hidden="true" />
      <div className="serclin-hero-veil" aria-hidden="true" />

      <div className="serclin-hero-inner">
        <div className="serclin-hero-copy">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs font-medium tracking-wide text-blue-100 backdrop-blur-sm mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>
              {SERCLIN.responsible.name} • {SERCLIN.responsible.crp} • Rio Branco (AC)
            </span>
          </div>

          <h1>
            Neuropsicologia com{" "}
            <span className="serclin-title-emphasis">método, prazo e documento.</span>
          </h1>

          <p className="serclin-hero-sub">
            O Instituto SerClin atende famílias, escolas, escritórios e organizações em{" "}
            <strong className="text-white font-semibold">Rio Branco e entornos</strong>{" "}
            (Senador Guiomard, Acrelândia, Distrito de Extrema, Nova Califórnia, Vista Alegre do
            Abunã, Porto Acre, Vila do V e Vila do INCRA). Avaliação neuropsicológica, laudo e apoio
            técnico especializado sob responsabilidade da Dra. Helenara Chaves, neuropsicóloga com
            formação pela USP, mais de 10 anos de prática e mais de 2.500 laudos emitidos.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <a
              className="serclin-btn-whatsapp"
              href={getWhatsAppUrl("geral")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Falar no WhatsApp</span>
            </a>

            <Link
              to="/sobre"
              className="inline-flex items-center gap-2 rounded-[14px] border border-white/20 bg-white/8 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15 active:scale-[0.98]"
            >
              <span>Conheça a clínica</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div
          className="serclin-stage"
          ref={stageRef}
          aria-label="Destaques técnicos do Instituto SerClin"
        >
          {PANELS.map((panel, idx) => {
            const isOpen = idx === activeIndex;
            const isDim = idx === dimmedIndex;
            const showNote = isOpen ? notePhase : "idle";

            return (
              <button
                key={panel.id}
                type="button"
                onClick={() => handleSelectPanel(idx)}
                className={`serclin-p ${isOpen ? "open" : ""} ${isDim ? "dim" : ""}`}
                aria-label={`${panel.title}: ${panel.subtitle}`}
                aria-pressed={isOpen}
              >
                <div className="serclin-pw">
                  <img
                    src={panel.image}
                    alt={panel.alt}
                    loading={idx === 2 ? "eager" : "lazy"}
                    decoding="async"
                  />
                  <div
                    className={`serclin-n ${
                      showNote === "go" ? "go" : showNote === "in" ? "in" : ""
                    }`}
                  >
                    <i>{renderIcon(panel.icon)}</i>
                    <div className="serclin-tx">
                      <b>{panel.title}</b>
                      <span>{panel.subtitle}</span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
