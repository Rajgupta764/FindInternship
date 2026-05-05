import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './InternshipDetails.css';

const InternshipDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [internship, setInternship] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInternship();
  }, [id]);

  const fetchInternship = async () => {
    try {
      const response = await axios.get(`https://findinternship-eq1.onrender.com/api/internships/${id}`);
      setInternship(response.data);
    } catch (error) {
      console.error('Error fetching internship:', error);
      // Mock data fallback
      setInternship({
        _id: id,
        title: 'Software Engineer Intern',
        company: 'Tech Corp',
        description: 'Work on cutting-edge features.',
        location: 'Remote',
        requirements: 'Basic programming knowledge',
        duration: '3 months',
        stipend: '₹0 - ₹10,000',
        modes: ['React', 'Node.js']
      });
    } finally {
      setLoading(false);
    }
  };

  const handleApply = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    if (internship.applyLink) {
      window.open(internship.applyLink, '_blank');
    } else {
      alert('No application link available');
    }
  };

  if (loading) return <div className="details-loading">Loading...</div>;
  if (!internship) return <div className="details-error">Internship not found</div>;

  return (
    <div className="details-wrapper">
      <div className="details-container">
        <button className="back-btn" onClick={() => navigate('/')}>← Back</button>
        
        <div className="details-card">
          <h1>{internship.title}</h1>
          <h2 className="company-name">{internship.company}</h2>
          
          <div className="details-grid">
            <div className="detail-item">
              <span className="label">Domain</span>
              <span className="value">{internship.domain || 'Not specified'}</span>
            </div>
            <div className="detail-item">
              <span className="label">Location</span>
              <span className="value">{internship.location}</span>
            </div>
            <div className="detail-item">
              <span className="label">Duration</span>
              <span className="value">{internship.duration || 'N/A'}</span>
            </div>
            <div className="detail-item">
              <span className="label">Stipend</span>
              <span className="value">{internship.stipend || 'N/A'}</span>
            </div>
          </div>

          <div className="details-section">
            <h3>About</h3>
            <p>{internship.description}</p>
          </div>

          <div className="details-section">
            <h3>Requirements</h3>
            <p>{internship.requirements || 'No specific requirements'}</p>
          </div>

          <button className="apply-btn" onClick={handleApply}>
            {user ? 'Apply Now' : 'Sign in to Apply'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default InternshipDetails;
