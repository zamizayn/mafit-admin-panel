import React, { useState } from 'react';
import { Mail, Lock, LogIn, ChevronRight, Github, Chrome } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Logging in with:', { email, password });
    navigate('/dashboard');
  };

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      width: '100%',
      background: '#fff',
      overflow: 'hidden'
    }}>
      {/* Left Panel - Branding */}
      <div style={{
        flex: '1.2',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '4rem',
        color: '#fff',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Abstract Background Elements */}
        <div style={{
          position: 'absolute',
          top: '-10%',
          right: '-10%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)',
          borderRadius: '50%'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-5%',
          left: '-5%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.1) 0%, transparent 70%)',
          borderRadius: '50%'
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <img src="/branding.png" alt="Mafit Admin" style={{ height: '60px', marginBottom: '3rem', objectFit: 'contain' }} />
          
          <h1 style={{ fontSize: '3.5rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem', color: '#fff' }}>
            Elevate Your <br />
            <span style={{ color: '#facc15' }}>Gym Management</span>
          </h1>
          
          <p style={{ fontSize: '1.25rem', color: '#94a3b8', maxWidth: '480px', lineHeight: 1.6, marginBottom: '3rem' }}>
            The all-in-one dashboard to track memberships, optimize facility occupancy, and streamline your fitness operations.
          </p>

          <div style={{ display: 'flex', gap: '2.5rem' }}>
            <div>
              <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#fff' }}>330+</div>
              <div style={{ fontSize: '0.875rem', color: '#64748b' }}>Active Members</div>
            </div>
            <div>
              <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#fff' }}>18</div>
              <div style={{ fontSize: '0.875rem', color: '#64748b' }}>Expert Trainers</div>
            </div>
            <div>
              <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#fff' }}>4.9/5</div>
              <div style={{ fontSize: '0.875rem', color: '#64748b' }}>Member Rating</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div style={{
        flex: '0.8',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem',
        background: '#fff'
      }}>
        <div style={{ maxWidth: '400px', width: '100%' }}>
          <div style={{ marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>Admin Sign In</h2>
            <p style={{ color: '#64748b', fontWeight: 500 }}>Enter your credentials to manage the facility.</p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Email Address</label>
              <Input
                icon={Mail}
                type="email"
                placeholder="shijin@aventusinformatics.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase' }}>Password</label>
                <a href="#" style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6366f1' }}>Forgot?</a>
              </div>
              <Input
                icon={Lock}
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input type="checkbox" style={{ width: '16px', height: '16px', borderRadius: '4px' }} />
              <label style={{ fontSize: '0.875rem', color: '#64748b', fontWeight: 500 }}>Remember me</label>
            </div>

            <Button type="submit" style={{ padding: '1rem', borderRadius: '12px', fontSize: '1rem', background: '#0f172a' }}>
              Sign In to Dashboard
            </Button>
          </form>

          <div style={{ position: 'relative', margin: '2.5rem 0', textAlign: 'center' }}>
            <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '1px', background: '#e2e8f0' }} />
            <span style={{ position: 'relative', background: '#fff', padding: '0 1rem', color: '#94a3b8', fontSize: '0.875rem', fontWeight: 500 }}>Or continue with</span>
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <Button variant="secondary" style={{ flex: 1, display: 'flex', gap: '0.5rem', background: '#fff', color: '#0f172a', border: '1px solid #e2e8f0' }}>
              <Chrome size={20} /> Google
            </Button>
            <Button variant="secondary" style={{ flex: 1, display: 'flex', gap: '0.5rem', background: '#fff', color: '#0f172a', border: '1px solid #e2e8f0' }}>
              <Github size={20} /> Github
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
