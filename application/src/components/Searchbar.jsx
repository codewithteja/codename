// Searchbar.jsx
import React from 'react';

const Searchbar = ({ value, onChange, placeholder = "Search..." }) => {
  return (
    <input
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      style={styles.input}
    />
  );
};

const styles = {
  input: {
    padding: '8px 12px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    fontSize: '16px',
    width: '100%',
    maxWidth: '300px',
  },
};

export default Searchbar;
