// pages/AdminLogin.tsx
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(false);

    try {
      const response = await fetch('http://localhost:5000/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();

      if (response.ok && data.token) {
        // Save the secure token to local storage so the browser remembers you
        localStorage.setItem('adminToken', data.token);
        // Redirect to the secret dashboard
        navigate('/admin/dashboard');
      } else {
        setError(true);
      }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      setError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div style={{ 
        backgroundColor: 'rgba(255, 255, 255, 0.03)', 
        padding: '40px', 
        borderRadius: '12px', 
        border: '1px solid rgba(255, 255, 255, 0.1)',
        width: '100%',
        maxWidth: '400px',
        textAlign: 'center'
      }}>
        <h2 style={{ marginBottom: '8px', color: '#fff' }}>Admin Access</h2>
        <p style={{ color: '#a1a1aa', fontSize: '0.9rem', marginBottom: '24px' }}>Restricted to Jattin only.</p>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <input 
            type="password" 
            placeholder="Enter Master Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ 
              padding: '12px', 
              borderRadius: '8px', 
              border: '1px solid #333', 
              backgroundColor: '#111', 
              color: '#fff',
              textAlign: 'center',
              letterSpacing: '2px'
            }}
          />
          
          {error && <p style={{ color: '#ff6b6b', fontSize: '0.85rem', margin: 0 }}>Incorrect password.</p>}

          <button 
            type="submit" 
            className="btn about-btn"
            disabled={isLoading}
            style={{ padding: '12px', opacity: isLoading ? 0.7 : 1 }}
          >
            {isLoading ? "Verifying..." : "Unlock Dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
}