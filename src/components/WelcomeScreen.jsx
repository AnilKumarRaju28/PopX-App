import "../styles/styles.css";

export default function WelcomeScreen({ onCreateAccount, onLogin }) {
    return (
        <div className="welcome-screen">
            <h1>Welcome to PopX</h1>
            <p>
                Lorem ipsum dolor sit amet,<br />
                consectetur adipiscing elit.
            </p>
            <button className="btn-primary" onClick={onCreateAccount}>
                Create Account
            </button>
            <button className="btn-secondary" onClick={onLogin}>
                Already Registered? Login
            </button>
        </div>
    );
}