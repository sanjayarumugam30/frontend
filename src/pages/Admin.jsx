import React, { useState, useContext } from 'react';
import { DataContext } from '../context/DataContext';
import './Admin.css';

const Admin = () => {
    const { roles, addRole, addTopicToRole, addResourceToTopic, deleteRole, resetData } = useContext(DataContext);

    // UI State
    const [activeTab, setActiveTab] = useState('roles'); // roles, topics
    const [selectedRole, setSelectedRole] = useState('');

    // Forms State
    const [newRole, setNewRole] = useState({ title: '', description: '', icon: '💻', salary: '' });
    const [newTopic, setNewTopic] = useState({ roleId: '', title: '', content: '' });
    const [newResource, setNewResource] = useState({ roleId: '', topicIndex: 0, title: '', url: '' });

    const handleAddRole = (e) => {
        e.preventDefault();
        if (!newRole.title || !newRole.description) return;
        addRole(newRole);
        setNewRole({ title: '', description: '', icon: '💻', salary: '' });
        alert('Role added successfully!');
    };

    const handleAddTopic = (e) => {
        e.preventDefault();
        if (!newTopic.roleId || !newTopic.title) return;
        addTopicToRole(newTopic.roleId, { title: newTopic.title, content: newTopic.content });
        setNewTopic({ ...newTopic, title: '', content: '' });
        alert('Topic added to role!');
    };

    const handleAddResource = (e) => {
        e.preventDefault();
        if (!newResource.roleId || !newResource.title) return;
        addResourceToTopic(newResource.roleId, Number(newResource.topicIndex), { title: newResource.title, url: newResource.url });
        setNewResource({ ...newResource, title: '', url: '' });
        alert('Resource added!');
    };

    const handleDeleteRole = (id) => {
        if (window.confirm('Are you sure you want to delete this role?')) {
            deleteRole(id);
        }
    }

    return (
        <div className="container admin-page" style={{ paddingTop: '120px' }}>
            <div className="glass-panel admin-container">
                <header className="admin-header">
                    <h1>Admin Dashboard</h1>
                    <div className="admin-controls">
                        <button onClick={resetData} className="btn-secondary-outline text-danger">Reset All Data</button>
                    </div>
                </header>

                <div className="admin-tabs">
                    <button
                        className={`tab-btn ${activeTab === 'roles' ? 'active' : ''}`}
                        onClick={() => setActiveTab('roles')}
                    >
                        Add Role
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'topics' ? 'active' : ''}`}
                        onClick={() => setActiveTab('topics')}
                    >
                        Add Topics
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'resources' ? 'active' : ''}`}
                        onClick={() => setActiveTab('resources')}
                    >
                        Add Resources
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'manage' ? 'active' : ''}`}
                        onClick={() => setActiveTab('manage')}
                    >
                        Manage Roles
                    </button>
                </div>

                <div className="admin-content">
                    {activeTab === 'roles' && (
                        <form onSubmit={handleAddRole} className="admin-form">
                            <h2>Create New Role</h2>
                            <div className="form-group">
                                <label>Role Title</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Cloud Engineer"
                                    value={newRole.title}
                                    onChange={e => setNewRole({ ...newRole, title: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Description</label>
                                <textarea
                                    placeholder="Brief summary of the role..."
                                    value={newRole.description}
                                    onChange={e => setNewRole({ ...newRole, description: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Icon (Emoji)</label>
                                    <input
                                        type="text"
                                        placeholder="☁️"
                                        value={newRole.icon}
                                        onChange={e => setNewRole({ ...newRole, icon: e.target.value })}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Salary Range</label>
                                    <input
                                        type="text"
                                        placeholder="$90k - $150k"
                                        value={newRole.salary}
                                        onChange={e => setNewRole({ ...newRole, salary: e.target.value })}
                                    />
                                </div>
                            </div>
                            <button type="submit" className="btn-primary">Create Role</button>
                        </form>
                    )}

                    {activeTab === 'topics' && (
                        <form onSubmit={handleAddTopic} className="admin-form">
                            <h2>Add Learning Topic</h2>
                            <div className="form-group">
                                <label>Select Role</label>
                                <select
                                    value={newTopic.roleId}
                                    onChange={e => setNewTopic({ ...newTopic, roleId: e.target.value })}
                                    required
                                >
                                    <option value="">-- Choose Role --</option>
                                    {roles.map(r => (
                                        <option key={r.id} value={r.id}>{r.title}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Topic Title</label>
                                <input
                                    type="text"
                                    placeholder="e.g. AWS Core Services"
                                    value={newTopic.title}
                                    onChange={e => setNewTopic({ ...newTopic, title: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Topic Content</label>
                                <textarea
                                    placeholder="What will they learn?"
                                    value={newTopic.content}
                                    onChange={e => setNewTopic({ ...newTopic, content: e.target.value })}
                                    required
                                />
                            </div>
                            <button type="submit" className="btn-primary">Add Topic</button>
                        </form>
                    )}

                    {activeTab === 'resources' && (
                        <form onSubmit={handleAddResource} className="admin-form">
                            <h2>Add Resource Link</h2>
                            <div className="form-group">
                                <label>Select Role</label>
                                <select
                                    value={newResource.roleId}
                                    onChange={e => {
                                        setNewResource({ ...newResource, roleId: e.target.value, topicIndex: 0 });
                                        setSelectedRole(e.target.value);
                                    }}
                                    required
                                >
                                    <option value="">-- Choose Role --</option>
                                    {roles.map(r => (
                                        <option key={r.id} value={r.id}>{r.title}</option>
                                    ))}
                                </select>
                            </div>

                            {newResource.roleId && (
                                <div className="form-group">
                                    <label>Select Topic</label>
                                    <select
                                        value={newResource.topicIndex}
                                        onChange={e => setNewResource({ ...newResource, topicIndex: e.target.value })}
                                        required
                                    >
                                        {roles.find(r => r.id === newResource.roleId)?.topics?.map((topic, idx) => (
                                            <option key={idx} value={idx}>{topic.title}</option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            <div className="form-group">
                                <label>Resource Title</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Official Documentation"
                                    value={newResource.title}
                                    onChange={e => setNewResource({ ...newResource, title: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Resource URL</label>
                                <input
                                    type="url"
                                    placeholder="https://"
                                    value={newResource.url}
                                    onChange={e => setNewResource({ ...newResource, url: e.target.value })}
                                    required
                                />
                            </div>
                            <button type="submit" className="btn-primary">Add Resource</button>
                        </form>
                    )}

                    {activeTab === 'manage' && (
                        <div className="manage-list">
                            <h2>Manage Roles</h2>
                            {roles.map(role => (
                                <div key={role.id} className="manage-item">
                                    <span>{role.title}</span>
                                    <button onClick={() => handleDeleteRole(role.id)} className="btn-danger-sm">Delete</button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Admin;
