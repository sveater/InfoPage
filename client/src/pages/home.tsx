import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import StatsSection from "@/components/stats-section";
import ProfilesSection from "@/components/profiles-section";
import ContentSection from "@/components/content-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <StatsSection />
      <ProfilesSection />
      <ContentSection />
      <Footer />
    </div>
  );
}
