import { useState } from 'react';
import api from '../utils/api';
import './EmployeeForm.css';

const EmployeeForm = ({ onEmployeeAdded }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    skills: '',
    performanceScore: '',
    experience: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const payload = {
        ...formData,
        skills: formData.skills.split(',').map(s => s.trim()).filter(s => s),
        performanceScore: Number(formData.performanceScore),
        experience: Number(formData.experience)
      };

      await api.post('/employees', payload);
      setFormData({ name: '', email: '', department: '', skills: '', performanceScore: '', experience: '' });
      if (onEmployeeAdded) onEmployeeAdded();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add employee');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-panel form-wrapper">
      <h3 className="form-title">Register New Employee</h3>
      {error && <div className="error-alert">{error}</div>}
      
      <form onSubmit={handleSubmit} className="employee-form">
        <div className="form-grid">
          <div className="form-group">
            <label>Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Department</label>
            <input type="text" name="department" value={formData.department} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Skills (comma separated)</label>
            <input type="text" name="skills" value={formData.skills} onChange={handleChange} placeholder="e.g. React, Node, MongoDB" />
          </div>
          <div className="form-group">
            <label>Performance Score (0-100)</label>
            <input type="number" name="performanceScore" value={formData.performanceScore} onChange={handleChange} min="0" max="100" required />
          </div>
          <div className="form-group">
            <label>Years of Experience</label>
            <input type="number" name="experience" value={formData.experience} onChange={handleChange} min="0" required />
          </div>
        </div>
        <button type="submit" className="btn btn-primary submit-btn" disabled={loading}>
          {loading ? 'Adding...' : 'Save Employee Details'}
        </button>
      </form>
    </div>
  );
};

export default EmployeeForm;
