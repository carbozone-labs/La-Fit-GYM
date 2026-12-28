import { useEffect, useState } from 'react';
import AmbientBackground from './components/AmbientBackground';
import Hero from './components/Hero';
import LocationFooter from './components/LocationFooter';
import MembershipPlans from './components/MembershipPlans';
import Navbar from './components/Navbar';
import ProgramsBento from './components/ProgramsBento';
import Testimonials from './components/Testimonials';
import TrialModal from './components/TrialModal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalInterest, setModalInterest] = useState('1-Day Free Pass');

  const handleOpenTrial = (interest = '1-Day Free Pass') => {
    setModalInterest(interest);
    setModalOpen(true);
  };

  useEffect(() => {
    const sections = document.querySelectorAll('.reveal-section');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden text-white">
      <AmbientBackground />
      <Navbar onOpenTrial={handleOpenTrial} />

      <main>
        <Hero onOpenTrial={handleOpenTrial} />
        <ProgramsBento />
        <MembershipPlans onSelectPlan={handleOpenTrial} />
        <Testimonials />
      </main>

      <LocationFooter onOpenTrial={handleOpenTrial} />

      <TrialModal
        isOpen={modalOpen}
        initialInterest={modalInterest}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
