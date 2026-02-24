import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FiEye, FiEyeOff } from "react-icons/fi";
import ThemeToggle from "../components/ThemeToggle";

const Register = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { registerUser } = useAuth();
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (password.length < 6) {
            return setError("Password must be at least 6 characters long");
        }

        try {
            setIsSubmitting(true);
            await registerUser(email, password);
            setSuccess("Account created successfully!");
            // Briefly show success message then navigate
            setTimeout(() => {
                navigate("/");
            }, 1000);
        } catch (err) {
            console.error(err);
            setError(err.message || "Failed to create an account");
        } finally {
            setIsSubmitting(false);
        }
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div className="app-container">
            <div className="app-header-controls">
                <ThemeToggle />
            </div>

            <div className="auth-card">
                <div className="auth-header">
                    <h2 className="auth-title">Create an Account</h2>
                    <p className="auth-subtitle">Join us today to get started</p>
                </div>

                {error && <div className="error-message">{error}</div>}
                {success && <div className="success-message">{success}</div>}

                <form onSubmit={handleRegister}>
                    <div className="form-group">
                        <label className="form-label">Name (Optional)</label>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="John Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Email Address *</label>
                        <input
                            type="email"
                            className="form-input"
                            required
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password *</label>
                        <div className="input-container">
                            <input
                                type={showPassword ? "text" : "password"}
                                className="form-input"
                                required
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <span
                                className="password-toggle-icon"
                                onClick={togglePasswordVisibility}
                                role="button"
                                tabIndex="0"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                onKeyDown={(e) => e.key === 'Enter' && togglePasswordVisibility()}
                            >
                                {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                            </span>
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                        {isSubmitting ? "Creating Account..." : "Register"}
                    </button>
                </form>

                <div className="auth-footer">
                    Already have an account? <Link to="/login" className="auth-link">Log in</Link>
                </div>
            </div>
        </div>
    );
};

export default Register;
