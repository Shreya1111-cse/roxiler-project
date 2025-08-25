import React, { useState } from 'react';
import adminService from '../services/adminService';

const AddUserForm = ({ onUserAdded }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    address: '',
    role: 'Normal User',
  });
  const [message, setMessage] = useState('');

  const { name, email, password, address, role } = formData;
  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    try {
      const res = await adminService.createUser(formData);
      setMessage(res.data.msg);
      setFormData({ name: '', email: '', password: '', address: '', role: 'Normal User' }); // Clear form
      onUserAdded(); // Refresh the user list on the dashboard
    } catch (err) {
      setMessage(err.response?.data?.msg || 'Failed to create user');
    }
  };

  return (
    <details>
      <summary role="button" className="secondary">Add New User</summary>
      <form onSubmit={onSubmit}>
        <div className="grid">
          <input type="text" name="name" placeholder="Full Name" value={name} onChange={onChange} required />
          <input type="email" name="email" placeholder="Email Address" value={email} onChange={onChange} required />
        </div>
        <input type="text" name="address" placeholder="Address" value={address} onChange={onChange} />
        <div className="grid">
          <input type="password" name="password" placeholder="Password" value={password} onChange={onChange} required />
          <select name="role" value={role} onChange={onChange} required>
            <option value="Normal User">Normal User</option>
            <option value="Store Owner">Store Owner</option>
            <option value="System Administrator">System Administrator</option>
          </select>
        </div>
        {message && <p>{message}</p>}
        <button type="submit">Create User</button>
      </form>
    </details>
  );
};

export default AddUserForm;