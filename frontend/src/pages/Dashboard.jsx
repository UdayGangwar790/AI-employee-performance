import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import EmployeeList from '../components/EmployeeList';
import EmployeeForm from '../components/EmployeeForm';
import { Search, Plus, Sparkles, X } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState({ name: '', department: '' });
  const navigate = useNavigate();

  const fetchEmployees = async () => {
    try {
      const res = await api.get('/employees');
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const res = await api.get(`/employees/search?name=${searchQuery.name}&department=${searchQuery.department}`);
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const clearSearch = () => {
    setSearchQuery({ name: '', department: '' });
    fetchEmployees();
  };

  return (
    <div className="dashboard animate-fade-in">
      <div className="dashboard-header">
        <div>
          <h1 className="text-gradient">Employee Directory</h1>
          <p className="text-muted">Manage your workforce performance</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary" onClick={() => navigate('/ai-recommendations')}>
            <Sparkles size={18} className="text-primary" /> AI Insights
          </button>
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? <><X size={18} /> Close Form</> : <><Plus size={18} /> Add Employee</>}
          </button>
        </div>
      </div>

      {showForm && (
        <div className="form-container">
          <EmployeeForm onEmployeeAdded={() => { fetchEmployees(); setShowForm(false); }} />
        </div>
      )}

      <div className="glass-panel search-section">
        <form onSubmit={handleSearch} className="search-form">
          <div className="search-inputs">
            <input 
              type="text" 
              placeholder="Search by name..." 
              value={searchQuery.name}
              onChange={(e) => setSearchQuery({...searchQuery, name: e.target.value})}
            />
            <input 
              type="text" 
              placeholder="Search by department..." 
              value={searchQuery.department}
              onChange={(e) => setSearchQuery({...searchQuery, department: e.target.value})}
            />
          </div>
          <div className="search-buttons">
            <button type="submit" className="btn btn-primary"><Search size={18} /> Search</button>
            <button type="button" className="btn btn-secondary" onClick={clearSearch}>Clear</button>
          </div>
        </form>
      </div>

      <EmployeeList employees={employees} />
    </div>
  );
};

export default Dashboard;
