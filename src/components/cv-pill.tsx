import { Download } from "lucide-react";

export function CvPill() {
  return (
    <div className="cv-pill mt-8 flex min-h-[92px] w-full max-w-[540px] items-center gap-4 rounded-[14px] px-4 py-4 text-left text-oz-text sm:mt-10 sm:px-5">
      <a
        href="/ryan-eloy-cv.pdf"
        download="ryan-eloy-cv.pdf"
        hrefLang="en"
        className="flex min-w-0 flex-1 items-center gap-4 text-oz-text no-underline after:absolute after:inset-0 after:content-['']"
      >
        <span className="cv-pill__icon grid size-12 shrink-0 place-items-center rounded-[10px]">
          <Download aria-hidden size={25} strokeWidth={2} />
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="display-type text-[17px] font-semibold leading-tight text-oz-text">
            Download CV
          </span>
          <span className="tui-mono text-[13px] leading-tight text-oz-text-mute">
            PDF · English
          </span>
        </span>
      </a>
      <a
        href="/ryan-eloy-curriculo.pdf"
        download="ryan-eloy-curriculo.pdf"
        hrefLang="pt-BR"
        lang="pt-BR"
        aria-label="Baixar currículo em português (PDF)"
        className="cv-pill__alt tui-mono relative z-[1] shrink-0 rounded-[8px] px-2.5 py-1.5 text-[12px] uppercase leading-none no-underline"
      >
        PT-BR
      </a>
    </div>
  );
}
