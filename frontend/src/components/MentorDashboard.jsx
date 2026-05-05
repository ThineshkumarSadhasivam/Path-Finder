import { useState, useEffect } from 'react';
import axios from '../axios';
import ProgressBar from './ProgressBar';
import { useNavigate } from 'react-router-dom';

const MentorDashboard = ({ user }) => {
  const [projects, setProjects] = useState([]);
  const [updates, setUpdates]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [activeTab, setActiveTab] = useState('projects');
  const [users, setUsers] = useState([]);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [mentees, setMentees] = useState([]);
  const [availableStudents, setAvailableStudents] = useState([]);
  const [showMenteeModal, setShowMenteeModal] = useState(false);
  const [selectedMentee, setSelectedMentee] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;
    
    const fetchData = async () => {
      try {
        console.log('🔍 Mentor Dashboard - Starting data fetch...');
        console.log('🔍 User info:', user.name, user.role, user._id);
        console.log('🔍 Token exists:', !!user.token);
        
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        
        // Fetch projects separately to catch specific errors
        const projRes = await axios.get('http://localhost:5000/api/projects', config);
        console.log('🔍 Projects API response:', projRes.data.length, 'projects');
        console.log('🔍 Projects data:', projRes.data);
        
        const [updateRes, userRes, menteeRes, availableRes] = await Promise.all([
          axios.get('http://localhost:5000/api/updates', config),
          axios.get('http://localhost:5000/api/auth/users', config),
          axios.get('http://localhost:5000/api/mentees', config),
          axios.get('http://localhost:5000/api/mentees/available', config),
        ]);
        
        if (isMounted) {
          setProjects(projRes.data || []);
          setUpdates(updateRes.data || []);
          setUsers(userRes.data || []);
          setMentees(menteeRes.data || []);
          setAvailableStudents(availableRes.data || []);
          
          // Debug logging
          console.log('✅ Mentor Dashboard - Projects fetched:', projRes.data?.length || 0);
          console.log('✅ Mentor Dashboard - User:', user.name, user.role);
        }
      } catch (error) {
        if (isMounted) {
          console.error('❌ Mentor Dashboard - Error fetching data:', error);
          console.error('❌ Error response:', error.response?.data);
          console.error('❌ Error status:', error.response?.status);
        }
      } finally {
        if (isMounted) {
          setTimeout(() => setLoading(false), 0);
        }
      }
    };
    
    if (user && user.token) {
      fetchData();
    } else {
      console.log('❌ Mentor Dashboard - No user or token available');
      if (isMounted) {
        setTimeout(() => setLoading(false), 0);
      }
    }
    
    return () => {
      isMounted = false;
    };
  }, [user]);

  const handleAssignStudents = async (projectId) => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.post(`http://localhost:5000/api/projects/${projectId}/assign-students`, {
        students: selectedStudents
      }, config);
      
      // Refresh projects data
      const projRes = await axios.get('http://localhost:5000/api/projects', config);
      setProjects(projRes.data || []);
      
      setShowAssignModal(false);
      setSelectedProject(null);
      setSelectedStudents([]);
      alert('Students assigned successfully!');
    } catch (error) {
      alert('Error assigning students: ' + error.response?.data?.message);
    }
  };

  const handleAddMentee = async (studentId) => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.post('http://localhost:5000/api/mentees/add', {
        studentId
      }, config);
      
      // Refresh mentees and available students
      const [menteeRes, availableRes] = await Promise.all([
        axios.get('http://localhost:5000/api/mentees', config),
        axios.get('http://localhost:5000/api/mentees/available', config),
      ]);
      setMentees(menteeRes.data || []);
      setAvailableStudents(availableRes.data || []);
      
      setShowMenteeModal(false);
      alert('Mentee added successfully!');
    } catch (error) {
      alert('Error adding mentee: ' + error.response?.data?.message);
    }
  };

  const handleRemoveMentee = async (studentId) => {
    if (!confirm('Are you sure you want to remove this mentee?')) return;
    
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.delete(`http://localhost:5000/api/mentees/${studentId}`, config);
      
      // Refresh mentees and available students
      const [menteeRes, availableRes] = await Promise.all([
        axios.get('http://localhost:5000/api/mentees', config),
        axios.get('http://localhost:5000/api/mentees/available', config),
      ]);
      setMentees(menteeRes.data || []);
      setAvailableStudents(availableRes.data || []);
      
      alert('Mentee removed successfully!');
    } catch (error) {
      alert('Error removing mentee: ' + error.response?.data?.message);
    }
  };

  if (loading) return <div className="loading-screen"><div className="spinner" /><span>Loading mentor hub...</span></div>;

  // Debug logging in render
  console.log('Mentor Dashboard Render - Projects:', projects.length, 'User:', user.name);

  const pendingUpdates = updates.filter(u => u.status === 'submitted');
  const totalMentees = new Set(projects.flatMap(p => p.students?.map(s => s._id) || [])).size;

  const stats = [
    { label: 'Active Projects', value: projects.length, icon: '📂', color: 'var(--primary)' },
    { label: 'Total Mentees',   value: totalMentees,     icon: '👥', color: 'var(--accent)' },
    { label: 'Pending Reviews', value: pendingUpdates.length, icon: '⏳', color: 'var(--warning)' },
  ];

  return (
    <div className="animate-in">
      <div className="flex-between" style={{ marginBottom: '2.5rem' }}>
        <div>
          <h1 className="page-title">Mentor Hub</h1>
          <p className="section-subtitle">Manage your mentees and review their progress</p>
        </div>
      </div>

      <div className="stats-grid" style={{ marginBottom: '2rem' }}>
        {stats.map((s, i) => (
          <div className="stat-card" key={i} style={{ '--stat-color': s.color }}>
            <div className="stat-icon" style={{ color: s.color, background: `${s.color}15` }}>{s.icon}</div>
            <p className="stat-value">{s.value}</p>
            <p className="stat-label">{s.label}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <button className={`btn-ghost ${activeTab === 'projects' ? 'active' : ''}`} onClick={() => setActiveTab('projects')} style={{ width: 'auto' }}>My Projects</button>
        <button className={`btn-ghost ${activeTab === 'mentees' ? 'active' : ''}`} onClick={() => setActiveTab('mentees')} style={{ width: 'auto' }}>My Mentees ({mentees.length})</button>
        <button className={`btn-ghost ${activeTab === 'reviews' ? 'active' : ''}`} onClick={() => setActiveTab('reviews')} style={{ width: 'auto' }}>Pending Reviews ({pendingUpdates.length})</button>
      </div>

      {activeTab === 'projects' ? (
        <div className="glass-card">
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Students</th>
                  <th>Status</th>
                  <th>Completion</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.map(p => (
                  <tr key={p._id}>
                    <td style={{ fontWeight: '700', cursor: 'pointer' }} onClick={() => navigate(`/project/${p._id}`)}>{p.title}</td>
                    <td>{p.students?.length || 0} students</td>
                    <td><span className="badge badge-blue">{p.status}</span></td>
                    <td style={{ width: '180px' }}>
                      <ProgressBar progress={p.progress || 0} height="6px" showLabel={true} />
                    </td>
                    <td>
                      <button 
                        className="btn btn-primary" 
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(p);
                          setSelectedStudents(p.students?.map(s => s._id) || []);
                          setShowAssignModal(true);
                        }}
                        style={{ 
                          background: 'var(--primary)', 
                          color: 'white', 
                          border: 'none', 
                          padding: '6px 12px', 
                          borderRadius: '4px',
                          fontSize: '0.8rem',
                          cursor: 'pointer'
                        }}
                      >
                        Assign Students
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : activeTab === 'mentees' ? (
        <div className="glass-card">
          <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
            <h3 className="section-title">My Mentees</h3>
            <button 
              className="btn btn-primary"
              onClick={() => setShowMenteeModal(true)}
              style={{ 
                background: 'var(--primary)', 
                color: 'white', 
                border: 'none', 
                padding: '8px 16px', 
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              + Add Mentee
            </button>
          </div>
          
          {mentees.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
              <p>No mentees assigned yet. Click "Add Mentee" to get started!</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '1rem' }}>
              {mentees.map(mentee => (
                <div key={mentee._id} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '1rem',
                  background: 'var(--bg-soft)',
                  borderRadius: '8px',
                  border: '1px solid var(--border)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: 'var(--primary)',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 'bold'
                    }}>
                      {mentee.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p style={{ fontWeight: '600', margin: 0 }}>{mentee.name}</p>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0 }}>{mentee.email}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleRemoveMentee(mentee._id)}
                    style={{
                      background: 'var(--danger)',
                      color: 'white',
                      border: 'none',
                      padding: '6px 12px',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '0.8rem'
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {pendingUpdates.length === 0 ? (
            <div className="glass-card" style={{ textAlign: 'center', padding: '3rem' }}>
              <p>All clear! No pending reviews. 🚀</p>
            </div>
          ) : (
            pendingUpdates.map(u => (
              <div key={u._id} className="glass-card">
                <div className="flex-between" style={{ marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <div className="avatar">{u.student?.name?.charAt(0)}</div>
                    <div>
                      <p style={{ fontWeight: '700' }}>{u.student?.name}</p>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{u.project?.title}</p>
                    </div>
                  </div>
                  <span className="badge badge-yellow">v{updates.filter(up => up.project?._id === u.project?._id).length}</span>
                </div>
                <p style={{ fontSize: '0.9rem', marginBottom: '1.5rem' }}>{u.description}</p>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button className="btn-primary" style={{ width: 'auto' }}>Approve</button>
                  <button className="btn-ghost" style={{ width: 'auto', color: 'var(--danger)' }}>Needs Correction</button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

    {/* Add Mentee Modal */}
    {showMenteeModal && (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
      }}>
        <div style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '8px',
          maxWidth: '500px',
          width: '90%',
          maxHeight: '80vh',
          overflowY: 'auto'
        }}>
          <h3 style={{ marginBottom: '1rem' }}>Add New Mentee</h3>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              Select a student to add as your mentee:
            </p>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', 
              gap: '0.5rem',
              maxHeight: '200px',
              overflowY: 'auto',
              padding: '1rem',
              background: 'var(--bg-soft)',
              borderRadius: '4px'
            }}>
              {availableStudents.length === 0 ? (
                <p style={{ color: 'var(--text-secondary)', textAlign: 'center', gridColumn: '1/-1' }}>
                  No available students found. All students already have mentors.
                </p>
              ) : (
                availableStudents.map(student => (
                  <label key={student._id} style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '0.5rem',
                    cursor: 'pointer',
                    padding: '0.5rem',
                    borderRadius: '4px',
                    background: selectedMentee === student._id ? 'var(--primary)' : 'transparent',
                    color: selectedMentee === student._id ? 'white' : 'inherit'
                  }}>
                    <input 
                      type="radio" 
                      name="mentee"
                      checked={selectedMentee === student._id}
                      onChange={() => setSelectedMentee(student._id)}
                      style={{ margin: 0 }}
                    />
                    <span>{student.name} ({student.email})</span>
                  </label>
                ))
              )}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
            <button 
              onClick={() => {
                setShowMenteeModal(false);
                setSelectedMentee(null);
              }}
              style={{ 
                background: 'transparent', 
                color: 'var(--primary)', 
                border: '1px solid var(--primary)', 
                padding: '8px 16px', 
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Cancel
            </button>
            <button 
              onClick={() => {
                if (selectedMentee) {
                  handleAddMentee(selectedMentee);
                }
              }}
              disabled={!selectedMentee}
              style={{ 
                background: selectedMentee ? 'var(--primary)' : 'var(--border)', 
                color: selectedMentee ? 'white' : 'var(--text-secondary)', 
                border: 'none', 
                padding: '8px 16px', 
                borderRadius: '4px',
                cursor: selectedMentee ? 'pointer' : 'not-allowed'
              }}
            >
              Add Mentee
            </button>
          </div>
        </div>
      </div>
    )}

    {/* Assign Students Modal */}
    {showAssignModal && selectedProject && (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
      }}>
        <div style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '8px',
          maxWidth: '500px',
          width: '90%',
          maxHeight: '80vh',
          overflowY: 'auto'
        }}>
          <h3 style={{ marginBottom: '1rem' }}>Assign Students to {selectedProject.title}</h3>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              Select students to assign to this project:
            </p>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', 
              gap: '0.5rem',
              maxHeight: '200px',
              overflowY: 'auto',
              padding: '1rem',
              background: 'var(--bg-soft)',
              borderRadius: '4px'
            }}>
              {users.filter(u => u.role === 'student').map(student => (
                <label key={student._id} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem',
                  cursor: 'pointer',
                  padding: '0.5rem',
                  borderRadius: '4px',
                  background: selectedStudents.includes(student._id) ? 'var(--primary)' : 'transparent',
                  color: selectedStudents.includes(student._id) ? 'white' : 'inherit'
                }}>
                  <input 
                    type="checkbox" 
                    checked={selectedStudents.includes(student._id)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedStudents([...selectedStudents, student._id]);
                      } else {
                        setSelectedStudents(selectedStudents.filter(id => id !== student._id));
                      }
                    }}
                    style={{ margin: 0 }}
                  />
                  <span>{student.name} ({student.email})</span>
                </label>
              ))}
            </div>
            <small style={{ color: 'var(--text-secondary)' }}>
              Selected students: {selectedStudents.length}
            </small>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
            <button 
              onClick={() => {
                setShowAssignModal(false);
                setSelectedProject(null);
                setSelectedStudents([]);
              }}
              style={{ 
                background: 'transparent', 
                color: 'var(--primary)', 
                border: '1px solid var(--primary)', 
                padding: '8px 16px', 
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Cancel
            </button>
            <button 
              onClick={() => handleAssignStudents(selectedProject._id)}
              style={{ 
                background: 'var(--primary)', 
                color: 'white', 
                border: 'none', 
                padding: '8px 16px', 
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Assign Students
            </button>
          </div>
        </div>
      </div>
    )}
    </div>
  );
};

export default MentorDashboard;
