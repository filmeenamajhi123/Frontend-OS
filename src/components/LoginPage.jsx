import { useState } from 'react';
import './Style.css';
import { useNavigate, Link } from 'react-router-dom';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLoginBtn = async () => {
    if (!email.trim() || !password) {
      alert('Please fill all the fields');
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password })
      });

      const data = await res.json();

      if (res.ok && data.token) {
        localStorage.setItem('token', data.token);
        navigate('/home');
      } else {
        alert(data.error || 'Login failed');
      }
    } catch (err) {
      alert('Network error');
    }
  };

  return (
    <div className="login-container">
      <h1>Login</h1>
      <label htmlFor="Email">Email: </label>
      <input
        type="email"
        value={email}
        placeholder="Enter your email..."
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <label htmlFor="Password">Password: </label>
      <input
        type="password"
        value={password}
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <a className='forget' href="https://yourdomain.com/reset-password/abc123">Forgot password?</a>
      <button onClick={handleLoginBtn}>Login</button>
      <p>Don't have an account? <Link to="/">Signup</Link></p>
    </div>
  );
};

export default LoginPage;
