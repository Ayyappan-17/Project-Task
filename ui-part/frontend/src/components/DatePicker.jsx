import React, { useState } from 'react';
import { format } from 'date-fns';
import { Calendar, Search } from 'lucide-react';

const DatePicker = ({ onDateSelect }) => {
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  
  const maxDate = format(new Date(), 'yyyy-MM-dd');
  const minDate = '1995-06-16'; // APOD started on June 16, 1995

  const handleSubmit = (e) => {
    e.preventDefault();
    onDateSelect(selectedDate);
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.inputGroup}>
          <Calendar size={24} style={styles.icon} />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            min={minDate}
            max={maxDate}
            style={styles.input}
            required
          />
        </div>
        <button type="submit" className="btn" style={styles.button}>
          <Search size={20} />
          <span>View APOD</span>
        </button>
      </form>
      <p style={styles.hint}>
        Select any date from June 16, 1995 to today
      </p>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: 'white',
    borderRadius: '16px',
    padding: '2rem',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    maxWidth: '500px',
    margin: '0 auto',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  inputGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '1rem',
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
  button: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    padding: '1rem 2rem',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    outline: 'none',
  },
  hint: {
    marginTop: '1rem',
    fontSize: '0.875rem',
    color: '#666',
    textAlign: 'center',
  },
};

export default DatePicker;