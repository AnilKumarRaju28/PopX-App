import "../styles/styles.css";

export default function AccountScreen({ onLogout }) {
    return (
        <div className="account-screen">
            <div className="account-header">
                <h2>Account Settings</h2>

                <div className="profile-row">
                    <div className="avatar-wrap">
                        <div className="avatar-img">AM</div>
                        <div className="camera-btn">
                            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 15.2A3.2 3.2 0 1 1 12 8.8a3.2 3.2 0 0 1 0 6.4zm7-11.2h-1.8l-1.4-2H8.2L6.8 4H5C3.9 4 3 4.9 3 6v12c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2z" />
                            </svg>
                        </div>
                    </div>

                    <div className="profile-info">
                        <h3>Anil</h3>
                        <p>abakr@gmail.com</p>
                    </div>
                </div>
            </div>

            <p className="account-bio">
                Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
                Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
                Erat, Sed Diam
            </p>

            <button className="logout-btn" onClick={onLogout}>
                Logout
            </button>
        </div>
    );
}