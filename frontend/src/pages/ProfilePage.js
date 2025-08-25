import React, { useState } from 'react';
import Header from '../components/Header';
import authService from '../services/authService';

const ProfilePage = () => {
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const response = await authService.updatePassword(password);
      setMessage(response.data.msg);
      setPassword(''); // Clear the input field
    } catch (error) {
      const errorMsg = error.response?.data?.errors[0]?.msg || 'Failed to update password.';
      setMessage(errorMsg);
    }
  };

  return (
    <>
      <Header />
      <main className="container">
        <article>
          <h2>User Profile</h2>
          <p>You can update your password here.</p>
          <form onSubmit={onSubmit}>
            <label htmlFor="password">New Password</label>
            <input
              type="password"
              name="password"
              placeholder="New Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <small>Must be 8-16 characters with an uppercase letter and a special character.</small>
            <button type="submit">Update Password</button>
          </form>
          {message && <p>{message}</p>}
        </article>
      </main>
    </>
  );
};

export default ProfilePage;