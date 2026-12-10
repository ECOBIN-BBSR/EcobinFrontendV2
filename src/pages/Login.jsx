
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../Styles/login.css"

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSubmitting(true);

    try {
      const result = await login({ email, password });

      if (result.accountType === "Seller") {
        navigate("/seller/dashboard", { replace: true });
      } else if (result.accountType === "Collector") {
        navigate("/collector/dashboard", { replace: true });
      } else {
        setError("Unknown account type.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid email or password."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="login-page">
      {/* Left branding panel */}
      <section className="login-brand">
        <div className="brand-logo">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20.8 3.2C12.5 2.8 6.1 5.1 4 10.2c-1.1 2.7.2 5.2 2.6 5.7 3.5.7 7.2-2.5 9.3-6.3-1.1 4.5-4.2 8.1-9.1 10.4l.9 1.8C16.9 17.7 21.2 11.5 20.8 3.2Z" />
          </svg>
          <span>ecobin.</span>
        </div>

        <div className="brand-illustration">
          <div className="illustration-circle">
            <svg
              className="recycle-illustration"
              viewBox="0 0 220 220"
              role="img"
              aria-label="Electronic devices being recycled"
            >
              {/* Phone */}
              <g transform="rotate(-12 70 57)">
                <rect x="54" y="27" width="29" height="48" rx="5" />
                <rect x="58" y="33" width="21" height="34" rx="2" />
                <circle cx="68.5" cy="71" r="1.5" />
              </g>

              {/* Laptop */}
              <rect x="88" y="47" width="45" height="31" rx="3" />
              <rect x="93" y="52" width="35" height="21" rx="1" />
              <path d="M82 82 H139 L145 87 H76 Z" />

              {/* Tablet */}
              <g transform="rotate(9 158 58)">
                <rect x="145" y="35" width="27" height="42" rx="5" />
                <rect x="149" y="40" width="19" height="29" rx="2" />
                <circle cx="158.5" cy="73" r="1.4" />
              </g>

              {/* Bin lid */}
              <path d="M55 91 Q55 85 62 85 H158 Q165 85 165 91 Q165 97 158 97 H62 Q55 97 55 91Z" />

              {/* Bin body */}
              <path d="M65 99 H155 L146 181 Q145 188 137 188 H83 Q75 188 74 181 Z" />

              {/* Recycle symbol */}
              <text
                x="110"
                y="151"
                textAnchor="middle"
                fontSize="48"
                fontWeight="400"
                fill="#173d29"
                stroke="none"
              >
                ♻
              </text>
            </svg>
          </div>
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

      {/* Right login panel */}
      <section className="login-content">
        <div className="login-form-container">
          <header className="login-header">
            <h2>Welcome back!</h2>
            <p>Log in to continue to Ecobin.</p>
          </header>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>

              <div className="password-input-wrapper">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M3 3L21 21M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                      <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5.5 0 9 7 9 7a15 15 0 0 1-3.1 3.8M6.2 6.2C3.9 7.8 3 12 3 12s3.5 7 9 7a9.8 9.8 0 0 0 4.1-.9" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div className="login-options">
              <label className="remember-option">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                className="forgot-password"
                onClick={() => setError("Password recovery is not implemented yet.")}
              >
                Forgot password?
              </button>
            </div>

            {error && <p className="login-error">{error}</p>}

            <button
              type="submit"
              className="login-button"
              disabled={submitting}
            >
              {submitting ? "Logging in..." : "Log in"}
            </button>

            <p className="signup-text">
              Don't have an account?{" "}
              <Link to="/register">Sign up</Link>
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Login;
