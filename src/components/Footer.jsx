import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            borderTop: '1px solid var(--border-color)',
            padding: '2rem 0',
            marginTop: '4rem',
            textAlign: 'center',
            color: 'var(--text-secondary)'
        }}>
            <div className="container">
                <p>&copy; {new Date().getFullYear()} IT Careers. Built for students.</p>
                <a href="https://admin-murex-nine.vercel.app/" target="_blank" rel="noopener noreferrer" style={{ opacity: 0.3, fontSize: '0.8rem', marginTop: '1rem', display: 'inline-block' }}>Admin Portal</a>
            </div>
        </footer>
    );
};

export default Footer;
