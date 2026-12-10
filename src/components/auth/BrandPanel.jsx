
function BrandPanel() {
  return (
    <section className="login-brand">
      <div className="brand-logo">
        {/* Move your existing logo SVG here */}
        <span>ecobin.</span>
      </div>

      <div className="brand-illustration">
        {/* Move your existing recycling illustration SVG here */}
      </div>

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
