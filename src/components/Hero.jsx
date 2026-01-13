import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="container hero-content">
                <h1 className="hero-title">
                    Find Your Path in the <br />
                    <span className="text-gradient">IT Industry</span>
                </h1>
                <p className="hero-subtitle">
                    Discover roles, master skills, and launch your career with our comprehensive learning roadmaps and resources.
                </p>
                <div className="hero-actions">
                    <a href="#roles" className="btn-primary">Explore Roles</a>
                    <button className="btn-secondary-outline">View Resources</button>
                </div>
            </div>
            <div className="hero-glow"></div>
        </section>
    );
};

export default Hero;
