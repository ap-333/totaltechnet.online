export function Section({
  id, eyebrow, title, intro, children, tone = "base", className = "", align = "left",
}: {
  id?: string; eyebrow?: string; title?: string; intro?: string; children?: React.ReactNode;
  tone?: "base" | "alt"; className?: string; align?: "left" | "center";
}) {
  return (
    <section id={id} className={`py-16 sm:py-24 ${tone === "alt" ? "bg-bg2/60 border-y border-line/60" : ""} ${className}`}>
      <div className="container-x">
        {(eyebrow || title || intro) && (
          <header className={`mb-10 max-w-3xl sm:mb-14 ${align === "center" ? "mx-auto text-center" : ""}`}>
            {eyebrow && <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-cyan">{eyebrow}</p>}
            {title && <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h2>}
            {intro && <p className="mt-4 text-lg leading-relaxed text-mute">{intro}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
