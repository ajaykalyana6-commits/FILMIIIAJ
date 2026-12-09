import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ShowreelSection } from './components/ShowreelSection';
import { PortfolioSection } from './components/PortfolioSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { VideoModal, type VideoModalData } from './components/VideoModal';
import { SHOWREEL_CONFIG } from './data/studioData';

export default function App() {
  const [activeVideo, setActiveVideo] = useState<VideoModalData | null>(null);
  const [selectedService, setSelectedService] = useState<string>('');

  const handlePlayShowreel = () => {
    setActiveVideo({
      title: SHOWREEL_CONFIG.title,
      category: 'Studio Showreel',
      duration: SHOWREEL_CONFIG.duration,
      aspectLabel: SHOWREEL_CONFIG.chapters[0].aspectLabel,
      role: 'Direction · Editing · Color Grading',
      summary: SHOWREEL_CONFIG.subtitle,
      videoUrl: SHOWREEL_CONFIG.videoUrl,
      posterUrl: SHOWREEL_CONFIG.posterUrl,
    });
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#F8F7F4]">
      <Navbar />

      <main>
        <Hero onPlayShowreel={handlePlayShowreel} />
        <ShowreelSection onOpenModal={setActiveVideo} />
        <PortfolioSection onSelectProject={setActiveVideo} />
        <AboutSection />
        <ServicesSection onSelectService={setSelectedService} />
        <ContactSection preselectedService={selectedService} />
      </main>

      <Footer />

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
}
