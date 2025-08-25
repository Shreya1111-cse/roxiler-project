import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Table from '../components/Table';
import AddUserForm from '../components/AddUserForm';
import AddStoreForm from '../components/AddStoreForm';
import adminService from '../services/adminService';
import { motion } from 'framer-motion';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [error, setError] = useState('');

  // These functions refresh the lists after adding a new user/store
  const fetchUsers = async () => {
    try {
      const usersRes = await adminService.getAllUsers();
      setUsers(usersRes.data);
    } catch (err) {
      setError('Failed to refresh users.');
    }
  };

  const fetchStores = async () => {
    try {
      const storesRes = await adminService.getAllStores();
      setStores(storesRes.data);
    } catch (err) {
      setError('Failed to refresh stores.');
    }
  };

  // THIS IS THE CRUCIAL BLOCK THAT WAS MISSING
  // It fetches all data when the component first loads.
  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const [statsRes, usersRes, storesRes] = await Promise.all([
          adminService.getDashboardStats(),
          adminService.getAllUsers(),
          adminService.getAllStores()
        ]);
        setStats(statsRes.data);
        setUsers(usersRes.data);
        setStores(storesRes.data);
      } catch (err) {
        setError('Failed to fetch dashboard data.');
      }
    };
    fetchAllData();
  }, []);

  const userColumns = [
    { header: 'Name', accessor: 'name' },
    { header: 'Email', accessor: 'email' },
    { header: 'Address', accessor: 'address' },
    { header: 'Role', accessor: 'role' },
  ];

  const storeColumns = [
    { header: 'Name', accessor: 'name' },
    { header: 'Email', accessor: 'email' },
    { header: 'Address', accessor: 'address' },
    { header: 'Avg. Rating', accessor: 'averageRating' },
  ];

  return (
    <>
      <Header />
      <main className="container">
        <hgroup><h2>Admin Dashboard</h2><h3>System Overview</h3></hgroup>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        
        <motion.div
          className="grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <article><h4>Total Users</h4><p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.totalUsers}</p></article>
          <article><h4>Total Stores</h4><p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.totalStores}</p></article>
          <article><h4>Total Ratings</h4><p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.totalRatings}</p></article>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <hgroup><h3>User Management</h3></hgroup>
          <AddUserForm onUserAdded={fetchUsers} />
          <Table columns={userColumns} data={users} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <hgroup><h3>Store Management</h3></hgroup>
          <AddStoreForm onStoreAdded={fetchStores} />
          <Table columns={storeColumns} data={stores} />
        </motion.div>
      </main>
    </>
  );
};

export default AdminDashboard;