import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminPanel.css';

const AdminPanel = () => {
  const [internships, setInternships] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    domain: '',
    location: '',
    description: '',
    stipend: '',
    requirements: '',
    duration: '',
    modes: [],
    applyLink: '',
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchInternships();
  }, []);

  const fetchInternships = async () => {
    try {
      const response = await axios.get('https://findinternship-eq1.onrender.com/api/internships');
      setInternships(response.data);
    } catch (error) {
      console.error('Error fetching internships:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingId) {
        await axios.put(`https://findinternship-eq1.onrender.com/api/admin/internships/${editingId}`, formData);
        alert('Internship updated successfully');
      } else {
        await axios.post('https://findinternship-eq1.onrender.com/api/admin/internships', formData);
        alert('Internship posted successfully');
      }
      resetForm();
      fetchInternships();
    } catch (error) {
      alert(error.response?.data?.error || 'Error saving internship');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this internship?')) {
      try {
        await axios.delete(`https://findinternship-eq1.onrender.com/api/admin/internships/${id}`);
        alert('Internship deleted successfully');
        fetchInternships();
      } catch (error) {
        alert(error.response?.data?.error || 'Error deleting internship');
      }
    }
  };

  const handleEdit = (internship) => {
    setEditingId(internship._id);
    setFormData({
      title: internship.title,
      company: internship.company,
      domain: internship.domain,
      location: internship.location,
      description: internship.description || '',
      stipend: internship.stipend,
      requirements: internship.requirements,
      duration: internship.duration,
      modes: internship.modes || [],
      applyLink: internship.applyLink,
    });
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      title: '',
      company: '',
      domain: '',
      location: '',
      description: '',
      stipend: '',
      requirements: '',
      duration: '',
      modes: [],
      applyLink: '',
    });
  };

  return (
    <div className="admin-panel">
      <h1>Admin Panel</h1>
      
      <form onSubmit={handleSubmit} className="internship-form">
        <h2>{editingId ? 'Edit Internship' : 'Post New Internship'}</h2>
        
        <input
          type="text"
          placeholder="Internship Title"
          value={formData.title}
          onChange={(e) => setFormData({...formData, title: e.target.value})}
          required
        />
        
        <input
          type="text"
          placeholder="Company Name"
          value={formData.company}
          onChange={(e) => setFormData({...formData, company: e.target.value})}
          required
        />
        
        <input
          type="text"
          placeholder="Domain (e.g., Web Development, AI/ML)"
          value={formData.domain}
          onChange={(e) => setFormData({...formData, domain: e.target.value})}
          required
        />
        
        <input
          type="text"
          placeholder="Location"
          value={formData.location}
          onChange={(e) => setFormData({...formData, location: e.target.value})}
          required
        />
        
        <textarea
          placeholder="Description (Job description and responsibilities)"
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
        />
        
        <input
          type="text"
          placeholder="Stipend (e.g., ₹10,000/month)"
          value={formData.stipend}
          onChange={(e) => setFormData({...formData, stipend: e.target.value})}
          required
        />
        
        <textarea
          placeholder="Requirements"
          value={formData.requirements}
          onChange={(e) => setFormData({...formData, requirements: e.target.value})}
        />
        
        <input
          type="text"
          placeholder="Duration (e.g., 3 months)"
          value={formData.duration}
          onChange={(e) => setFormData({...formData, duration: e.target.value})}
          required
        />
        
        <div className="modes-group">
          <label>Work Modes:</label>
          <div className="modes-checkbox">
            <input
              type="checkbox"
              id="remote"
              checked={formData.modes.includes('Remote')}
              onChange={(e) => {
                const newModes = e.target.checked 
                  ? [...formData.modes, 'Remote']
                  : formData.modes.filter(m => m !== 'Remote');
                setFormData({...formData, modes: newModes});
              }}
            />
            <label htmlFor="remote">Remote</label>
          </div>
          <div className="modes-checkbox">
            <input
              type="checkbox"
              id="hybrid"
              checked={formData.modes.includes('Hybrid')}
              onChange={(e) => {
                const newModes = e.target.checked 
                  ? [...formData.modes, 'Hybrid']
                  : formData.modes.filter(m => m !== 'Hybrid');
                setFormData({...formData, modes: newModes});
              }}
            />
            <label htmlFor="hybrid">Hybrid</label>
          </div>
          <div className="modes-checkbox">
            <input
              type="checkbox"
              id="onsite"
              checked={formData.modes.includes('Onsite')}
              onChange={(e) => {
                const newModes = e.target.checked 
                  ? [...formData.modes, 'Onsite']
                  : formData.modes.filter(m => m !== 'Onsite');
                setFormData({...formData, modes: newModes});
              }}
            />
            <label htmlFor="onsite">Onsite</label>
          </div>
        </div>
        
        <input
          type="text"
          placeholder="Application Link or instructions (e.g., 'Visit careers.example.com' or 'Email us at jobs@example.com')"
          value={formData.applyLink}
          onChange={(e) => setFormData({...formData, applyLink: e.target.value})}
        />
        
        <button type="submit" disabled={loading}>
          {loading ? 'Saving...' : (editingId ? 'Update Internship' : 'Post Internship')}
        </button>
        {editingId && <button type="button" onClick={resetForm}>Cancel Edit</button>}
      </form>
      
      <div className="internships-list">
        <h2>Posted Internships</h2>
        {internships.map((internship) => (
          <div key={internship._id} className="admin-internship-item">
            <div className="internship-info">
              <h3>{internship.title}</h3>
              <p>{internship.company} - {internship.location}</p>
            </div>
            <div className="admin-actions">
              <button onClick={() => handleEdit(internship)} className="edit-btn">Edit</button>
              <button onClick={() => handleDelete(internship._id)} className="delete-btn">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminPanel;