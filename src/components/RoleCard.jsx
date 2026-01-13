import React from 'react';
import { Link } from 'react-router-dom';
import './RoleCard.css';

const RoleCard = ({ role }) => {
    return (
        <div className="role-card glass-panel">
            <div className="role-icon">{role.icon}</div>
            <div className="role-content">
                <h3 className="role-title">{role.title}</h3>
                <p className="role-desc">{role.description}</p>
                <span className="role-salary">{role.salary}</span>
                <Link to={`/role/${role._id}`} className="role-link">
                    Learn More &rarr;
                </Link>
            </div>
        </div>
    );
};

export default RoleCard;
