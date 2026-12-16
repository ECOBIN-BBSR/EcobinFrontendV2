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
        <div className="illustration-circle">
          <svg
            className="recycle-illustration"
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Phone */}
            <g transform="rotate(-12 53 43)">
              <rect x="35" y="15" width="28" height="58" rx="5" />
              <rect x="40" y="21" width="18" height="43" rx="2" />
            </g>

            {/* Monitor */}
            <rect x="75" y="31" width="48" height="35" rx="5" />
            <rect x="81" y="37" width="36" height="23" rx="2" />
            <path d="M99 66V77M86 78H112" />

            {/* Small device */}
            <g transform="rotate(12 146 45)">
              <rect x="133" y="18" width="25" height="48" rx="5" />
              <rect x="138" y="25" width="15" height="32" rx="2" />
            </g>

            {/* Bin */}
            <path d="M37 84H163L151 174C150 181 145 185 138 185H62C55 185 50 181 49 174L37 84Z" />
            <path d="M29 77H171C175 77 178 80 178 84C178 88 175 91 171 91H29C25 91 22 88 22 84C22 80 25 77 29 77Z" />

            {/* Recycling symbol */}
            <path d="M90 116L98 104L106 116" />
            <path d="M98 104L103 111" />
            <path d="M111 120L126 123L120 136" />
            <path d="M126 123L119 121" />
            <path d="M113 144L104 157L96 145" />
            <path d="M104 157L103 149" />
            <path d="M88 143L74 138L82 126" />
            <path d="M74 138L82 138" />
          </svg>
        </div>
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
