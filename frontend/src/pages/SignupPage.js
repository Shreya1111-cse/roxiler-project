import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const SignupPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', address: '' });
  const [message, setMessage] = useState('');

  const { name, email, password, address } = formData;
  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setMessage('Sending data...');
    console.log('--- Submitting Form ---');

    try {
      const response = await fetch('http://localhost:3001/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        // Server responded with an error (e.g., validation failed)
        console.error('--- SERVER ERROR ---', data);
        setMessage(`Error: ${data.msg || JSON.stringify(data.errors)}`);
      } else {
        // Success!
        console.log('--- SUCCESS ---', data);
        setMessage(data.msg);
      }
    } catch (error) {
      // This block runs if the server is off or unreachable
      console.error('--- NETWORK FAILURE ---', error);
      setMessage('FAILURE: Could not connect to the server. The backend is likely offline.');
    }
  };

  // The JSX is the same
  return (
    <main className="container">
      <article>
        <hgroup><h1>Sign Up</h1><h2>Create your account</h2></hgroup>
        <form onSubmit={onSubmit}>
          <input type="text" name="name" placeholder="Full Name (min 20 characters)" value={name} onChange={onChange} required />
          <input type="email" name="email" placeholder="Email Address" value={email} onChange={onChange} required />
          <textarea name="address" placeholder="Your Address (max 400 characters)" value={address} onChange={onChange} style={{ resize: 'vertical' }} required></textarea>
          <input type="password" name="password" placeholder="Password (8-16 chars, 1 uppercase, 1 special)" value={password} onChange={onChange} required />
          {message && <p>{message}</p>}
          <button type="submit">Create Account</button>
        </form>
        <p>Already have an account? <Link to="/login">Login</Link></p>
      </article>
    </main>
  );
};

export default SignupPage;