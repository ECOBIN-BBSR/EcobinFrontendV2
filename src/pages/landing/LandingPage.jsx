
import { useNavigate } from "react-router-dom";

import HeroSection from "../../components/landing/HeroSection";
import HeroIllustration from "../../components/landing/HeroIllustration";
import FeatureStrip from "../../components/landing/FeatureStrip";

import "../../Styles/landing.css";

function Landing() {
  const navigate = useNavigate();

  const handleLoginNavigation = () => {
    navigate("/login");
  };

  const handleExploreFeatures = () => {
    document.getElementById("features")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="landing-page">
      <main className="landing-container">

        <section className="hero-section">

          <HeroSection
            onStartSelling={handleLoginNavigation}
            onExplore={handleExploreFeatures}
          />

          <HeroIllustration />

        </section>

        <FeatureStrip />

      </main>
    </div>
  );
}

export default Landing;
