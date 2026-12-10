
function HeroSection({ onStartSelling, onExplore }) {
  return (
    <div className="hero-content">

      <span className="hero-tag">
        RETHINK. REUSE. RECYCLE.
      </span>

      <h1>
        Old electronics.
        <br />
        <span>New possibilities.</span>
      </h1>

      <p className="hero-description">
        Give your discarded electronics a second life.
        Connect with recyclers and refurbishers, unlock
        their value and contribute to a sustainable future.
      </p>

      <div className="hero-buttons">

        <button
          className="primary-button"
          onClick={onStartSelling}
        >
          Start Selling <span>→</span>
        </button>

        <button
          className="secondary-button"
          onClick={onExplore}
        >
          Explore as a Buyer
        </button>

      </div>

    </div>
  );
}

export default HeroSection;
