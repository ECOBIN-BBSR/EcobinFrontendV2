
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import BrandPanel from "../components/auth/BrandPanel";
import LoginForm from "../components/auth/LoginForm";

import "../Styles/login.css";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
        navigate("/seller", { replace: true });
      } else if (result.accountType === "Collector") {
        navigate("/collector", { replace: true });
      }else if(result.accountType === "SuperAdmin"){
        navigate("/superadmin", {replace: true})
      }else if(result.accountType === "DeliveryBoy"){
        navigate("/delivery-boy", {replace: true})
      }else {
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
      <BrandPanel />

      <LoginForm
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        rememberMe={rememberMe}
        setRememberMe={setRememberMe}
        error={error}
        submitting={submitting}
        onSubmit={handleSubmit}
      />
    </main>
  );
}

export default Login;
