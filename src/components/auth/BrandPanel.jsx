
import ecobinLogo from "../../assets/ecobin-logo.svg";

function BrandPanel() {
  return (
    <section className="login-brand">
      {/* Logo */}
      <div className="brand-logo">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.8 3.2C12.4 3.2 5.2 6.1 3.1 12.4c-1.1 3.3.8 6.2 3.7 6.2 5.8 0 10.8-6.8 14-15.4ZM4 21c2.7-5.1 6.4-8.5 11.5-11.4" />
        </svg>
        <span>Ecobin.</span>
      </div>

      {/* Recycling illustration */}
      <div className="brand-illustration">
        <img
          src={ecobinLogo}
          alt="Ecobin recycling illustration"
          className="recycle-illustration"
        />
      </div>

      {/* Message */}
      <div className="brand-message">
        <h1>Small steps. Greener tomorrow.</h1>
        <p>
          Give discarded electronics a second life and
          <br className="desktop-break" />
          contribute to a more sustainable future.
        </p>
      </div>
    </section>
  );
}

export default BrandPanel;
