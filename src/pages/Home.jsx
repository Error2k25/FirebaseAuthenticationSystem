import { useAuth } from "../context/AuthContext";
import ThemeToggle from "../components/ThemeToggle";

const Home = () => {
    const { user, logout } = useAuth();

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    return (
        <div className="home-container">
            <div className="app-header-controls">
                <ThemeToggle />
            </div>

            <div className="welcome-card">
                <div className="profile-avatar">
                    {user?.photoURL ? (
                        <img src={user.photoURL} alt="Profile" />
                    ) : (
                        user?.displayName?.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase() || "U"
                    )}
                </div>

                <h1 className="welcome-title">
                    Welcome, {user?.displayName || "User"}!
                </h1>

                <p className="welcome-email">
                    {user?.email}
                </p>

                <div className="home-actions">
                    <button onClick={handleLogout} className="btn btn-outline" style={{ borderColor: 'var(--error)', color: 'var(--error)' }}>
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Home;
