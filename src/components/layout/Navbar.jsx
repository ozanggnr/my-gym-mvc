import { NavLink } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-container">
                <h2 className="navbar-brand">MyProGym 💪</h2>
                <div className="navbar-links">
                    <NavLink
                        to="/"
                        className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                    >
                        Home
                    </NavLink>
                    <NavLink
                        to="/program-builder"
                        className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                    >
                        Programs
                    </NavLink>
                    <NavLink
                        to="/schedule"
                        className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                    >
                        Schedule
                    </NavLink>
                    <NavLink
                        to="/exercises"
                        className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                    >
                        Exercises
                    </NavLink>
                </div>
            </div>
        </nav>
    );
}
