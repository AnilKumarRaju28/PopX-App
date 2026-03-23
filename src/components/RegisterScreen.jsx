import { useState } from "react";
import "../styles/styles.css";

const fields = [
    { key: "name", label: "Full Name", placeholder: "Enter Your Name", required: true, type: "text" },
    { key: "phone", label: "Phone number", placeholder: "Enter Your Phone Number", required: true, type: "tel" },
    { key: "email", label: "Email address", placeholder: "Enter Your Email", required: true, type: "email" },
    { key: "password", label: "Password", placeholder: "Enter Your Password", required: true, type: "password" },
    { key: "company", label: "Company name", placeholder: "Enter Your Company Name", required: false, type: "text" },
];

export default function RegisterScreen({ onBack, onRegister }) {
    const [form, setForm] = useState({
        name: "",
        phone: "",
        email: "",
        password: "",
        company: "",
        agency: "yes",
    });

    const update = (key, value) =>
        setForm((prev) => ({ ...prev, [key]: value }));

    return (
        <div className="auth-screen" style={{ overflowY: "auto" }}>
            <span className="back-link" onClick={onBack}>← Back</span>

            <h1>Create your<br />PopX account</h1>

            {fields.map(({ key, label, placeholder, required, type }) => (
                <div className="field-group" key={key}>
                    <label className="field-label">
                        {label}
                        {required && <span>*</span>}
                    </label>
                    <input
                        className="field-input"
                        type={type}
                        placeholder={placeholder}
                        value={form[key]}
                        onChange={(e) => update(key, e.target.value)}
                    />
                </div>
            ))}

            <div className="field-group">
                <label className="field-label">
                    Are you an Agency?<span>*</span>
                </label>
                <div className="radio-group">
                    {["Yes", "No"].map((opt) => (
                        <label className="radio-label" key={opt}>
                            <input
                                type="radio"
                                name="agency"
                                value={opt.toLowerCase()}
                                checked={form.agency === opt.toLowerCase()}
                                onChange={() => update("agency", opt.toLowerCase())}
                            />
                            {opt}
                        </label>
                    ))}
                </div>
            </div>

            <button
                className="btn-primary"
                style={{ marginTop: 16 }}
                onClick={onRegister}
            >
                Create Account
            </button>
        </div>
    );
}