
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../../services/authService";

function RegisterForm() {
    const navigate = useNavigate();

    const [accountType, setAccountType] = useState("Seller");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        address: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (loading) return;

        setError("");

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        const { confirmPassword, ...registrationData } = formData;

        try {
            setLoading(true);

            await registerUser(accountType, registrationData);

            navigate("/login", {
                replace: true,
                state: {
                    message: "Registration successful! Please log in."
                }
            });

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="login-content">
            <div className="login-form-container">

                {/* Header */}
                <div className="login-header">
                    <h2>Create Account</h2>
                    <p>Join Ecobin and build a greener tomorrow.</p>
                </div>

                <form
                    className="auth-form"
                    onSubmit={handleSubmit}
                >

                    {/* Account Type */}
                    <div className="account-type-selector">

                        <label>Register as</label>

                        <div className="account-type-options">

                            <button
                                type="button"
                                className={
                                    accountType === "Seller" ? "active" : ""
                                }
                                onClick={() => setAccountType("Seller")}
                                disabled={loading}
                            >
                                Seller
                            </button>

                            <button
                                type="button"
                                className={
                                    accountType === "Collector" ? "active" : ""
                                }
                                onClick={() => setAccountType("Collector")}
                                disabled={loading}
                            >
                                Collector
                            </button>

                        </div>
                    </div>

                    {/* Full Name */}
                    <div className="form-group">
                        <label htmlFor="name">Full Name</label>

                        <input
                            id="name"
                            type="text"
                            name="name"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={handleChange}
                            maxLength={150}
                            autoComplete="name"
                            required
                        />
                    </div>

                    {/* Address */}
                    <div className="form-group">
                        <label htmlFor="address">Address</label>

                        <textarea
                            id="address"
                            name="address"
                            placeholder="Enter your address"
                            value={formData.address}
                            onChange={handleChange}
                            maxLength={500}
                            autoComplete="street-address"
                            required
                        />
                    </div>

                    {/* Email */}
                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>

                        <input
                            id="email"
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            maxLength={255}
                            autoComplete="email"
                            required
                        />
                    </div>

                    {/* Phone */}
                    <div className="form-group">
                        <label htmlFor="phone">Phone Number</label>

                        <input
                            id="phone"
                            type="tel"
                            name="phone"
                            placeholder="Enter your phone number"
                            value={formData.phone}
                            onChange={handleChange}
                            maxLength={20}
                            autoComplete="tel"
                            required
                        />
                    </div>

                    {/* Password */}
                    <div className="form-group">
                        <label htmlFor="password">Password</label>

                        <input
                            id="password"
                            type="password"
                            name="password"
                            placeholder="Create a password"
                            value={formData.password}
                            onChange={handleChange}
                            minLength={8}
                            maxLength={128}
                            autoComplete="new-password"
                            required
                        />
                    </div>

                    {/* Confirm Password */}
                    <div className="form-group">
                        <label htmlFor="confirmPassword">
                            Confirm Password
                        </label>

                        <input
                            id="confirmPassword"
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm your password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            autoComplete="new-password"
                            required
                        />
                    </div>

                    {/* Error */}
                    {error && (
                        <p className="login-error" role="alert">
                            {error}
                        </p>
                    )}

                    {/* Submit */}
                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>

                </form>

                {/* Login Link */}
                <div className="auth-switch">
                    <p>
                        Already have an account?{" "}
                        <Link to="/login">
                            Login
                        </Link>
                    </p>
                </div>

            </div>
        </section>
    );
}

export default RegisterForm;
