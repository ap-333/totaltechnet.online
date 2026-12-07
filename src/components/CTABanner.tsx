import { PhoneCTA } from "./PhoneCTA";
import { PhotoBg } from "./PhotoBg";

export function CTABanner({
  title, text, support = "Independent connectivity assistance.", location, image = "/images/tower.jpg",
}: { image?: string; title: string; text?: string; support?: string; location: string }) {
  return (
    <section className="py-16 sm:py-20">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-[#10203a] via-card to-[#0e1a2e] px-6 py-12 text-center shadow-soft sm:px-14 sm:py-16">
          <PhotoBg src={image} strength="medium" />
          <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h2>
            {text && <p className="mx-auto mt-4 max-w-xl text-lg text-mute">{text}</p>}
            <div className="mt-8 flex justify-center">
              <PhoneCTA variant="large" label="Call" location={location} />
            </div>
            <p className="mt-4 text-sm text-mute">{support}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
