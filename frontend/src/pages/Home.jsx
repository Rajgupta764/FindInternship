import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import InternshipCard from '../components/InternshipCard';
import './Home.css';

const Home = () => {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [applyingId, setApplyingId] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    fetchInternships();
  }, []);

  const fetchInternships = async () => {
    try {
      const response = await axios.get('https://findinternship-eq1.onrender.com/api/internships');
      setInternships(response.data);
    } catch (error) {
      console.error('Error fetching internships:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-wrapper">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-brand">Find Internship</h1>
          <p className="hero-subtitle">Weirdly curated internships for curious Indian students.</p>
          
          <div className="search-bar-container">
            <input type="text" placeholder="Search role (e.g. Product, ML, Design)" className="search-input" />
            <input type="text" placeholder="City or Online" className="search-input" />
            <select className="search-select">
              <option value="">Any stipend</option>
              <option value="paid">Paid</option>
              <option value="unpaid">Unpaid</option>
            </select>
            <select className="search-select">
              <option value="">Any mode</option>
              <option value="remote">Remote</option>
              <option value="onsite">On-site</option>
            </select>
            <button className="search-btn">Search</button>
          </div>
        </div>
        
        {/* Wavy SVG Divider */}
        <div className="wave-divider" style={{height: 150, overflow: 'hidden'}} ><svg viewBox="0 0 500 150" preserveAspectRatio="none" style={{height: '100%', width: '100%'}}><path d="M0.00,49.98 C149.99,150.00 349.20,-49.98 500.00,49.98 L500.00,150.00 L0.00,150.00 Z" style={{stroke: 'none', fill: '#f8f9fa'}}></path></svg></div>
      </div>

      <div className="internship-list-container">
        {loading ? (
          <div className="loading">Loading internships...</div>
        ) : (
          <div className="internship-grid">
            {internships.map(internship => (
              <InternshipCard key={internship._id} internship={internship} />
            ))}
            
            {/* Placeholder to match the specific screenshot */}
            {internships.length === 0 && (
              <>
               <InternshipCard internship={{_id: 1, title: 'backend — electrome', location: 'Noida', modes: ['node js', 'express js'], stipendText: 'Unpaid', experience: '3'}} />
               <InternshipCard internship={{_id: 2, title: 'backend — electrome', location: 'Noida', modes: ['node js', 'express js'], stipendText: 'Unpaid', experience: '3'}} />
              </>
            )}
          </div>
        )}
        <p className="footer-note">Made for interns. Warning: Applying may improve your resume.</p>
      </div>
    </div>
  );
};

export default Home;