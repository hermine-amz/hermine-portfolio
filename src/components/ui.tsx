import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1168px] px-4 sm:px-6 ${className}`}>{children}</div>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="text-[13px] font-semibold text-prune sm:text-sm">{children}</span>;
}

export function H2({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`text-[26px] font-extrabold leading-[1.15] tracking-[-0.02em] sm:text-[40px] sm:leading-[1.1] sm:tracking-[-0.03em] ${className}`}>
      {children}
    </h2>
  );
}

export function SectionHead({ eyebrow, title, href, linkLabel }: { eyebrow: string; title: string; href?: string; linkLabel?: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex flex-col gap-1">
        <Eyebrow>{eyebrow}</Eyebrow>
        <H2>{title}</H2>
      </div>
      {href && (
        <Link href={href} className="font-semibold text-prune hover:text-prune-dark">
          {linkLabel} →
        </Link>
      )}
    </div>
  );
}

export function PageIntro({ eyebrow, title, text, children }: { eyebrow: string; title: string; text?: string; children?: ReactNode }) {
  return (
    <section className="flex flex-wrap items-end justify-between gap-8">
      <div className="flex max-w-[680px] flex-[1_1_560px] flex-col gap-3 sm:gap-4">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] sm:text-[52px] sm:leading-[1.06] sm:tracking-[-0.035em]">{title}</h1>
        {text && <p className="text-base leading-relaxed text-muted sm:text-lg">{text}</p>}
      </div>
      {children}
    </section>
  );
}

type BtnProps = { href: string; children: ReactNode; variant?: "primary" | "outline" | "white" | "ghost"; icon?: ReactNode; className?: string; external?: boolean };
export function Button({ href, children, variant = "primary", icon, className = "", external }: BtnProps) {
  const styles = {
    primary: "bg-prune text-white hover:bg-prune-dark",
    outline: "border-[1.5px] border-rose text-prune hover:border-prune",
    white: "bg-white text-ink hover:text-prune",
    ghost: "border-[1.5px] border-white text-white hover:bg-white/10",
  }[variant];
  const cls = `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-[22px] py-[13px] text-[15px] font-semibold transition-colors ${styles} ${className}`;
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {icon}
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {icon}
      {children}
    </Link>
  );
}

export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-1.5 font-bold text-prune hover:text-prune-dark">
      {children} <ArrowRight size={16} strokeWidth={2.2} />
    </Link>
  );
}

/** Zone réservée à une image ou une vidéo qui n'existe pas encore. */
export function Placeholder({ label, ratio = "16 / 9", tone = "#F4EAF3", className = "", rounded = "rounded-3xl" }: { label: string; ratio?: string; tone?: string; className?: string; rounded?: string }) {
  return (
    <div
      className={`flex items-center justify-center p-3 text-center text-sm text-muted ${rounded} ${className}`}
      style={{ aspectRatio: ratio, background: tone }}
    >
      {label}
    </div>
  );
}

export function Tag({ children, bg = "#F4EAF3", fg = "#7A3A6F" }: { children: ReactNode; bg?: string; fg?: string }) {
  return (
    <span className="whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold" style={{ background: bg, color: fg }}>
      {children}
    </span>
  );
}

export function CtaBand({ title = "Un projet en tête ?", text = "Application, automatisation ou vidéo : parlons-en.", withCv = true }: { title?: string; text?: string; withCv?: boolean }) {
  return (
    <section className="flex flex-col gap-4 rounded-3xl bg-prune px-[22px] py-7 text-white sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-6 sm:rounded-[32px] sm:p-14">
      <div className="flex flex-col gap-2">
        <H2 className="text-white">{title}</H2>
        <p className="text-base opacity-90 sm:text-lg">{text}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button href="/contact" variant="white" className="w-full font-bold sm:w-auto">
          Me contacter
        </Button>
        {withCv && (
          <Button href="/cv" variant="ghost" className="hidden sm:inline-flex">
            Télécharger mon CV
          </Button>
        )}
      </div>
    </section>
  );
}
