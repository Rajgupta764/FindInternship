import React from 'react';
import { Link } from 'react-router-dom';
import './InternshipCard.css';

const InternshipCard = ({ internship }) => {
  const title = internship?.title || 'Software Internship';
  const stipend = internship?.stipend || 'Not specified';
  const duration = internship?.duration || 'Not specified';
  const modes = internship?.modes && internship.modes.length > 0 
    ? internship.modes[0] 
    : 'Not specified';
  const domain = internship?.domain || 'General';

  return (
    <div className="custom-internship-card">
      <div className="card-top-content">
        <h3 className="card-title">{title}</h3>
        
        <div className="card-details-grid">
          <div className="card-detail-item">
            <span className="detail-label">Stipend</span>
            <span className="detail-value">{stipend}</span>
          </div>
          <div className="card-detail-item">
            <span className="detail-label">Duration</span>
            <span className="detail-value">{duration}</span>
          </div>
          <div className="card-detail-item">
            <span className="detail-label">Mode</span>
            <span className="detail-value">{modes}</span>
          </div>
        </div>
      </div>

      <div className="card-actions">
        <Link to={`/internships/${internship?._id || '123'}`} className="view-details-btn">
          View details
        </Link>
        <button className="apply-now-btn">Apply now</button>
      </div>
    </div>
  );
};

export default InternshipCard;
