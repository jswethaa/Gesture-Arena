import HeroSection from './HeroSection';
import Marquee from './Marquee';
import StandingCard from './StandingCard';
import LeaderboardCard from './LeaderboardCard';
import EquipmentCard from './EquipmentCard';

function DashboardSection() {
  return (
    <section
      className="relative w-full py-8 px-4 md:px-8 flex-1"
      style={{
        background: 'linear-gradient(180deg, #0a0b1a 0%, #0d0f24 100%)',
      }}
    >
      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 224, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 224, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
        <StandingCard />
        <LeaderboardCard />
        <EquipmentCard />
      </div>
    </section>
  );
}

export default function ArenaHome({ onPlayNow }) {
  return (
    <div className="flex-1 flex flex-col">
      <HeroSection onPlayNow={onPlayNow} />
      <Marquee />
      <DashboardSection />
    </div>
  );
}
