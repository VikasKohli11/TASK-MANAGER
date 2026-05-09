import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import { ArrowLeft, Clock, CheckCircle2, Circle, AlertCircle } from 'lucide-react';

const ProjectDetail = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showTaskModal, setShowTaskModal] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDesc, setNewTaskDesc] = useState('');

  useEffect(() => {
    fetchProjectData();
  }, [id]);

  const fetchProjectData = async () => {
    try {
      const [projectRes, tasksRes] = await Promise.all([
        api.get(`/projects/${id}`),
        api.get(`/tasks/project/${id}`)
      ]);
      setProject(projectRes.data);
      setTasks(tasksRes.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/tasks/project/${id}`, { 
        title: newTaskTitle, 
        description: newTaskDesc 
      });
      fetchProjectData();
      setShowTaskModal(false);
      setNewTaskTitle('');
      setNewTaskDesc('');
    } catch (err) {
      console.error(err);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await api.put(`/tasks/${taskId}/status`, { status: newStatus });
      fetchProjectData();
    } catch (err) {
      console.error(err);
      alert('Not authorized to update this task or an error occurred.');
    }
  };

  if (loading) return <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>Loading...</div>;
  if (!project) return <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>Project not found.</div>;

  return (
    <div className="container animate-fade-in">
      <Link to="/dashboard" className="btn btn-outline" style={{ marginBottom: '2rem', padding: '0.5rem' }}>
        <ArrowLeft size={18} style={{ marginRight: '0.5rem' }} /> Back to Dashboard
      </Link>

      <div className="hero-gradient" style={{ padding: '2rem', marginBottom: '2rem', textAlign: 'left' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{project.name}</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem' }}>{project.description}</p>
        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
          <span className="badge badge-progress">Owned by: {project.owner?.name}</span>
          <span className="badge badge-todo">{tasks.length} Total Tasks</span>
        </div>
      </div>

      <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
        <h3>Project Tasks</h3>
        {user?.role === 'ADMIN' && (
          <button className="btn btn-primary" onClick={() => setShowTaskModal(true)}>+ Add Task</button>
        )}
      </div>

      {tasks.length === 0 ? (
        <div className="glass-panel flex-center" style={{ padding: '3rem', flexDirection: 'column', gap: '1rem', color: 'var(--text-muted)' }}>
          <CheckCircle2 size={48} opacity={0.5} />
          <p>No tasks yet. Create one to get started!</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {tasks.map(t => (
            <div key={t._id} className="glass-panel card-hover" style={{ 
              borderTop: `4px solid ${t.status === 'TODO' ? 'var(--warning)' : t.status === 'IN_PROGRESS' ? '#818cf8' : 'var(--success)'}` 
            }}>
              <div className="flex-between" style={{ marginBottom: '1rem' }}>
                <h4 style={{ margin: 0, fontSize: '1.25rem' }}>{t.title}</h4>
                {t.status === 'TODO' && <Circle size={20} color="var(--warning)" />}
                {t.status === 'IN_PROGRESS' && <Clock size={20} color="#818cf8" />}
                {t.status === 'DONE' && <CheckCircle2 size={20} color="var(--success)" />}
              </div>
              
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', minHeight: '3rem' }}>{t.description}</p>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div style={{ fontSize: '0.875rem', color: '#94a3b8' }}>
                  Assignee: {t.assignee?.name || 'Unassigned'}
                </div>
                

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {t.status !== 'TODO' && <button onClick={() => handleStatusChange(t._id, 'TODO')} className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>Todo</button>}
                  {t.status !== 'IN_PROGRESS' && <button onClick={() => handleStatusChange(t._id, 'IN_PROGRESS')} className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>Start</button>}
                  {t.status !== 'DONE' && <button onClick={() => handleStatusChange(t._id, 'DONE')} className="btn btn-primary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>Done</button>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Task Modal */}
      {showTaskModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '400px' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>New Task</h3>
            <form onSubmit={handleCreateTask}>
              <div className="form-group">
                <label className="form-label">Title</label>
                <input type="text" className="form-input" value={newTaskTitle} onChange={e => setNewTaskTitle(e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-input" value={newTaskDesc} onChange={e => setNewTaskDesc(e.target.value)} rows="3"></textarea>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
                <button type="button" className="btn btn-outline" onClick={() => setShowTaskModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Create Task</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDetail;
