import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import { FolderKanban, Plus, ExternalLink, Clock, CheckCircle2, Circle } from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectDesc, setNewProjectDesc] = useState('');

  const [showTaskModal, setShowTaskModal] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState('');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDesc, setNewTaskDesc] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [projectsRes, tasksRes] = await Promise.all([
        api.get('/projects'),
        api.get('/tasks')
      ]);
      setProjects(projectsRes.data);
      setTasks(tasksRes.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/projects', { name: newProjectName, description: newProjectDesc });
      setProjects([...projects, res.data]);
      setShowProjectModal(false);
      setNewProjectName('');
      setNewProjectDesc('');
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/tasks/project/${selectedProjectId}`, { 
        title: newTaskTitle, 
        description: newTaskDesc 
      });
      fetchData();
      setShowTaskModal(false);
      setNewTaskTitle('');
      setNewTaskDesc('');
      setSelectedProjectId('');
    } catch (err) {
      console.error(err);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await api.put(`/tasks/${taskId}/status`, { status: newStatus });
      fetchData();
    } catch (err) {
      console.error(err);
      alert('Not authorized to update this task or an error occurred.');
    }
  };

  if (loading) return <div className="container flex-center" style={{ minHeight: '50vh' }}>Loading Dashboard...</div>;

  return (
    <div className="container animate-fade-in">
      <div className="flex-between" style={{ marginBottom: '2rem' }}>
        <h2>My Workspace</h2>
        {user?.role === 'ADMIN' && (
          <div className="flex-center gap-2">
            <button className="btn btn-primary gap-2" onClick={() => setShowProjectModal(true)}>
              <Plus size={18} /> New Project
            </button>
            <button className="btn btn-outline gap-2" onClick={() => setShowTaskModal(true)}>
              <Plus size={18} /> New Task
            </button>
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
        {/* Projects Column */}
        <div className="glass-panel">
          <div className="flex-between" style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
            <h3 className="flex-center gap-2"><FolderKanban size={20} /> Projects</h3>
            <span className="badge badge-progress">{projects.length} Active</span>
          </div>
          
          {projects.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem 0' }}>No projects found.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {projects.map(p => (
                <div key={p._id} className="card-hover" style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div className="flex-between">
                    <h4 style={{ color: 'var(--primary)', margin: 0 }}>{p.name}</h4>
                    <Link to={`/projects/${p._id}`} className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>
                      <ExternalLink size={14} />
                    </Link>
                  </div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>{p.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Tasks Column */}
        <div className="glass-panel" style={{ gridColumn: 'span 2' }}>
          <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>Recent Tasks</h3>
          {tasks.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem 0' }}>No tasks found.</p>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
              {tasks.map(t => (
                <div key={t._id} className="card-hover" style={{ background: 'rgba(255,255,255,0.03)', padding: '1.25rem', borderRadius: 'var(--radius-md)', borderLeft: `4px solid ${t.status === 'TODO' ? 'var(--warning)' : t.status === 'IN_PROGRESS' ? '#818cf8' : 'var(--success)'}` }}>
                  <div className="flex-between" style={{ alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <h4 style={{ margin: 0, paddingRight: '1rem' }}>{t.title}</h4>
                    {t.status === 'TODO' && <Circle size={18} color="var(--warning)" />}
                    {t.status === 'IN_PROGRESS' && <Clock size={18} color="#818cf8" />}
                    {t.status === 'DONE' && <CheckCircle2 size={18} color="var(--success)" />}
                  </div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1rem', minHeight: '2.5rem' }}>{t.description}</p>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                      <div style={{ marginBottom: '0.25rem' }}>P: {t.project?.name || 'Unknown'}</div>
                      <div>A: {t.assignee?.name || 'Unassigned'}</div>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '0.25rem' }}>
                      {t.status !== 'TODO' && <button onClick={() => handleStatusChange(t._id, 'TODO')} className="btn btn-outline" style={{ fontSize: '0.7rem', padding: '0.2rem 0.4rem' }}>Todo</button>}
                      {t.status !== 'IN_PROGRESS' && <button onClick={() => handleStatusChange(t._id, 'IN_PROGRESS')} className="btn btn-outline" style={{ fontSize: '0.7rem', padding: '0.2rem 0.4rem' }}>Start</button>}
                      {t.status !== 'DONE' && <button onClick={() => handleStatusChange(t._id, 'DONE')} className="btn btn-primary" style={{ fontSize: '0.7rem', padding: '0.2rem 0.4rem' }}>Done</button>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {showProjectModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '400px' }}>
            <h3 style={{ marginBottom: '1rem' }}>New Project</h3>
            <form onSubmit={handleCreateProject}>
              <div className="form-group">
                <label className="form-label">Name</label>
                <input type="text" className="form-input" value={newProjectName} onChange={e => setNewProjectName(e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-input" value={newProjectDesc} onChange={e => setNewProjectDesc(e.target.value)} rows="3"></textarea>
              </div>
              <div className="flex-between" style={{ justifyContent: 'flex-end', gap: '1rem', marginTop: '1.5rem' }}>
                <button type="button" className="btn btn-outline" onClick={() => setShowProjectModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showTaskModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '400px' }}>
            <h3 style={{ marginBottom: '1rem' }}>New Task</h3>
            <form onSubmit={handleCreateTask}>
              <div className="form-group">
                <label className="form-label">Project</label>
                <select className="form-input" value={selectedProjectId} onChange={e => setSelectedProjectId(e.target.value)} required>
                  <option value="">Select Project</option>
                  {projects.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Title</label>
                <input type="text" className="form-input" value={newTaskTitle} onChange={e => setNewTaskTitle(e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-input" value={newTaskDesc} onChange={e => setNewTaskDesc(e.target.value)} rows="3"></textarea>
              </div>
              <div className="flex-between" style={{ justifyContent: 'flex-end', gap: '1rem', marginTop: '1.5rem' }}>
                <button type="button" className="btn btn-outline" onClick={() => setShowTaskModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
