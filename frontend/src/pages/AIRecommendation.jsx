import { useState, useEffect } from 'react';
import api from '../utils/api';
import './AIRecommendation.css';
import { Sparkles, Trophy, TrendingUp, BookOpen, MessageSquare } from 'lucide-react';

const AIRecommendation = () => {
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generateInsights = async () => {
    setLoading(true);
    setError('');
    try {
      // First fetch all employees
      const empRes = await api.get('/employees');
      const employees = empRes.data;
      
      if (employees.length === 0) {
        throw new Error("No employees found to analyze.");
      }

      // Then send them to AI endpoint
      const aiRes = await api.post('/ai/recommend', { employees });
      setRecommendations(aiRes.data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to generate AI insights');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-page animate-fade-in">
      <div className="ai-header">
        <div>
          <h1 className="text-gradient flex-center" style={{justifyContent: 'flex-start', gap: '0.5rem'}}>
            <Sparkles size={28} /> AI HR Insights
          </h1>
          <p className="text-muted">Powered by advanced AI models to optimize your workforce.</p>
        </div>
        <button 
          className="btn btn-primary" 
          onClick={generateInsights} 
          disabled={loading}
        >
          {loading ? 'Analyzing Data...' : 'Generate New Insights'}
        </button>
      </div>

      {error && <div className="error-alert">{error}</div>}

      {!recommendations && !loading && !error && (
        <div className="glass-panel empty-state">
          <Sparkles size={48} className="text-primary mb-4" />
          <h3>Ready to analyze your team?</h3>
          <p className="text-muted mt-2">Click generate to let AI evaluate performance and suggest promotions.</p>
        </div>
      )}

      {loading && (
        <div className="glass-panel loading-state">
          <div className="spinner"></div>
          <p>AI is processing employee data...</p>
        </div>
      )}

      {recommendations && (
        <div className="insights-grid">
          {/* Rankings Section */}
          <div className="glass-card insight-card">
            <h3 className="card-title"><Trophy className="text-primary" size={20}/> Top Performers</h3>
            <div className="rankings-list">
              {recommendations.rankings?.map((rank, idx) => (
                <div key={idx} className="ranking-item">
                  <div className="rank-badge">#{rank.rank}</div>
                  <div className="rank-info">
                    <h4>{rank.name}</h4>
                    <p className="text-sm text-muted">{rank.reason}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations Section */}
          <div className="glass-card insight-card" style={{ gridColumn: '1 / -1' }}>
            <h3 className="card-title"><TrendingUp className="text-secondary" size={20}/> Targeted Recommendations</h3>
            <div className="rec-grid">
              {recommendations.recommendations?.map((rec, idx) => (
                <div key={idx} className="rec-item">
                  <div className="rec-header">
                    <h4>{rec.name}</h4>
                    <span className={`rec-type type-${rec.type.toLowerCase()}`}>
                      {rec.type === 'Promotion' ? <TrendingUp size={14} /> : 
                       rec.type === 'Training' ? <BookOpen size={14} /> : 
                       <MessageSquare size={14} />}
                      {rec.type}
                    </span>
                  </div>
                  <p className="rec-feedback">{rec.feedback}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIRecommendation;
