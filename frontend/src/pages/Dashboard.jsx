import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
    const { user, logout } = useContext(AuthContext);

    return (
        <div className="dashboard-page">
            <nav className="navbar">
                <h1>TaskSphere</h1>
                <button onClick={logout}>Logout</button>
            </nav>
            <main>
                <h2>Welcome, {user?.name || 'User'}! 👋</h2>
                <p>Ye aapka personal dashboard hai jahan hum tasks manage karenge.</p>
                {/* Yahan hum Task CRUD functionality baad mein add karenge */}
            </main>
        </div>
    );
};

export default Dashboard;