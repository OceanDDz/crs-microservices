import React, { useState } from 'react';
import { login } from '../api/authApi';

interface Props {
  onLoginSuccess: () => void;
}

const AdminLogin: React.FC<Props> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await login({ username, password });
      if (res.data.token && res.data.role === 'ADMIN') {
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('role', res.data.role);
        onLoginSuccess();
      } else {
        setError('Ban khong co quyen truy cap trang nay.');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Dang nhap that bai.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '40px auto', padding: 24, border: '1px solid #ddd', borderRadius: 8 }}>
      <h2 style={{ textAlign: 'center' }}>Dang nhap Admin</h2>
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <label style={{ display: 'block', marginBottom: 4 }}>Ten dang nhap</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
            required
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: 4 }}>Mat khau</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%', padding: 8, boxSizing: 'border-box' }}
            required
          />
        </div>
        {error && <div style={{ color: 'red', fontSize: '0.9em' }}>{error}</div>}
        <button
          type="submit"
          disabled={loading}
          style={{ padding: '10px 16px', background: '#0056b3', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}
        >
          {loading ? 'Dang xu ly...' : 'Dang nhap'}
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
