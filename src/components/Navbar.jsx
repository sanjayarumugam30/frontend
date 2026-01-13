import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar glass-panel">
            <div className="container nav-content">
                <Link to="/" className="logo">
                    IT<span className="text-gradient">Careers</span>
                </Link>
                <ul className="nav-links">
                    <li><Link to="/">Home</Link></li>
                    <li><a href="#roles">Roles</a></li>
                    <li><Link to="/resources">Resources</Link></li>
                </ul>
                <button className="btn-primary">Get Started</button>
            </div>
        </nav>
    );
};

export default Navbar;
