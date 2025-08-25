import React, { useState, useEffect } from 'react'; // <-- CORRECTED LINE
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import storeService from '../services/storeService';
import './StarRating.css';
import { motion } from 'framer-motion';

// Updated StarRating component with hover animation
const StarRating = ({ rating, onRating }) => {
  return (
    <div className="star-rating">
      {[...Array(5)].map((star, index) => {
        index += 1;
        return (
          <motion.button
            type="button"
            key={index}
            className={index <= rating ? "on" : "off"}
            onClick={() => onRating(index)}
            whileHover={{ scale: 1.2, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
          >
            <span className="star">&#9733;</span>
          </motion.button>
        );
      })}
    </div>
  );
};

const StoreDetailsPage = () => {
  const { id } = useParams();
  const [store, setStore] = useState(null);
  const [userRating, setUserRating] = useState(0);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStore = async () => {
      try {
        const response = await storeService.getStoreById(id);
        setStore(response.data);
        setUserRating(response.data.userRating || 0);
      } catch (err) {
        setError('Failed to fetch store details.');
      }
    };
    fetchStore();
  }, [id]);

  const handleRating = async (rate) => {
    try {
      await storeService.submitRating(id, rate);
      setUserRating(rate);
      setMessage('Thank you for your rating!');
    } catch (err) {
      setMessage('Failed to submit rating.');
    }
  };

  if (error) {
    return (
      <>
        <Header />
        <main className="container"><p style={{ color: 'red' }}>{error}</p></main>
      </>
    );
  }

  if (!store) {
    return (
      <>
        <Header />
        <main className="container"><progress></progress></main>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="container">
        <Link to="/">&larr; Back to all stores</Link>
        <motion.article
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <hgroup>
            <h2>{store.name}</h2>
            <h3>Overall Rating: {Number(store.averageRating).toFixed(1)} ★</h3>
          </hgroup>
          <p>{store.address}</p>
          <footer>
            <h4>Your Rating</h4>
            <StarRating rating={userRating} onRating={handleRating} />
            {message && <p>{message}</p>}
          </footer>
        </motion.article>
      </main>
    </>
  );
};

export default StoreDetailsPage;