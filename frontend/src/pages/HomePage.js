import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import storeService from '../services/storeService';
import { motion } from 'framer-motion'; // 1. Import motion

const HomePage = () => {
  const [stores, setStores] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const response = await storeService.getAllStores();
        setStores(response.data);
      } catch (err) {
        setError('Failed to fetch stores.');
        console.error(err);
      }
    };
    fetchStores();
  }, []);

  // Animation variants for the container and items
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1, // This makes each child animate one after the other
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <>
      <Header />
      <main className="container">
        <hgroup>
          <h2>Welcome to Store Rater</h2>
          <h3>Find and rate local stores</h3>
        </hgroup>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        
        {/* 2. Wrap the grid in a motion.div and apply the variants */}
        <motion.div 
          className="grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {stores.length > 0 ? (
            stores.map(store => (
              // 3. Change <article> to <motion.article> and apply item variant
              <motion.article key={store.id} variants={itemVariants}>
                <hgroup>
                  <h4>{store.name}</h4>
                  <h5>Avg. Rating: {Number(store.averageRating || 0).toFixed(1)} ★</h5>
                </hgroup>
                <p>{store.address}</p>
                <footer>
                  <Link to={`/stores/${store.id}`} role="button" className="outline">
                    View & Rate
                  </Link>
                </footer>
              </motion.article>
            ))
          ) : (
            <p>No stores found. An admin needs to add some!</p>
          )}
        </motion.div>
      </main>
    </>
  );
};

export default HomePage;