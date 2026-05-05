import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await axios.get('https://findinternship-eq1.onrender.com/api/applications');
      setApplications(response.data);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>My Dashboard</h1>
          <p>Welcome, {user?.name}!</p>
        </div>

        <div className="dashboard-grid">
          <div className="stat-card">
            <h3>Applications</h3>
            <p className="stat-number">{applications.length}</p>
          </div>
          <div className="stat-card">
            <h3>Active Internships</h3>
            <p className="stat-number">{applications.filter(a => a.status === 'accepted').length}</p>
          </div>
          <div className="stat-card">
            <h3>Pending Review</h3>
            <p className="stat-number">{applications.filter(a => a.status === 'pending').length}</p>
          </div>
        </div>

        <div className="applications-section">
          <h2>My Applications</h2>
          {loading ? (
            <p>Loading...</p>
          ) : applications.length === 0 ? (
            <p className="no-data">No applications yet. Browse internships and apply!</p>
          ) : (
            <div className="applications-table">
              {applications.map(app => (
                <div key={app._id} className="app-item">
                  <div className="app-title">{app.internship?.title || 'Internship'}</div>
                  <div className="app-status" data-status={app.status}>{app.status}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
