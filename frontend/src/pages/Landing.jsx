import { Link } from 'react-router-dom';
import { CheckCircle, LayoutDashboard, Users, Zap } from 'lucide-react';

const Landing = () => {
  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '4rem' }}>

      <section className="hero-gradient" style={{ marginTop: '2rem' }}>
        <h1 className="hero-title">Elevate Your Team's Productivity</h1>
        <p className="hero-subtitle">
          Streamline workflows, manage projects effortlessly, and collaborate in real-time with TeamFlow's intuitive task management platform.
        </p>
        <div className="flex-center gap-4">
          <Link to="/register" className="btn btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '1.125rem' }}>
            Get Started Free
          </Link>
          <Link to="/login" className="btn btn-outline" style={{ padding: '0.75rem 2rem', fontSize: '1.125rem' }}>
            Sign In
          </Link>
        </div>
      </section>


      <section className="feature-grid">
        <div className="feature-card">
          <div className="feature-icon-wrapper">
            <LayoutDashboard size={32} />
          </div>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Intuitive Dashboard</h3>
          <p style={{ color: 'var(--text-muted)' }}>
            Get a bird's-eye view of all your projects and tasks in one centralized, beautiful interface.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon-wrapper">
            <Users size={32} />
          </div>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Seamless Collaboration</h3>
          <p style={{ color: 'var(--text-muted)' }}>
            Assign tasks, track progress, and work together with your team without friction.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon-wrapper">
            <Zap size={32} />
          </div>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Real-time Updates</h3>
          <p style={{ color: 'var(--text-muted)' }}>
            Stay in the loop with instant status changes and updates across all your devices.
          </p>
        </div>
      </section>


      <section className="glass-panel" style={{ marginTop: '4rem', textAlign: 'center', padding: '3rem 2rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Ready to transform how you work?</h2>
        <ul className="flex-center gap-4" style={{ listStyle: 'none', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <li className="flex-center gap-2"><CheckCircle size={20} color="var(--success)" /> No credit card required</li>
          <li className="flex-center gap-2"><CheckCircle size={20} color="var(--success)" /> Cancel anytime</li>
          <li className="flex-center gap-2"><CheckCircle size={20} color="var(--success)" /> 14-day free trial</li>
        </ul>
        <Link to="/register" className="btn btn-primary">Start Your Journey Today</Link>
      </section>
    </div>
  );
};

export default Landing;
