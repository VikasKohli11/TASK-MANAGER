import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { BarChart3, TrendingUp, CheckCircle2, Clock, Circle, Target } from 'lucide-react';

const ProjectProgress = () => {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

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

  if (loading) return <div className="container flex-center" style={{ minHeight: '50vh' }}>Loading Progress...</div>;

  const projectStats = projects.map(project => {
    const projectTasks = tasks.filter(t => t.project?._id === project._id);
    const totalTasks = projectTasks.length;
    const doneTasks = projectTasks.filter(t => t.status === 'DONE').length;
    const inProgressTasks = projectTasks.filter(t => t.status === 'IN_PROGRESS').length;
    const todoTasks = projectTasks.filter(t => t.status === 'TODO').length;
    
    const progressPercentage = totalTasks === 0 ? 0 : Math.round((doneTasks / totalTasks) * 100);
    
    return {
      ...project,
      stats: {
        totalTasks,
        doneTasks,
        inProgressTasks,
        todoTasks,
        progressPercentage
      }
    };
  });

  const overallTotalTasks = tasks.length;
  const overallDoneTasks = tasks.filter(t => t.status === 'DONE').length;
  const overallProgress = overallTotalTasks === 0 ? 0 : Math.round((overallDoneTasks / overallTotalTasks) * 100);

  return (
    <div className="container animate-fade-in">
      <div className="flex-between" style={{ marginBottom: '2rem' }}>
        <h2 className="flex-center gap-2"><BarChart3 size={28} color="var(--primary)" /> Project Progress</h2>
      </div>


      <div className="glass-panel" style={{ marginBottom: '2rem', padding: '1.5rem' }}>
        <div className="flex-between" style={{ marginBottom: '1rem' }}>
          <h3 className="flex-center gap-2"><Target size={20} color="var(--primary)" /> Overall Workspace Completion</h3>
          <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--primary)' }}>{overallProgress}%</span>
        </div>
        <div style={{ width: '100%', height: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px', overflow: 'hidden' }}>
          <div style={{ 
            height: '100%', 
            width: `${overallProgress}%`, 
            background: 'linear-gradient(90deg, var(--primary), var(--secondary))',
            borderRadius: '6px',
            transition: 'width 1s ease-in-out'
          }}></div>
        </div>
        <div style={{ display: 'flex', gap: '2rem', marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          <div className="flex-center gap-2">
            <CheckCircle2 size={16} color="var(--success)" /> {overallDoneTasks} Done
          </div>
          <div className="flex-center gap-2">
            <Clock size={16} color="#818cf8" /> {tasks.filter(t => t.status === 'IN_PROGRESS').length} In Progress
          </div>
          <div className="flex-center gap-2">
            <Circle size={16} color="var(--warning)" /> {tasks.filter(t => t.status === 'TODO').length} Todo
          </div>
        </div>
      </div>


      <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-muted)' }}>Project Breakdown</h3>
      
      {projects.length === 0 ? (
        <div className="glass-panel" style={{ textAlign: 'center', padding: '3rem' }}>
          <p style={{ color: 'var(--text-muted)' }}>No projects found to track progress.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
          {projectStats.map(project => (
            <div key={project._id} className="glass-panel card-hover" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="flex-between" style={{ alignItems: 'flex-start' }}>
                <Link to={`/projects/${project._id}`} style={{ textDecoration: 'none' }}>
                  <h4 style={{ margin: 0, color: 'var(--primary)', transition: 'color 0.2s' }}>{project.name}</h4>
                </Link>
                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-sm)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {project.stats.totalTasks} Tasks
                </div>
              </div>
              
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: 0, flexGrow: 1 }}>
                {project.description || 'No description provided.'}
              </p>

              <div>
                <div className="flex-between" style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                  <span className="flex-center gap-1">
                    <TrendingUp size={14} color="var(--text-muted)" /> Progress
                  </span>
                  <span style={{ fontWeight: 'bold', color: project.stats.progressPercentage === 100 ? 'var(--success)' : 'white' }}>
                    {project.stats.progressPercentage}%
                  </span>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ 
                    height: '100%', 
                    width: `${project.stats.progressPercentage}%`, 
                    background: project.stats.progressPercentage === 100 ? 'var(--success)' : 'var(--primary)',
                    borderRadius: '4px',
                    transition: 'width 1s ease-in-out'
                  }}></div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#94a3b8', borderTop: '1px solid var(--glass-border)', paddingTop: '0.75rem', marginTop: '0.25rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Circle size={12} color="var(--warning)" /> {project.stats.todoTasks}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Clock size={12} color="#818cf8" /> {project.stats.inProgressTasks}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <CheckCircle2 size={12} color="var(--success)" /> {project.stats.doneTasks}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectProgress;
