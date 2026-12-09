import { BRAND } from '../data/studioData';

const STUDIO_PILLARS = [
  {
    title: 'Story-Driven Structure',
    detail:
      'Every cut serves a clear narrative arc—balancing pacing, silence, and momentum so viewers stay engaged from opening frame to final credit.',
  },
  {
    title: 'Cinematic Visual Craft',
    detail:
      'Intentional lighting, disciplined framing, and calibrated film-inspired color grading that give brands an unmistakable visual signature.',
  },
  {
    title: 'Precision Post-Production',
    detail:
      'Clean offline assembly, layered sound design, and multi-format finishing engineered for cinema screens, commercial spots, and social platforms.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-white/10 bg-[#050505] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Column */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#101012] lg:aspect-auto lg:h-full lg:min-h-[420px]">
              <img
                src="https://res.cloudinary.com/tt5udzte/image/upload/v1796811187/IMG_4499.JPG.jpg"
                alt="Ajay Kalyana, Founder & Creative Director of FILMIIIAJ"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="font-mono text-xs text-[#F97316]">
                  Founder &amp; Creative Director
                </p>
                <p className="mt-1 font-display text-xl font-semibold text-[#F8F7F4]">
                  {BRAND.founder}
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Story Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="font-mono text-xs tracking-[0.18em] text-[#F97316]">
                04. About The Studio
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8F7F4] md:text-4xl">
                Built on Storytelling, Discipline, and Visual Impact
              </h2>

              <div className="mt-6 space-y-5 text-base leading-relaxed text-[#D4D4D8]">
                <p>
                  <strong className="font-semibold text-[#F8F7F4]">{BRAND.name}</strong> is a creative video editing, videography, and production studio founded by{' '}
                  <strong className="font-semibold text-[#F8F7F4]">{BRAND.founder}</strong>. Built for brands, creators, cafes, and filmmakers who refuse generic visuals, the studio blends technical precision with cinematic instinct.
                </p>
                <p>
                  Whether directing on set behind the lens or sculpting emotion in the editing suite, every project receives bespoke attention—from narrative pacing and tactile sound design to custom color grading that transforms raw footage into a memorable story.
                </p>
              </div>
            </div>

            {/* Clean Hairline-Separated Pillars (No nested cards, no left border stripes) */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-white/12 pt-8 sm:grid-cols-3">
              {STUDIO_PILLARS.map((pillar) => (
                <div key={pillar.title}>
                  <h3 className="font-display text-base font-semibold text-[#F8F7F4]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
