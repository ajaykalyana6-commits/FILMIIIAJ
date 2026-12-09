import { useState, useEffect } from 'react';
import { Mail, Instagram, Copy, Check, ArrowUpRight } from 'lucide-react';
import { BRAND, STUDIO_SERVICES } from '../data/studioData';

interface ContactSectionProps {
  preselectedService: string;
}

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [service, setService] = useState(
    preselectedService || STUDIO_SERVICES[0].title
  );
  const [projectNotes, setProjectNotes] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const buildBriefText = () => {
    const sender = name.trim() ? `My name is ${name.trim()}. ` : '';
    const notes = projectNotes.trim()
      ? `\n\nProject details:\n${projectNotes.trim()}`
      : '';
    return `Hi Ajay / ${BRAND.name},\n\n${sender}I would like to collaborate on: ${service}.${notes}`;
  };

  const mailtoHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `Project Inquiry — ${service} | ${BRAND.name}`
  )}&body=${encodeURIComponent(buildBriefText())}`;

  return (
    <section
      id="contact"
      className="border-t border-white/10 bg-[#050505] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Direct Contact Channels Column */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs tracking-[0.18em] text-[#F97316]">
              06. Start a Conversation
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8F7F4] md:text-4xl">
              Let&apos;s Create Something Unforgettable
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#A1A1AA]">
              Have a commercial brief, brand story, cafe shoot, or post-production project in mind? Reach out directly via email or Instagram.
            </p>

            {/* Direct Clickable Contact Cards */}
            <div className="mt-10 space-y-4">
              {/* Email */}
              <div className="flex flex-col justify-between gap-4 rounded-xl border border-white/12 bg-[#0D0D0F] p-5 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <span className="block font-mono text-[11px] text-[#A1A1AA]">
                    Email Studio
                  </span>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="mt-1 block font-display text-base font-semibold text-[#F8F7F4] hover:text-[#F97316] transition-colors truncate"
                  >
                    {BRAND.email}
                  </a>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-white/15 bg-[#151518] px-3.5 py-2 text-xs font-medium text-[#E4E4E7] transition-colors hover:border-[#F97316] hover:text-[#F97316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#F97316]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#F97316] px-4 py-2 text-xs font-semibold text-[#050505] transition-colors hover:bg-[#FB923C] whitespace-nowrap"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Email Us</span>
                  </a>
                </div>
              </div>

              {/* Instagram */}
              <div className="flex flex-col justify-between gap-4 rounded-xl border border-white/12 bg-[#0D0D0F] p-5 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <span className="block font-mono text-[11px] text-[#A1A1AA]">
                    Instagram
                  </span>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block font-display text-base font-semibold text-[#F8F7F4] hover:text-[#F97316] transition-colors"
                  >
                    {BRAND.instagramHandle}
                  </a>
                </div>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-md border border-white/15 bg-[#151518] px-4 py-2 text-xs font-semibold text-[#F8F7F4] transition-colors hover:border-[#F97316] hover:text-[#F97316] whitespace-nowrap shrink-0"
                >
                  <Instagram className="h-4 w-4 text-[#F97316]" />
                  <span>Follow {BRAND.instagramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Project Brief Composer Column */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/12 bg-[#0D0D0F] p-6 md:p-8">
              <h3 className="font-display text-xl font-semibold text-[#F8F7F4]">
                Send a Project Brief
              </h3>
              <p className="mt-1.5 text-sm text-[#A1A1AA]">
                Share your concept below to launch a pre-filled email draft directly to {BRAND.founder}.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="client-name"
                    className="block text-xs font-medium text-[#D4D4D8]"
                  >
                    Your Name or Brand
                  </label>
                  <input
                    id="client-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rohan Sharma / Studio Roast"
                    className="mt-2 w-full rounded-lg border border-white/12 bg-[#070709] px-4 py-3 text-sm text-[#F8F7F4] placeholder-[#52525B] focus:border-[#F97316] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="project-service"
                    className="block text-xs font-medium text-[#D4D4D8]"
                  >
                    Service Needed
                  </label>
                  <select
                    id="project-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-white/12 bg-[#070709] px-4 py-3 text-sm text-[#F8F7F4] focus:border-[#F97316] focus:outline-none"
                  >
                    {STUDIO_SERVICES.map((item) => (
                      <option key={item.number} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="project-notes"
                    className="block text-xs font-medium text-[#D4D4D8]"
                  >
                    Project Overview &amp; Timeline
                  </label>
                  <textarea
                    id="project-notes"
                    rows={4}
                    value={projectNotes}
                    onChange={(e) => setProjectNotes(e.target.value)}
                    placeholder="Tell us about your film, deliverables (16:9 / Reels), or shoot dates..."
                    className="mt-2 w-full rounded-lg border border-white/12 bg-[#070709] px-4 py-3 text-sm text-[#F8F7F4] placeholder-[#52525B] focus:border-[#F97316] focus:outline-none resize-none"
                  />
                </div>

                <div className="pt-2">
                  <a
                    href={mailtoHref}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#F97316] px-5 py-3 text-sm font-semibold text-[#050505] transition-colors hover:bg-[#FB923C] whitespace-nowrap"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Send via Email</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
