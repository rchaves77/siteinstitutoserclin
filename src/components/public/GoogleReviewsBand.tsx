import { Award, Star } from "lucide-react";

interface GoogleReview {
  name: string;
  text: string;
  meta: string;
}

const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    name: "Mariano Souza",
    text: "Ótimos profissionais, atendimento humanizado, laudos bem detalhados.",
    meta: "Avaliação pública no Google",
  },
  {
    name: "Widisney Oliveira",
    text: "Ótimo atendimento e profissionalismo de alto nível.",
    meta: "Avaliação pública no Google",
  },
  {
    name: "Pamila Maciel",
    text: "Maravilhosa, fui muito bem acolhida.",
    meta: "Avaliação pública no Google",
  },
  {
    name: "Madalene Gomes",
    text: "Experiência maravilhosa... profissional de excelência.",
    meta: "Avaliação pública no Google",
  },
  {
    name: "AFAC Associação Família Azul",
    text: "Sempre atenciosa, dedicada.",
    meta: "Avaliação pública no Google",
  },
  {
    name: "Neuma Lima",
    text: "Muito bom o atendimento.",
    meta: "Avaliação pública no Google",
  },
];

export function GoogleReviewsBand() {
  return (
    <section className="bg-[#071a38] py-16 sm:py-24 text-white">
      <div className="mx-auto max-w-[1160px] px-5">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-[#f0cf7b]">
            <Award className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Avaliações no Google</span>
          </span>
          <h2 className="mt-4 font-editorial text-3xl sm:text-4xl font-medium text-white">
            O que dizem sobre o atendimento
          </h2>
          <p className="mt-2.5 text-center text-sm sm:text-base text-slate-300">
            Avaliações públicas reais de quem passou pelo Instituto SerClin no Google (5,0 estrelas)
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {GOOGLE_REVIEWS.map((review) => (
            <article
              key={review.name}
              className="flex flex-col rounded-2xl bg-[#cbd5e1]/92 p-6 text-[#071a38] shadow-[0_14px_34px_-18px_rgba(0,0,0,0.45)]"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1 text-[#eab308]" aria-label="5 de 5 estrelas">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <span
                  className="font-editorial text-4xl leading-none text-white/80 select-none"
                  aria-hidden="true"
                >
                  ”
                </span>
              </div>

              <p className="mt-4 flex-1 text-sm sm:text-[15.5px] leading-relaxed text-[#1e293b]">
                “{review.text}”
              </p>

              <div className="mt-6 pt-4 border-t border-[#071a38]/15">
                <p className="font-semibold text-sm text-[#071a38] !text-left">{review.name}</p>
                <p className="text-xs text-[#475569] !text-left !text-[12.5px]">{review.meta}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
