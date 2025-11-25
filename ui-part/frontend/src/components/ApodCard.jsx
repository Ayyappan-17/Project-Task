import React from 'react';
import { format } from 'date-fns';

const ApodCard = ({ apod, onClick }) => {
  const formatDate = (dateString) => {
    return format(new Date(dateString), 'MMMM dd, yyyy');
  };

  return (
    <div className="apod-card" style={styles.card} onClick={onClick}>
      <div style={styles.imageContainer}>
        {apod.media_type === 'image' ? (
          <img 
            src={apod.url} 
            alt={apod.title}
            style={styles.image}
          />
        ) : (
          <div style={styles.videoPlaceholder}>
            <span>🎥 Video</span>
          </div>
        )}
      </div>
      <div style={styles.content}>
        <h3 style={styles.title}>{apod.title}</h3>
        <p style={styles.date}>{formatDate(apod.date)}</p>
        {apod.copyright && (
          <p style={styles.copyright}>© {apod.copyright}</p>
        )}
      </div>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: 'white',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    cursor: 'pointer',
  },
  imageContainer: {
    width: '100%',
    height: '250px',
    overflow: 'hidden',
    backgroundColor: '#f0f0f0',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  videoPlaceholder: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '2rem',
    backgroundColor: '#e0e0e0',
  },
  content: {
    padding: '1.5rem',
  },
  title: {
    margin: '0 0 0.5rem 0',
    fontSize: '1.25rem',
    color: '#1a1a2e',
  },
  date: {
    margin: '0.5rem 0',
    fontSize: '0.9rem',
    color: '#666',
  },
  copyright: {
    margin: '0.5rem 0 0 0',
    fontSize: '0.85rem',
    color: '#999',
    fontStyle: 'italic',
  },
};

export default ApodCard;