import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  desc?: string;
  number?: string;
  align?: "left" | "center";
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  desc,
  number,
  align = "left",
  action,
  className = "",
}: SectionHeadingProps) {
  if (align === "center") {
    return (
      <Reveal className={`mx-auto mb-12 max-w-2xl text-center ${className}`}>
        {eyebrow && (
          <p className="mono mb-3 inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan shadow-xs backdrop-blur-sm">
            {number && <span className="text-violet font-bold">[{number}]</span>}
            <span className="size-1.5 rounded-full bg-lime animate-pulse" />
            {eyebrow}
          </p>
        )}
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-foreground">
          {title}
        </h2>
        {desc && (
          <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {desc}
          </p>
        )}
        {action && <div className="mt-5 flex justify-center">{action}</div>}
      </Reveal>
    );
  }

  return (
    <Reveal className={`mb-10 sm:mb-14 ${className}`}>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          {eyebrow && (
            <div className="mono mb-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary backdrop-blur-sm">
              {number && (
                <span className="rounded bg-gradient-to-r from-cyan/25 to-violet/25 px-1.5 py-0.5 text-cyan border border-cyan/30 font-bold">
                  //{number}
                </span>
              )}
              <span className="size-1.5 rounded-full bg-lime animate-pulse" />
              <span>{eyebrow}</span>
            </div>
          )}
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.65rem] text-foreground leading-[1.12]">
            {title}
          </h2>
          <div
            className="mt-3 h-[3px] w-20 rounded-full opacity-90"
            style={{ background: "var(--gradient-rainbow)" }}
          />
          {desc && (
            <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground sm:text-base max-w-xl">
              {desc}
            </p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </Reveal>
  );
}

export function Section({
  id,
  children,
  className = "",
  background,
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
  background?: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-24 overflow-hidden px-5 py-16 sm:py-24 ${className}`}
    >
      {background}
      <div className="relative z-10 mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}
