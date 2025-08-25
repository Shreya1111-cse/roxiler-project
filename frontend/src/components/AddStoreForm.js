import React, { useState } from 'react';
import adminService from '../services/adminService';

const AddStoreForm = ({ onStoreAdded }) => {
  const [formData, setFormData] = useState({ name: '', email: '', address: '' });
  const [message, setMessage] = useState('');

  const { name, email, address } = formData;
  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    try {
      const res = await adminService.createStore(formData);
      setMessage(res.data.msg);
      setFormData({ name: '', email: '', address: '' }); // Clear form
      onStoreAdded(); // Refresh the store list on the dashboard
    } catch (err) {
      setMessage(err.response?.data?.msg || 'Failed to create store');
    }
  };

  return (
    <details>
      <summary role="button" className="secondary">Add New Store</summary>
      <form onSubmit={onSubmit}>
        <div className="grid">
          <input type="text" name="name" placeholder="Store Name" value={name} onChange={onChange} required />
          <input type="email" name="email" placeholder="Store Email" value={email} onChange={onChange} required />
        </div>
        <textarea name="address" placeholder="Store Address" value={address} onChange={onChange} required style={{ resize: 'vertical' }}></textarea>
        {message && <p>{message}</p>}
        <button type="submit">Create Store</button>
      </form>
    </details>
  );
};

export default AddStoreForm;