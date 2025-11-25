import React, { useState, useEffect } from 'react';
import apodService from '../services/api';
import ApodCard from '../components/ApodCard';
import ApodDetail from '../components/ApodDetail';
import Loading from '../components/Loading';

const Home = () => {
  const [apod, setApod] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedApod, setSelectedApod] = useState(null);

  useEffect(() => {
    fetchTodayApod();
  }, []);

  const fetchTodayApod = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apodService.getToday();
      setApod(data);
    } catch (err) {
      setError('Failed to load today\'s APOD. Please try again later.');
      console.error('Error fetching APOD:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading message="Loading today's Astronomy Picture..." />;
  }

  if (error) {
    return (
      <div style={styles.error}>
        <p style={styles.errorText}>{error}</p>
        <button className="btn" style={styles.retryButton} onClick={fetchTodayApod}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h2 style={styles.heroTitle}>Today's Astronomy Picture</h2>
        <p style={styles.heroSubtitle}>
          Discover the cosmos! Each day a different image or photograph of our fascinating universe is featured.
        </p>
      </div>

      {apod && (
        <div style={styles.cardContainer}>
          <ApodCard apod={apod} onClick={() => setSelectedApod(apod)} />
        </div>
      )}

      {selectedApod && (
        <ApodDetail apod={selectedApod} onClose={() => setSelectedApod(null)} />
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '2rem',
  },
  hero: {
    textAlign: 'center',
    marginBottom: '3rem',
    color: 'white',
  },
  heroTitle: {
    fontSize: '2.5rem',
    marginBottom: '1rem',
    fontWeight: 'bold',
  },
  heroSubtitle: {
    fontSize: '1.125rem',
    opacity: 0.9,
    maxWidth: '600px',
    margin: '0 auto',
    lineHeight: '1.6',
  },
  cardContainer: {
    display: 'flex',
    justifyContent: 'center',
  },
  error: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '400px',
    gap: '1.5rem',
  },
  errorText: {
    fontSize: '1.25rem',
    color: 'white',
    textAlign: 'center',
  },
  retryButton: {
    padding: '0.75rem 2rem',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
};

export default Home;