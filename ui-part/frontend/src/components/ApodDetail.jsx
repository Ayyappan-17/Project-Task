import React from 'react';
import { format } from 'date-fns';
import { X } from 'lucide-react';

const ApodDetail = ({ apod, onClose }) => {
  const formatDate = (dateString) => {
    return format(new Date(dateString), 'MMMM dd, yyyy');
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button style={styles.closeButton} onClick={onClose}>
          <X size={24} />
        </button>
        
        <div style={styles.content}>
          <div style={styles.mediaContainer}>
            {apod.media_type === 'image' ? (
              <img 
                src={apod.hdurl || apod.url} 
                alt={apod.title}
                style={styles.image}
              />
            ) : (
              <iframe
                src={apod.url}
                style={styles.video}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>
          
          <div style={styles.info}>
            <h2 style={styles.title}>{apod.title}</h2>
            <p style={styles.date}>{formatDate(apod.date)}</p>
            
            {apod.copyright && (
              <p style={styles.copyright}>© {apod.copyright}</p>
            )}
            
            <div style={styles.explanation}>
              <h3 style={styles.explanationTitle}>Explanation</h3>
              <p style={styles.explanationText}>{apod.explanation}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: '2rem',
  },
  modal: {
    backgroundColor: 'white',
    borderRadius: '16px',
    maxWidth: '1100px',
    width: '100%',
    maxHeight: '90vh',
    overflow: 'auto',
    position: 'relative',
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
  },
  closeButton: {
    position: 'absolute',
    top: '1rem',
    right: '1rem',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    border: 'none',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    zIndex: 10,
    transition: 'background-color 0.3s',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
  },
  mediaContainer: {
    width: '100%',
    backgroundColor: '#000',
  },
  image: {
    width: '100%',
    height: 'auto',
    display: 'block',
  },
  video: {
    width: '100%',
    height: '500px',
  },
  info: {
    padding: '2rem',
  },
  title: {
    fontSize: '2rem',
    marginBottom: '0.5rem',
    color: '#1a1a2e',
  },
  date: {
    fontSize: '1rem',
    color: '#666',
    marginBottom: '0.5rem',
  },
  copyright: {
    fontSize: '0.9rem',
    color: '#999',
    fontStyle: 'italic',
    marginBottom: '1.5rem',
  },
  explanation: {
    marginTop: '1.5rem',
  },
  explanationTitle: {
    fontSize: '1.25rem',
    marginBottom: '1rem',
    color: '#1a1a2e',
  },
  explanationText: {
    fontSize: '1rem',
    lineHeight: '1.7',
    color: '#444',
  },
};

export default ApodDetail;