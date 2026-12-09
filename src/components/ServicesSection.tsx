import { ArrowUpRight } from 'lucide-react';
import { STUDIO_SERVICES } from '../data/studioData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const handleInquire = (title: string) => {
    onSelectService(title);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="services"
      className="border-t border-white/10 bg-[#08080A] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#F97316]">
              05. Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8F7F4] md:text-4xl">
              Studio Services
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            Tailored production and post-production workflows designed around your brand, campaign timeline, and creative vision.
          </p>
        </div>

        {/* 6 Editorial Service Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {STUDIO_SERVICES.map((service) => (
            <div
              key={service.number}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0E0E11] p-7 transition-colors duration-200 hover:border-[#F97316]/55"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tabular-nums text-[#F97316]">
                    {service.number}.
                  </span>
                  <button
                    type="button"
                    onClick={() => handleInquire(service.title)}
                    aria-label={`Inquire about ${service.title}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-[#141418] text-[#A1A1AA] transition-colors group-hover:border-[#F97316]/60 group-hover:text-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-[#F8F7F4]">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 border-t border-white/8 pt-4">
                <p className="text-xs text-[#71717A]">{service.deliverables}</p>
                <button
                  type="button"
                  onClick={() => handleInquire(service.title)}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#F8F7F4] hover:text-[#F97316] transition-colors focus-visible:outline-none focus-visible:underline"
                >
                  <span>Discuss this service</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
