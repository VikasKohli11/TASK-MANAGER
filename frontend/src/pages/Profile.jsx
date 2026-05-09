import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { User, Mail, Shield, Calendar } from 'lucide-react';

const Profile = () => {
  const { user } = useContext(AuthContext);

  if (!user) return null;

  return (
    <div className="container animate-fade-in">
      <h2 style={{ marginBottom: '2rem' }}>User Profile</h2>
      
      <div className="glass-panel" style={{ maxWidth: '600px', margin: '0 auto', position: 'relative', overflow: 'hidden' }}>

        <div style={{
          position: 'absolute',
          top: '-50px',
          right: '-50px',
          width: '150px',
          height: '150px',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.4) 0%, transparent 70%)',
          borderRadius: '50%',
          zIndex: 0
        }}></div>

        <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          <div style={{
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #6366f1, #c084fc)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1.5rem',
            boxShadow: '0 4px 15px rgba(99, 102, 241, 0.5)'
          }}>
            <span style={{ fontSize: '3rem', fontWeight: 'bold', color: 'white' }}>
              {user.name.charAt(0).toUpperCase()}
            </span>
          </div>

          <h3 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>{user.name}</h3>
          
          <span className={`badge ${user.role === 'ADMIN' ? 'badge-progress' : 'badge-done'}`} style={{ marginBottom: '2rem' }}>
            {user.role}
          </span>

          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="flex-between" style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-md)' }}>
              <div className="flex-center gap-2" style={{ color: 'var(--text-muted)' }}>
                <Mail size={18} /> Email
              </div>
              <div style={{ fontWeight: '500' }}>{user.email}</div>
            </div>
            
            <div className="flex-between" style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-md)' }}>
              <div className="flex-center gap-2" style={{ color: 'var(--text-muted)' }}>
                <Shield size={18} /> Role
              </div>
              <div style={{ fontWeight: '500' }}>{user.role}</div>
            </div>

            <div className="flex-between" style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-md)' }}>
              <div className="flex-center gap-2" style={{ color: 'var(--text-muted)' }}>
                <Calendar size={18} /> Member Since
              </div>
              <div style={{ fontWeight: '500' }}>{new Date().toLocaleDateString()}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
