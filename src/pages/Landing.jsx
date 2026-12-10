
import { useNavigate } from "react-router-dom";
import "../Styles/landing.css";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <main className="landing-container">

        {/* Hero Section */}
        <section className="hero-section">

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
                onClick={() => navigate("/login")}
              >
                Start Selling <span>→</span>
              </button>

              <button
                className="secondary-button"
                onClick={() =>
                  document.getElementById("features").scrollIntoView({
                    behavior: "smooth",
                  })
                }
              >
                Explore as a Buyer
              </button>
            </div>
          </div>

          {/* Illustration */}
          <div className="hero-illustration">
            <svg
              viewBox="0 0 400 350"
              className="electronics-svg"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="65" cy="70" r="24" fill="#a8efbd" opacity=".5" />
              <circle cx="340" cy="275" r="27" fill="#a8efbd" opacity=".5" />

              <path
                d="M105 110 C130 40 245 25 295 95"
                stroke="#21c653"
                strokeWidth="4"
                fill="none"
              />
              <path
                d="M287 80 L297 96 L277 94"
                stroke="#21c653"
                strokeWidth="4"
                fill="none"
              />

              <path
                d="M295 245 C250 320 130 310 95 245"
                stroke="#21c653"
                strokeWidth="4"
                fill="none"
              />
              <path
                d="M111 258 L94 244 L116 239"
                stroke="#21c653"
                strokeWidth="4"
                fill="none"
              />

              {/* Laptop */}
              <rect
                x="100"
                y="120"
                width="150"
                height="105"
                rx="10"
                fill="#ffffff"
                stroke="#174c2d"
                strokeWidth="5"
              />
              <rect
                x="113"
                y="133"
                width="124"
                height="78"
                rx="4"
                fill="#e5f9e9"
                stroke="#174c2d"
                strokeWidth="2"
              />
              <path
                d="M80 229 H270 L250 243 H100 Z"
                fill="#ffffff"
                stroke="#174c2d"
                strokeWidth="4"
              />

              {/* Laptop leaf */}
              <path
                d="M165 175 C168 145 200 145 202 145 C200 175 180 185 165 175Z"
                fill="#26ca57"
                stroke="#174c2d"
                strokeWidth="2"
              />
              <path
                d="M170 173 L195 151"
                stroke="#174c2d"
                strokeWidth="2"
              />

              {/* Phone */}
              <rect
                x="252"
                y="165"
                width="55"
                height="112"
                rx="12"
                fill="#ffffff"
                stroke="#174c2d"
                strokeWidth="4"
              />
              <rect
                x="259"
                y="181"
                width="41"
                height="75"
                rx="4"
                fill="#e5f9e9"
              />
              <circle cx="280" cy="266" r="4" fill="#174c2d" />

              <path
                d="M269 217 C269 205 288 201 291 214"
                stroke="#20bf50"
                strokeWidth="3"
                fill="none"
              />
              <path
                d="M291 214 L291 204 M291 214 L281 214"
                stroke="#20bf50"
                strokeWidth="3"
                fill="none"
              />

              {/* Microchip */}
              <rect
                x="286"
                y="95"
                width="48"
                height="48"
                rx="7"
                fill="#ffffff"
                stroke="#174c2d"
                strokeWidth="4"
              />
              <rect
                x="298"
                y="107"
                width="24"
                height="24"
                rx="4"
                fill="#b5f3c5"
                stroke="#174c2d"
                strokeWidth="2"
              />

              {/* Leaves */}
              <path
                d="M65 235 C30 215 45 185 75 180 C80 205 75 220 65 235Z"
                fill="#24ce57"
                stroke="#174c2d"
                strokeWidth="2"
              />
              <path
                d="M65 235 L73 194"
                stroke="#174c2d"
                strokeWidth="2"
              />

              <path
                d="M185 65 C180 35 215 35 220 35 C215 57 200 67 185 65Z"
                fill="#24ce57"
                stroke="#174c2d"
                strokeWidth="2"
              />
            </svg>
          </div>

        </section>

        {/* Feature Strip */}
        <section className="feature-strip" id="features">
          <div className="feature-item">
            <span className="feature-icon">♻</span>
            <span>Reduce e-waste</span>
          </div>

          <div className="feature-item">
            <span className="feature-icon">♡</span>
            <span>Connect & trade</span>
          </div>

          <div className="feature-item">
            <span className="feature-icon">✦</span>
            <span>Enable reuse</span>
          </div>
        </section>

      </main>
    </div>
  );
}

export default Landing;
