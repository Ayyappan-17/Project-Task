import React, { useState } from 'react';
import { format, subDays } from 'date-fns';
import apodService from '../services/api';
import Gallery from '../components/Gallery';
import ApodDetail from '../components/ApodDetail';
import Loading from '../components/Loading';
import { Calendar } from 'lucide-react';

const GalleryView = () => {
  const [apods, setApods] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedApod, setSelectedApod] = useState(null);
  const [startDate, setStartDate] = useState(format(subDays(new Date(), 9), 'yyyy-MM-dd'));
  const [endDate, setEndDate] = useState(format(new Date(), 'yyyy-MM-dd'));

  const maxDate = format(new Date(), 'yyyy-MM-dd');
  const minDate = '1995-06-16';

  const handleFetchGallery = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      setError(null);
      setApods([]);
      const data = await apodService.getRange(startDate, endDate);
      
      // API might return single object or array
      const apodArray = Array.isArray(data) ? data : [data];
      setApods(apodArray.reverse()); // Show most recent first
    } catch (err) {
      setError('Failed to load gallery. Please try again.');
      console.error('Error fetching gallery:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadRecentWeek = () => {
    const end = format(new Date(), 'yyyy-MM-dd');
    const start = format(subDays(new Date(), 6), 'yyyy-MM-dd');
    setStartDate(start);
    setEndDate(end);
  };

  const loadRecentMonth = () => {
    const end = format(new Date(), 'yyyy-MM-dd');
    const start = format(subDays(new Date(), 29), 'yyyy-MM-dd');
    setStartDate(start);
    setEndDate(end);
  };

  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h2 style={styles.heroTitle}>APOD Gallery</h2>
        <p style={styles.heroSubtitle}>
          Browse multiple Astronomy Pictures across a date range
        </p>
      </div>

      <div style={styles.controlPanel}>
        <form onSubmit={handleFetchGallery} style={styles.form}>
          <div style={styles.dateInputs}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Start Date</label>
              <div style={styles.dateField}>
                <Calendar size={20} style={styles.icon} />
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  min={minDate}
                  max={endDate}
                  style={styles.input}
                  required
                />
              </div>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>End Date</label>
              <div style={styles.dateField}>
                <Calendar size={20} style={styles.icon} />
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  min={startDate}
                  max={maxDate}
                  style={styles.input}
                  required
                />
              </div>
            </div>
          </div>

          <button type="submit" className="btn" style={styles.submitButton}>
            Load Gallery
          </button>
        </form>

        <div style={styles.quickActions}>
          <p style={styles.quickLabel}>Quick Load:</p>
          <button className="btn" style={styles.quickButton} onClick={loadRecentWeek}>
            Last 7 Days
          </button>
          <button className="btn" style={styles.quickButton} onClick={loadRecentMonth}>
            Last 30 Days
          </button>
        </div>
      </div>

      {loading && <Loading message="Loading gallery..." />}

      {error && (
        <div style={styles.error}>
          <p style={styles.errorText}>{error}</p>
        </div>
      )}

      {!loading && apods.length > 0 && (
        <Gallery apods={apods} onCardClick={setSelectedApod} />
      )}

      {selectedApod && (
        <ApodDetail apod={selectedApod} onClose={() => setSelectedApod(null)} />
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem',
    maxWidth: '1400px',
    margin: '0 auto',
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
  controlPanel: {
    backgroundColor: 'white',
    borderRadius: '16px',
    padding: '2rem',
    marginBottom: '3rem',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  },
  form: {
    marginBottom: '1.5rem',
  },
  dateInputs: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
    marginBottom: '1.5rem',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  label: {
    fontSize: '0.875rem',
    fontWeight: '600',
    color: '#333',
  },
  dateField: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.75rem',
    backgroundColor: '#f8f9fa',
    borderRadius: '12px',
    border: '2px solid #e9ecef',
  },
  icon: {
    color: '#667eea',
    flexShrink: 0,
  },
  input: {
    flex: 1,
    border: 'none',
    backgroundColor: 'transparent',
    fontSize: '1rem',
    outline: 'none',
    fontFamily: 'inherit',
  },
  submitButton: {
    width: '100%',
    padding: '1rem',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  quickActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    paddingTop: '1.5rem',
    borderTop: '1px solid #e9ecef',
    flexWrap: 'wrap',
  },
  quickLabel: {
    fontSize: '0.875rem',
    fontWeight: '600',
    color: '#666',
  },
  quickButton: {
    padding: '0.5rem 1.25rem',
    backgroundColor: '#f8f9fa',
    color: '#667eea',
    border: '2px solid #667eea',
    borderRadius: '8px',
    fontSize: '0.875rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  error: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '2rem',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '12px',
    marginBottom: '2rem',
  },
  errorText: {
    fontSize: '1.125rem',
    color: 'white',
    textAlign: 'center',
  },
};

export default GalleryView;