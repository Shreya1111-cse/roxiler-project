import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import ownerService from '../services/ownerService';

const OwnerDashboard = () => {
  const [data, setData] = useState({ stores: [] });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await ownerService.getDashboardData();
        setData(response.data);
      } catch (err) {
        setError('Failed to fetch dashboard data.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (isLoading) {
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
        <h2>Store Owner Dashboard</h2>
        <p>A summary of the stores assigned to you.</p>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        
        {data.stores.length > 0 ? (
          data.stores.map(storeData => (
            <article key={storeData.storeId}>
              <hgroup>
                <h3>{storeData.storeName}</h3>
                <h4>
                  Overall Rating: {Number(storeData.averageRating).toFixed(1)} ★ 
                  ({storeData.totalRatings} ratings)
                </h4>
              </hgroup>
              <h5>Users Who Rated This Store:</h5>
              {storeData.usersWhoRated.length > 0 ? (
                <figure>
                  <table role="grid">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Rating Given</th>
                      </tr>
                    </thead>
                    <tbody>
                      {storeData.usersWhoRated.map((rater, index) => (
                        <tr key={index}>
                          <td>{rater.name}</td>
                          <td>{rater.email}</td>
                          <td>{rater.rating_value} ★</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </figure>
              ) : (
                <p>No users have rated this store yet.</p>
              )}
            </article>
          ))
        ) : !error && (
          <p>You have not been assigned to any stores yet.</p>
        )}
      </main>
    </>
  );
};

export default OwnerDashboard;