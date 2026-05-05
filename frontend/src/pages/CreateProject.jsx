import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../axios';
import { AuthContext } from '../context/AuthContext';

const CreateProject = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [users, setUsers] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [mentorId, setMentorId] = useState('');
    const [studentIds, setStudentIds] = useState([]);
    const [deadline, setDeadline] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const userRes = await axios.get('http://localhost:5000/api/auth/users', config);
                setUsers(userRes.data);
            } catch (error) {
                console.error(error);
            }
        };

        if (user?.token) {
            fetchUsers();
        }
    }, [user.token]);

    const handleCreateProject = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.post('http://localhost:5000/api/projects', {
                title,
                description,
                mentor: mentorId,
                students: studentIds,
                deadline: deadline
            }, config);
            
            alert('Project Created Successfully!');
            navigate('/dashboard');
        } catch (error) {
            alert('Error creating project: ' + error.response?.data?.message);
        } finally {
            setLoading(false);
        }
    };

    const handleStudentToggle = (studentId) => {
        setStudentIds(prev => 
            prev.includes(studentId) 
                ? prev.filter(id => id !== studentId)
                : [...prev, studentId]
        );
    };

    const mentors = users.filter(u => u.role === 'mentor');
    const students = users.filter(u => u.role === 'student');

    return (
        <div className="animate-in">
            <div className="flex-between" style={{ marginBottom: '2rem' }}>
                <div>
                    <h1 className="page-title">Create New Project</h1>
                    <p className="section-subtitle">Assign a mentor and students to the project</p>
                </div>
                <button 
                    className="btn btn-secondary" 
                    onClick={() => navigate('/dashboard')}
                    style={{ 
                        background: 'transparent', 
                        color: 'var(--primary)', 
                        border: '1px solid var(--primary)', 
                        padding: '10px 20px', 
                        borderRadius: '8px',
                        fontWeight: '600',
                        cursor: 'pointer'
                    }}
                >
                    ← Back to Dashboard
                </button>
            </div>

            <div className="glass-card">
                <form onSubmit={handleCreateProject}>
                    <div style={{ display: 'grid', gap: '1.5rem' }}>
                        <div>
                            <label className="form-label">Project Title *</label>
                            <input 
                                className="form-input" 
                                placeholder="Enter project title" 
                                value={title} 
                                onChange={(e) => setTitle(e.target.value)} 
                                required 
                            />
                        </div>

                        <div>
                            <label className="form-label">Project Description *</label>
                            <textarea 
                                className="form-input" 
                                placeholder="Enter detailed project description" 
                                value={description} 
                                onChange={(e) => setDescription(e.target.value)} 
                                required 
                                style={{ minHeight: '120px' }}
                            />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <div>
                                <label className="form-label">Assign Mentor *</label>
                                <select 
                                    className="form-input" 
                                    value={mentorId} 
                                    onChange={(e) => setMentorId(e.target.value)} 
                                    required
                                >
                                    <option value="">Select a mentor</option>
                                    {mentors.map(m => <option key={m._id} value={m._id}>{m.name} ({m.email})</option>)}
                                </select>
                            </div>

                            <div>
                                <label className="form-label">Project Deadline *</label>
                                <input 
                                    type="date" 
                                    className="form-input" 
                                    value={deadline} 
                                    onChange={(e) => setDeadline(e.target.value)} 
                                    required 
                                />
                            </div>
                        </div>

                        <div>
                            <label className="form-label">Assign Students</label>
                            <div style={{ 
                                display: 'grid', 
                                gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
                                gap: '0.75rem',
                                maxHeight: '200px',
                                overflowY: 'auto',
                                padding: '1rem',
                                background: 'var(--bg-soft)',
                                borderRadius: '8px'
                            }}>
                                {students.map(s => (
                                    <label key={s._id} style={{ 
                                        display: 'flex', 
                                        alignItems: 'center', 
                                        gap: '0.5rem',
                                        cursor: 'pointer',
                                        padding: '0.5rem',
                                        borderRadius: '4px',
                                        background: studentIds.includes(s._id) ? 'var(--primary)' : 'transparent',
                                        color: studentIds.includes(s._id) ? 'white' : 'inherit'
                                    }}>
                                        <input 
                                            type="checkbox" 
                                            checked={studentIds.includes(s._id)}
                                            onChange={() => handleStudentToggle(s._id)}
                                            style={{ margin: 0 }}
                                        />
                                        <span>{s.name} ({s.email})</span>
                                    </label>
                                ))}
                            </div>
                            <small style={{ color: 'var(--text-secondary)' }}>
                                Selected students: {studentIds.length}
                            </small>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                            <button 
                                type="button" 
                                className="btn btn-secondary"
                                onClick={() => navigate('/dashboard')}
                                style={{ 
                                    background: 'transparent', 
                                    color: 'var(--primary)', 
                                    border: '1px solid var(--primary)', 
                                    padding: '12px 24px', 
                                    borderRadius: '8px',
                                    fontWeight: '600',
                                    cursor: 'pointer'
                                }}
                            >
                                Cancel
                            </button>
                            <button 
                                type="submit" 
                                className="btn btn-primary"
                                disabled={loading}
                                style={{ 
                                    background: 'var(--primary)', 
                                    color: 'white', 
                                    border: 'none', 
                                    padding: '12px 24px', 
                                    borderRadius: '8px',
                                    fontWeight: '600',
                                    cursor: loading ? 'not-allowed' : 'pointer',
                                    opacity: loading ? 0.7 : 1
                                }}
                            >
                                {loading ? 'Creating...' : 'Create Project'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateProject;
