import React from 'react';
import ApodCard from './ApodCard';

const Gallery = ({ apods, onCardClick }) => {
  if (!apods || apods.length === 0) {
    return (
      <div style={styles.empty}>
        <p style={styles.emptyText}>No images to display</p>
      </div>
    );
  }

  return (
    <div style={styles.gallery}>
      {apods.map((apod) => (
        <ApodCard 
          key={apod.date} 
          apod={apod} 
          onClick={() => onCardClick(apod)}
        />
      ))}
    </div>
  );
};

const styles = {
  gallery: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '2rem',
    padding: '1rem',
    maxWidth: '1400px',
    margin: '0 auto',
  },
  empty: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '400px',
    backgroundColor: 'white',
    borderRadius: '16px',
    margin: '2rem',
  },
  emptyText: {
    fontSize: '1.25rem',
    color: '#999',
  },
};

export default Gallery;