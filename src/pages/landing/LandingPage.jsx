
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import HeroSection from "../../components/landing/HeroSection";
import HeroIllustration from "../../components/landing/HeroIllustration";
import FeatureStrip from "../../components/landing/FeatureStrip";
import "../../Styles/landing.css";

import LandingNavbar from "../../components/landing/LandingNavbar";

import {
  Smartphone,
  Laptop,
  Monitor,
  Printer,
  Cpu,
  Headphones
} from "lucide-react";
import { Leaf } from "lucide-react";
function Landing() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("seller");
  const handleLoginNavigation = () => {
    navigate("/login");
  };
  const [openFaq, setOpenFaq] = useState(null);
  const handleExploreFeatures = () => {
    document.getElementById("features")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="landing-page">
      <main className="landing-container">

        {/* SECTION 1: Hero */}
        <section className="hero-section" id="home">

          <HeroSection
            onStartSelling={handleLoginNavigation}
            onExplore={handleExploreFeatures}
          />

          <img
            src="public/Eco-Tech Recycling Devices.png"
            alt="Ecobin electronic recycling illustration"
            className="hero-image"
          />

        </section>
        {/* Navigation Bar */}
        <LandingNavbar />
        {/* Feature Strip */}
        <FeatureStrip />

        {/* SECTION 2: Seller and Buyer */}
        <section className="audience-section" id="about-us">

          <div className="audience-heading">
            <h2>One platform. Two possibilities.</h2>
            <p>Choose how you want to make a difference.</p>
          </div>

          <div className="audience-cards">

            {/* Seller Card */}
            <div className="audience-card">

              <div className="audience-icon">
                <svg
                  viewBox="0 0 24 24"
                  width="32"
                  height="32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.73Z" />
                  <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
                  <path d="m7.5 4.3 9 5.2" />
                </svg>
              </div>

              <h3>For Sellers</h3>

              <h4>Turn your unused electronics into value.</h4>

              <p className="audience-description">
                List functional, damaged or outdated electronics and
                receive bids from interested buyers.
              </p>

              <ul className="audience-benefits">
                <li><span className="check-icon">✓</span> List discarded electronics.</li>
                <li><span className="check-icon">✓</span> Receive bids.</li>
                <li><span className="check-icon">✓</span> Recover economic value.</li>
                <li><span className="check-icon">✓</span> Dispose of electronics responsibly.</li>
              </ul>

              <button
                className="audience-link"
                onClick={handleLoginNavigation}
              >
                Become a Seller <span>→</span>
              </button>

            </div>

            {/* Buyer Card */}
            <div className="audience-card">

              <div className="audience-icon">
                <svg
                  viewBox="0 0 24 24"
                  width="32"
                  height="32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m14.5 6.5 3 3" />
                  <path d="m3 21 6-6" />
                  <path d="m14 4 6 6" />
                  <path d="m13 5 6 6" />
                  <path d="m8 14 6-6 4 4-6 6a2.83 2.83 0 0 1-4-4Z" />
                  <path d="m5 17 2 2" />
                  <path d="m3 21 2-2" />
                </svg>
              </div>

              <h3>For Buyers</h3>

              <h4>Discover value in discarded electronics.</h4>

              <p className="audience-description">
                Explore listings, bid on electronic items and acquire
                materials for refurbishment or recycling.
              </p>

              <ul className="audience-benefits">
                <li><span className="check-icon">✓</span> Discover electronic items.</li>
                <li><span className="check-icon">✓</span> Place bids.</li>
                <li><span className="check-icon">✓</span> Acquire useful components.</li>
                <li><span className="check-icon">✓</span> Support refurbishment and recycling.</li>
              </ul>

              <button
                className="audience-link"
                onClick={handleLoginNavigation}
              >
                Become a Buyer <span>→</span>
              </button>

            </div>

          </div>

        </section>
        
{/* SECTION 3: HOW ECOBIN WORKS */}
<section className="how-it-works" id="how-it-works">

  <div className="how-header">
    <span className="how-eyebrow">
      SIMPLE. SMART. SUSTAINABLE.
    </span>

    <h2>How Ecobin Works</h2>

    <p>
      A simple way to give electronics a new purpose.
    </p>
  </div>

  {/* Three-step process */}
  <div className="process-flow">

    <div className="process-item">
      <div className="process-icon">
        <span>01</span>
      </div>
      <h3>List</h3>
      <p>Sellers upload their discarded electronics.</p>
      <span className="process-arrow">→</span>
    </div>

    <div className="process-item">
      <div className="process-icon">
        <span>02</span>
      </div>
      <h3>Bid</h3>
      <p>Buyers discover items and place bids.</p>
      <span className="process-arrow">→</span>
    </div>

    <div className="process-item">
      <div className="process-icon">
        <span>03</span>
      </div>
      <h3>Give a second life</h3>
      <p>Electronics are reused, refurbished or recycled.</p>
    </div>

  </div>

  {/* Seller / Buyer Tabs */}
  
{/* Seller / Buyer Tabs */}
<div className="how-tabs-wrapper">
  <div className="how-tabs">
    <button
      type="button"
      className={activeTab === "seller" ? "active" : ""}
      onClick={() => setActiveTab("seller")}
    >
      For Sellers
    </button>

    <button
      type="button"
      className={activeTab === "buyer" ? "active" : ""}
      onClick={() => setActiveTab("buyer")}
    >
      For Buyers
    </button>
  </div>
</div>

{/* Instruction Cards */}
<div className="how-cards">

  {activeTab === "seller" ? (
    <>
      <div className="how-card">
        <span className="how-step-number">STEP 01</span>
        <h3>List your electronics</h3>
        <p>
          Upload images and describe the condition
          of your unused electronics.
        </p>
      </div>

      <div className="how-card">
        <span className="how-step-number">STEP 02</span>
        <h3>Receive bids</h3>
        <p>
          Interested buyers place competitive bids
          on your listed electronics.
        </p>
      </div>

      <div className="how-card">
        <span className="how-step-number">STEP 03</span>
        <h3>Complete the sale</h3>
        <p>
          Accept a suitable bid and arrange the
          exchange with the buyer.
        </p>
      </div>
    </>
  ) : (
    <>
          <div className="how-card">
      <span className="how-step-number">STEP 01</span>
      <h3>Explore listings</h3>
      <p>
        Browse electronics and find items that
        match your needs.
      </p>
    </div>

    <div className="how-card">
      <span className="how-step-number">STEP 02</span>
      <h3>Place your bid</h3>
      <p>
        Review existing bids and make a
        competitive offer.
      </p>
    </div>

    <div className="how-card">
      <span className="how-step-number">STEP 03</span>
      <h3>Get your item</h3>
      <p>
        Complete the purchase once your
        bid is accepted.
      </p>
    </div>
    </>
  )}

</div>


</section>
{/* SECTION 4: WASTE IS NOT THE END OF THE STORY */}
<section className="impact-section" id="our-impact">

  {/* Top content */}
  <div className="impact-top">

    <div className="impact-content">
      <h2>Waste is not the end of the story.</h2>

      <p className="impact-intro">
        Ecobin bridges the gap between individuals and institutions
        discarding electronics and recyclers and refurbishers who can
        recover their value.
      </p>

      <p className="impact-mission">
        Our mission is to encourage responsible electronic waste
        management and create opportunities for electronics to be
        reused, repaired or recycled.
      </p>
    </div>

    {/* Circular illustration */}
    <div className="impact-illustration">
      <svg viewBox="0 0 300 220" className="impact-svg">

        {/* Outer dotted circle */}
        <circle
          className="rotating-ring"
          cx="150"
          cy="110"
          r="78"
          fill="none"
          stroke="#20c957"
          strokeWidth="3"
          strokeDasharray="9 7"
        />
        <path
          className="top-recycle-arrow"
          d="M135 96 C144 87 159 87 167 96"
          fill="none"
          stroke="#20c957"
          strokeWidth="3"
          strokeLinecap="round"
        />

        <path
          d="M161 88 L167 96 L156 98"
          fill="none"
          stroke="#20c957"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <path
          className="bottom-recycle-arrow"
          d="M165 124 C156 133 141 133 133 124"
          fill="none"
          stroke="#153f29"
          strokeWidth="3"
          strokeLinecap="round"
        />

        <path
          d="M139 132 L133 124 L144 122"
          fill="none"
          stroke="#153f29"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Top icon */}
        <circle cx="150" cy="32" r="18" fill="#ffffff" stroke="#153f29" strokeWidth="2.5" />
        <rect x="142" y="24" width="16" height="16" rx="3" fill="#20c957" />

        {/* Left device */}
        <rect x="45" y="88" width="34" height="48" rx="7" fill="#ffffff" stroke="#153f29" strokeWidth="2.5" />
        <rect x="53" y="96" width="18" height="26" rx="2" fill="#e8faee" stroke="#153f29" strokeWidth="1.5" />
        <circle cx="62" cy="128" r="2" fill="#20c957" />

        {/* Right leaf */}
        <rect x="221" y="88" width="34" height="48" rx="7" fill="#ffffff" stroke="#153f29" strokeWidth="2.5" />
        <path d="M232 119 C232 104 245 98 251 101 C251 115 243 123 232 119Z" fill="#20c957" stroke="#153f29" strokeWidth="1.5" />

        {/* Center circle */}
        <circle cx="150" cy="110" r="55" fill="#ffffff" stroke="#153f29" strokeWidth="2" />

        {/* Circular arrows */}
        <path d="M135 96 C144 87 159 87 167 96" fill="none" stroke="#20c957" strokeWidth="3" strokeLinecap="round" />
        <path d="M161 88 L167 96 L156 98" fill="none" stroke="#20c957" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

        <path d="M165 124 C156 133 141 133 133 124" fill="none" stroke="#153f29" strokeWidth="3" strokeLinecap="round" />
        <path d="M139 132 L133 124 L144 122" fill="none" stroke="#153f29" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      </svg>
    </div>

  </div>

  {/* Impact benefit cards */}
  <div className="impact-grid">

    {/* Card 1 */}
    <div className="impact-card">
      <div className="impact-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 19H4l2-3" />
          <path d="M5 16a7 7 0 0 0 12 2" />
          <path d="M17 5h3l-2 3" />
          <path d="M19 8A7 7 0 0 0 7 6" />
          <path d="m10 3 2 3-3 1" />
          <path d="m14 21-2-3 3-1" />
        </svg>
      </div>
      <h3>Reduce electronic waste.</h3>
      <p>Encourage responsible disposal of discarded electronics.</p>
    </div>

    {/* Card 2 */}
    <div className="impact-card">
      <div className="impact-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M15 8H10.5a2 2 0 0 0 0 4h3a2 2 0 0 1 0 4H9" />
          <path d="M12 6v12" />
        </svg>
      </div>
      <h3>Unlock hidden value.</h3>
      <p>Turn unused electronic items into economic opportunities.</p>
    </div>

    {/* Card 3 */}
    <div className="impact-card">
      <div className="impact-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="10" cy="7" r="4" />
          <path d="M20 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      </div>
      <h3>Bridge the gap.</h3>
      <p>Connect individuals and institutions with recyclers and refurbishers.</p>
    </div>

    {/* Card 4 */}
    <div className="impact-card">
      <div className="impact-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 7v5h-5" />
          <path d="M20 12a8 8 0 1 1-2.34-5.66L20 8" />
        </svg>
      </div>
      <h3>Support a circular economy.</h3>
      <p>Keep useful materials and electronics in circulation for longer.</p>
    </div>

  </div>

</section>
{/* SECTION 5: WHAT CAN YOU SELL */}
<section className="sell-categories-section" id="categories">

  <div className="categories-header">
    <h2>What can you sell on Ecobin?</h2>
    <p>Give your unused electronics a second life.</p>
  </div>

  <div className="categories-grid">

    {/* Mobile Phones */}
    <div className="category-card">
      <div className="category-icon">
        <Smartphone />
      </div>
      <h3>Mobile Phones</h3>
    </div>

    {/* Laptops */}
    <div className="category-card">
      <div className="category-icon">
        <Laptop />
      </div>
      <h3>Laptops</h3>
    </div>

    {/* Monitors */}
    <div className="category-card">
      <div className="category-icon">
        <Monitor />
      </div>
      <h3>Monitors</h3>
    </div>

    {/* Printers */}
    <div className="category-card">
      <div className="category-icon">
        <Printer />
      </div>
      <h3>Printers</h3>
    </div>

    {/* Electronic Components */}
    <div className="category-card">
      <div className="category-icon">
        <Cpu />
      </div>
      <h3>Electronic Components</h3>
    </div>

    {/* Accessories */}
    <div className="category-card">
      <div className="category-icon">
        <Headphones />
      </div>
      <h3>Accessories</h3>
    </div>

  </div>

</section>
{/* SECTION 6: FREQUENTLY ASKED QUESTIONS */}
<section className="faq-section" id="faqs">

  <div className="faq-header">
    <h2>Frequently asked questions</h2>
  </div>

  <div className="faq-list">

    {[
      {
        question: "Can I sell non-functional electronics?",
        answer:
          "Yes. Ecobin is intended for discarded electronics, including items that are damaged or no longer fully functional."
      },
      {
        question: "Who can sell on Ecobin?",
        answer:
          "Individuals, businesses and institutions can list their unused, outdated or discarded electronic items."
      },
      {
        question: "Who can buy electronic items?",
        answer:
          "Buyers, refurbishers and recyclers can explore listings and place bids on available electronics."
      },
      {
        question: "Does Ecobin recycle the electronics itself?",
        answer:
          "No. Ecobin connects sellers with interested buyers, recyclers and refurbishers who can give electronics a second life."
      },
      {
        question: "Can institutions list their outdated electronics?",
        answer:
          "Yes. Institutions can list their outdated or unused electronic equipment and connect with potential buyers."
      }
    ].map((faq, index) => (
      <div className="faq-item" key={index}>

        <button
          type="button"
          className="faq-question"
          onClick={() =>
            setOpenFaq(openFaq === index ? null : index)
          }
          aria-expanded={openFaq === index}
        >
          <span>{faq.question}</span>

          <span className="faq-toggle">
            {openFaq === index ? "−" : "+"}
          </span>
        </button>

        {openFaq === index && (
          <div className="faq-answer">
            <p>{faq.answer}</p>
          </div>
        )}

      </div>
    ))}

  </div>

</section>


{/* SECTION 7: FINAL CALL TO ACTION */}
<section className="final-cta-section">

  <div className="cta-decoration cta-decoration-top"></div>
  <div className="cta-decoration cta-decoration-bottom"></div>

  <div className="cta-content">

    <h2>Be part of a greener tomorrow.</h2>

    <p>
      Give your old electronics a new purpose and help build a more
      sustainable future.
    </p>

    <div className="cta-buttons">

      <button
        className="cta-primary"
        onClick={handleLoginNavigation}
      >
        Get Started
      </button>

      <button
        className="cta-secondary"
        onClick={handleLoginNavigation}
      >
        Log in
      </button>

    </div>

  </div>

</section>

      </main>
      {/* SECTION 8: FOOTER */}
<footer className="landing-footer">

  <div className="footer-content">

    {/* Brand */}
    <div className="footer-brand">
      <div className="footer-logo">
        <Leaf size={25} fill="currentColor" />
        <span>ecobin.</span>
      </div>

      <h3>Small steps. Greener tomorrow.</h3>

      <p>
        An electronic waste marketplace connecting individuals and
        institutions discarding electronics with recyclers and refurbishers.
      </p>
    </div>

    {/* Explore Links */}
    <div className="footer-column">
      <h3>Explore</h3>

      <a href="#home">Home</a>
      <a href="#about-us">About Us</a>
      <a href="#how-it-works">How It Works</a>
      <a href="#faqs">FAQs</a>
    </div>

    {/* Account Links */}
    <div className="footer-column footer-account">
      <h3>Account</h3>

      <a href="/login">Log in</a>
      <a href="/signup">Sign up</a>
    </div>

  </div>

  {/* Copyright */}
  <div className="footer-bottom">
    <p>© 2026 Ecobin.</p>
  </div>

</footer>
    </div>
  );
}

export default Landing;
