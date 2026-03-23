import { useState } from "react";
import "../styles/styles.css";

export default function LoginScreen({ onBack, onLogin }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const isActive = email.trim() !== "" && password.trim() !== "";

    return (
        <div className="auth-screen">
            <span className="back-link" onClick={onBack}>← Back</span>

            <h1>Signin to your<br />PopX account</h1>
            <p className="subtitle">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            </p>

            <div className="field-group">
                <label className="field-label">Email Address</label>
                <input
                    className="field-input"
                    type="email"
                    placeholder="Enter email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>

            <div className="field-group">
                <label className="field-label">Password</label>
                <input
                    className="field-input"
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>

            <button
                className={`btn-login ${isActive ? "active" : ""}`}
                onClick={isActive ? onLogin : undefined}
            >
                Login
            </button>
        </div>
    );
}