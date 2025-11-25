import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Calendar, Grid } from 'lucide-react';

const Header = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <h1 style={styles.title}>NASA APOD Explorer</h1>
        <nav style={styles.nav}>
          <Link 
            to="/" 
            style={{...styles.navLink, ...(isActive('/') ? styles.activeLink : {})}}
          >
            <Home size={20} />
            <span>Today</span>
          </Link>
          <Link 
            to="/date" 
            style={{...styles.navLink, ...(isActive('/date') ? styles.activeLink : {})}}
          >
            <Calendar size={20} />
            <span>Date</span>
          </Link>
          <Link 
            to="/gallery" 
            style={{...styles.navLink, ...(isActive('/gallery') ? styles.activeLink : {})}}
          >
            <Grid size={20} />
            <span>Gallery</span>
          </Link>
        </nav>
      </div>
    </header>
  );
};

const styles = {
  header: {
    backgroundColor: '#1a1a2e',
    color: 'white',
    padding: '1.5rem 0',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    marginBottom: '2rem',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  title: {
    margin: 0,
    fontSize: '1.8rem',
    fontWeight: 'bold',
  },
  nav: {
    display: 'flex',
    gap: '1.5rem',
  },
  navLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: 'white',
    textDecoration: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '8px',
    transition: 'background-color 0.3s',
    backgroundColor: 'transparent',
  },
  activeLink: {
    backgroundColor: '#16213e',
  },
};

export default Header;