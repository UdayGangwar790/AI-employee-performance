import './EmployeeList.css';
import { Award, Briefcase, Mail } from 'lucide-react';

const EmployeeList = ({ employees }) => {
  if (!employees || employees.length === 0) {
    return (
      <div className="glass-panel empty-state">
        <p>No employees found. Add some to get started.</p>
      </div>
    );
  }

  return (
    <div className="employee-grid">
      {employees.map((emp) => (
        <div key={emp._id} className="glass-card employee-card">
          <div className="card-header">
            <div className="avatar">{emp.name.charAt(0)}</div>
            <div>
              <h3>{emp.name}</h3>
              <span className="badge">{emp.department}</span>
            </div>
          </div>
          
          <div className="card-body">
            <div className="info-row">
              <Mail size={14} className="text-muted" />
              <span>{emp.email}</span>
            </div>
            <div className="info-row">
              <Briefcase size={14} className="text-muted" />
              <span>{emp.experience} Years Experience</span>
            </div>
            
            <div className="performance-section">
              <div className="flex-between">
                <span className="text-muted text-sm"><Award size={14} style={{display: 'inline', verticalAlign: 'middle', marginRight: '4px'}}/> Performance Score</span>
                <span className="font-bold">{emp.performanceScore}/100</span>
              </div>
              <div className="progress-bar">
                <div 
                  className={`progress-fill ${emp.performanceScore >= 80 ? 'bg-success' : emp.performanceScore >= 60 ? 'bg-warning' : 'bg-danger'}`} 
                  style={{ width: `${emp.performanceScore}%` }}
                ></div>
              </div>
            </div>
            
            <div className="skills-container">
              {emp.skills.map((skill, i) => (
                <span key={i} className="skill-pill">{skill}</span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EmployeeList;
