
import { Link } from "react-router-dom";

import FormInput from "./FormInput";
import PasswordInput from "./PasswordInput";
import RememberMe from "./RememberMe";

function LoginForm({
  email,
  setEmail,
  password,
  setPassword,
  rememberMe,
  setRememberMe,
  error,
  submitting,
  onSubmit,
}) {
  return (
    <section className="login-content">
      <div className="login-form-container">

        <div className="login-header">
          <h2>Welcome Back</h2>
          <p>Login to your Ecobin account</p>
        </div>

        <form className="login-form" onSubmit={onSubmit}>

          <FormInput
            label="Email Address"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={setEmail}
            required
            autoComplete="email"
          />

          <PasswordInput
            value={password}
            onChange={setPassword}
          />

          <RememberMe
            checked={rememberMe}
            onChange={setRememberMe}
          />

          {error && (
            <p className="login-error">{error}</p>
          )}

          <button
            type="submit"
            className="login-button"
            disabled={submitting}
          >
            {submitting ? "Logging in..." : "Login"}
          </button>

        </form>

        {/* Signup Link */}
        <div className="auth-switch">
          <p>
            Don't have an account?{" "}
            <Link to="/register">
              Sign Up
            </Link>
          </p>
        </div>

      </div>
    </section>
  );
}

export default LoginForm;
