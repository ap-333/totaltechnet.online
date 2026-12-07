import Image from "next/image";

/** Decorative photo background with a navy overlay so text stays readable. Place inside a `relative overflow-hidden` parent. */
export function PhotoBg({
  src, priority = false, strength = "medium", position = "center",
}: { src: string; priority?: boolean; strength?: "soft" | "medium" | "strong"; position?: string }) {
  const overlay = {
    soft: "from-bg/55 via-bg/45 to-bg",
    medium: "from-bg/70 via-bg/55 to-bg",
    strong: "from-bg/80 via-bg/65 to-bg",
  }[strength];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0">
      <Image src={src} alt="" fill sizes="100vw" quality={70} priority={priority} className="object-cover" style={{ objectPosition: position }} />
      <div className={`absolute inset-0 bg-gradient-to-b ${overlay}`} />
    </div>
  );
}
