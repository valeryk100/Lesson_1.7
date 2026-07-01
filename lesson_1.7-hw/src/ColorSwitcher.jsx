import React, { useState } from 'react';

export default function ColorSwitcher() {
  const colors = ['red', 'green', 'blue'];

  const colorNamesHebrew = {
    red: 'אדום',
    green: 'ירוק',
    blue: 'כחול'
  };
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNextColor = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % colors.length);
  };

  const currentColor = colors[currentIndex];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px', padding: '20px' }}>
      
      {}
      <div 
        style={{
          width: '150px',
          height: '150px',
          backgroundColor: currentColor, 
          borderRadius: '12px',
          border: '2px solid #333',
          transition: 'background-color 0.3s ease' 
        }}
      />

      {}
      <p style={{ fontSize: '18px', fontWeight: 'bold' }}>
        הצבע הנוכחי: <span style={{ color: currentColor }}>{colorNamesHebrew[currentColor]}</span>
      </p>

      {}
      <button 
        onClick={handleNextColor}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          cursor: 'pointer',
          borderRadius: '5px',
          border: '1px solid #ccc',
          backgroundColor: '#030000',
          fontWeight: 'bold'
        }}
      >
        החלף צבע 🔄
      </button>

    </div>
  );
}
