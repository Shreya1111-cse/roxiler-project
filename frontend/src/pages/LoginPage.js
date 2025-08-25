import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import authService from '../services/authService';
import { AuthContext } from '../context/AuthContext'; // Import the context

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const { login } = useContext(AuthContext); // Get the login function from context

  const { email, password } = formData;
  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const response = await authService.login(email, password);
      // This single function now handles everything:
      // - Saves the token
      // - Sets the user state globally
      // - Triggers the automatic redirect in App.js
      login(response.data.token);
    } catch (error) {
      setMessage('Error: Invalid credentials');
    }
  };

  return (
    <main className="container">
      <article className="grid">
        <div>
          <hgroup>
            <h1>Sign In</h1>
            <h2>Welcome back to Store Rater</h2>
          </hgroup>
          <form onSubmit={onSubmit}>
            <input type="email" name="email" placeholder="Email" value={email} onChange={onChange} required />
            <input type="password" name="password" placeholder="Password" value={password} onChange={onChange} required />
            {message && <p style={{ color: 'red' }}>{message}</p>}
            <button type="submit">Login</button>
          </form>
          <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
        </div>
        <div></div>
      </article>
    </main>
  );
};

export default LoginPage;