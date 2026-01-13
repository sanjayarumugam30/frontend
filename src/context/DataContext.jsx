import React, { createContext, useState, useEffect } from 'react';

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
    const [roles, setRoles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const API_URL = import.meta.env.VITE_API_URL || 'https://backend-ruby-two-91.vercel.app/api/roles';

    useEffect(() => {
        fetchRoles();
    }, []);

    const fetchRoles = async () => {
        try {
            const response = await fetch(API_URL);
            if (!response.ok) throw new Error('Failed to fetch data');
            const data = await response.json();
            setRoles(data);
            setLoading(false);
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };

    // Frontend is read-only, so these are empty or log warnings
    const addRole = () => console.warn('Read-only mode');
    const addTopicToRole = () => console.warn('Read-only mode');
    const addResourceToTopic = () => console.warn('Read-only mode');
    const deleteRole = () => console.warn('Read-only mode');
    const resetData = () => console.warn('Read-only mode');

    return (
        <DataContext.Provider value={{ roles, loading, error, addRole, addTopicToRole, addResourceToTopic, deleteRole, resetData }}>
            {children}
        </DataContext.Provider>
    );
};
