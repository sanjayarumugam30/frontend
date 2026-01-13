import React, { useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { DataContext } from '../context/DataContext';
import './RoleDetails.css';

const RoleDetails = () => {
    const { id } = useParams();
    const { roles } = useContext(DataContext);
    const role = roles.find(r => r._id === id);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!role) {
        return (
            <div className="container not-found">
                <h2>Role not found</h2>
                <Link to="/" className="btn-primary">Back to Home</Link>
            </div>
        );
    }

    return (
        <div className="role-details-page">
            <header className="role-header">
                <div className="container">
                    <Link to="/" className="back-link">&larr; Back to Roles</Link>
                    <div className="role-header-content">
                        <div className="role-icon-large">{role.icon}</div>
                        <div>
                            <h1 className="role-title-large">{role.title}</h1>
                            <p className="role-desc-large">{role.description}</p>
                            <div className="role-meta">
                                <span className="salary-badge">{role.salary}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <main className="container role-content-area">
                <div className="topics-list">
                    <h2 className="section-title">Learning Roadmap</h2>
                    {role.topics.map((topic, index) => (
                        <div key={index} className="topic-card glass-panel">
                            <h3 className="topic-title">
                                <span className="topic-number">{index + 1}</span>
                                {topic.title}
                            </h3>
                            <p className="topic-content">{topic.content}</p>

                            {topic.resources.length > 0 && (
                                <div className="topic-resources">
                                    <h4>Recommended Resources:</h4>
                                    <ul>
                                        {topic.resources.map((res, i) => (
                                            <li key={i}>
                                                <a href={res.url} target="_blank" rel="noopener noreferrer" className="resource-link">
                                                    📄 {res.title}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <aside className="role-sidebar glass-panel">
                    <h3>Quick Notes</h3>
                    <div className="note-box">
                        <p>Remember to build projects while learning. Practice is key for {role.title}.</p>
                    </div>
                    <div className="roadmap-progress">
                        <h4>Your Progress</h4>
                        <div className="progress-bar"><div className="fill" style={{ width: '0%' }}></div></div>
                        <p className="small-text">Start tracking your learning soon!</p>
                    </div>
                </aside>
            </main>
        </div>
    );
};

export default RoleDetails;
