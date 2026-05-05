import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from '../axios';
import { AuthContext } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import FeedbackThread from '../components/FeedbackThread';
import Timeline from '../components/Timeline';
import ProgressBar from '../components/ProgressBar';

const ProjectDetail = () => {
  const { id }   = useParams();
  const { user } = useContext(AuthContext);
  const [project, setProject] = useState(null);
  const [tasks, setTasks]     = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProjectDetails = async () => {
      console.log('🔍 ProjectDetail - Fetching details for project:', id);
      console.log('🔍 ProjectDetail - User:', user.name, user.role);
      
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        
        const projRes = await axios.get(`http://localhost:5000/api/projects/${id}`, config);
        console.log('✅ ProjectDetail - Project data received:', projRes.data.title);
        setProject(projRes.data);
        
        const taskRes = await axios.get(`http://localhost:5000/api/tasks/${id}`, config);
        console.log('✅ ProjectDetail - Tasks data received:', taskRes.data.length, 'tasks');
        setTasks(taskRes.data);
        
      } catch (error) {
        console.error('❌ ProjectDetail - Error fetching data:', error);
        console.error('❌ ProjectDetail - Error response:', error.response?.data);
        console.error('❌ ProjectDetail - Error status:', error.response?.status);
      } finally {
        setLoading(false);
      }
    };
    fetchProjectDetails();
  }, [id, user.token, user.name, user.role]);

  if (loading) return <div className="loading-screen"><div className="spinner" /><span>Loading project details...</span></div>;
  if (!project) return <div className="loading-screen"><span>Project not found.</span></div>;

  const initials = (name) => (name || '?').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();

  const projectProgress = tasks.length > 0 ? Math.round((tasks.filter(t => t.status === 'completed').length / tasks.length) * 100) : 0;

  // Logic: At-Risk Detection
  const isAtRisk = () => {
    if (project.status === 'completed') return false;
    const now = new Date();
    const due = new Date(project.deadline);
    const diffDays = Math.ceil((due - now) / (1000 * 60 * 60 * 24));
    return (diffDays <= 7 && projectProgress < 50);
  };

  return (
    <div className="dashboard-container">
      <Sidebar />
      <main className="main-content">
        <button className="btn-ghost" onClick={() => navigate(-1)} style={{ width: 'auto', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          ← Back to Dashboard
        </button>

        <div className="flex-between" style={{ marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <h1 className="page-title">{project.title}</h1>
              {isAtRisk() && <span className="badge badge-red" style={{ animation: 'pulse 2s infinite' }}>⚠️ At Risk</span>}
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: '0.3rem' }}>
              Reference ID: <code style={{ color: 'var(--text-muted)' }}>{project._id}</code>
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <span className="badge badge-blue" style={{ padding: '0.5rem 1rem' }}>● {project.status}</span>
            <span className="badge badge-cyan" style={{ padding: '0.5rem 1rem' }}>v{project.activities?.filter(a => a.type === 'update_submitted').length + 1 || 1}.0</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2rem', alignItems: 'start' }}>
          {/* Left Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Overview */}
            <div className="glass-card">
              <h3 className="section-title" style={{ marginBottom: '1rem' }}>Project Overview</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '1rem' }}>
                {project.description || 'No description provided.'}
              </p>
            </div>

            {/* Task Management */}
            <div className="glass-card">
              <div className="section-header">
                <h3 className="section-title">Task & Contribution Tracking</h3>
                <span className="badge badge-blue">{tasks.length} Total Tasks</span>
              </div>
              <div className="table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Task Name</th>
                      <th>Assignee</th>
                      <th>Status</th>
                      <th>Due</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tasks.map(t => (
                      <tr key={t._id}>
                        <td style={{ fontWeight: '600' }}>{t.title}</td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <div className="avatar" style={{ width: '24px', height: '24px', fontSize: '0.6rem' }}>{t.assignedTo?.name?.charAt(0)}</div>
                            <span style={{ fontSize: '0.85rem' }}>{t.assignedTo?.name || 'Unassigned'}</span>
                          </div>
                        </td>
                        <td><span className={`badge ${t.status === 'completed' ? 'badge-green' : 'badge-yellow'}`}>{t.status}</span></td>
                        <td style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{new Date(t.deadline).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Feedback Thread */}
            <FeedbackThread 
              projectId={project._id} 
              comments={project.comments} 
              user={user} 
              onCommentAdded={(updatedProject) => setProject(updatedProject)} 
            />
          </div>

          {/* Right Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Progress Card */}
            <div className="glass-card" style={{ borderLeft: `4px solid ${isAtRisk() ? 'var(--danger)' : 'var(--primary)'}` }}>
              <h3 className="section-title" style={{ marginBottom: '1.25rem' }}>Current Progress</h3>
              <ProgressBar progress={projectProgress} height="12px" />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem', gap: '1rem' }}>
                <div style={{ textAlign: 'center', flex: 1 }}>
                  <p style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-dark)' }}>{tasks.filter(t => t.status === 'completed').length}</p>
                  <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Done</p>
                </div>
                <div style={{ textAlign: 'center', flex: 1 }}>
                  <p style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-dark)' }}>{tasks.filter(t => t.status !== 'completed').length}</p>
                  <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Pending</p>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <Timeline activities={project.activities || []} />

            {/* Team Members */}
            <div className="glass-card">
              <h3 className="section-title" style={{ marginBottom: '1.25rem' }}>Project Team</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {project.mentor && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', background: 'var(--bg-soft)', borderRadius: 'var(--radius-md)' }}>
                    <div className="avatar" style={{ background: 'var(--primary)' }}>{initials(project.mentor.name)}</div>
                    <div>
                      <p style={{ fontSize: '0.875rem', fontWeight: '700' }}>{project.mentor.name}</p>
                      <p style={{ fontSize: '0.7rem', color: 'var(--primary)', fontWeight: '800', textTransform: 'uppercase' }}>Mentor</p>
                    </div>
                  </div>
                )}
                {(project.students || []).map(s => (
                  <div key={s._id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem' }}>
                    <div className="avatar">{initials(s.name)}</div>
                    <div>
                      <p style={{ fontSize: '0.875rem', fontWeight: '600' }}>{s.name}</p>
                      <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Student</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProjectDetail;
