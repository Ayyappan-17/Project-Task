import React, { useState } from 'react';
import apodService from '../services/api';
import DatePicker from '../components/DatePicker';
import ApodCard from '../components/ApodCard';
import ApodDetail from '../components/ApodDetail';
import Loading from '../components/Loading';

const DateView = () => {
  const [apod, setApod] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedApod, setSelectedApod] = useState(null);

  const handleDateSelect = async (date) => {
    try {
      setLoading(true);
      setError(null);
      setApod(null);
      const data = await apodService.getByDate(date);
      setApod(data);
    } catch (err) {
      setError('Failed to load APOD for this date. Please try again.');
      console.error('Error fetching APOD:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h2 style={styles.heroTitle}>Explore by Date</h2>
        <p style={styles.heroSubtitle}>
          Travel back in time and view any Astronomy Picture of the Day
        </p>
      </div>

      <DatePicker onDateSelect={handleDateSelect} />

      {loading && <Loading message="Loading APOD..." />}

      {error && (
        <div style={styles.error}>
          <p style={styles.errorText}>{error}</p>
        </div>
      )}

      {apod && !loading && (
        <div style={styles.resultContainer}>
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
    margin: '0 auto 2rem',
    lineHeight: '1.6',
  },
  resultContainer: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '3rem',
  },
  error: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '2rem',
    padding: '1.5rem',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '12px',
  },
  errorText: {
    fontSize: '1.125rem',
    color: 'white',
    textAlign: 'center',
  },
};

export default DateView;