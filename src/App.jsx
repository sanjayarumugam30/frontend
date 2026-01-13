import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import RoleDetails from './pages/RoleDetails';
import Resources from './pages/Resources';
import { DataProvider } from './context/DataContext';
import './App.css'; // This file might be empty but good to keep

function App() {
  return (
    <DataProvider>
      <Router>
        <div className="app">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/role/:id" element={<RoleDetails />} />
            <Route path="/resources" element={<Resources />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </DataProvider>
  );
}

export default App;
