import React, { useContext } from 'react';
import Hero from '../components/Hero';
import RoleCard from '../components/RoleCard';
import { DataContext } from '../context/DataContext';
import './Home.css';

const Home = () => {
    const { roles } = useContext(DataContext);
    return (
        <div className="home-page">
            <Hero />
            <section id="roles" className="roles-section container">
                <div className="section-header">
                    <h2 className="section-title">Explore <span className="text-gradient">Career Paths</span></h2>
                    <p className="section-subtitle">Select a role to view comprehensive learning roadmaps and resources.</p>
                </div>
                <div className="roles-grid">
                    {roles.map(role => (
                        <RoleCard key={role.id} role={role} />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
