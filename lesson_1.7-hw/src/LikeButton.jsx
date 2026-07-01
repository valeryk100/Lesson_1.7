import React, { useState } from 'react';

export default function LikeButton() {

  const [likes, setLikes] = useState(0);
  const handleLikeClick = () => setLikes(likes + 1);
  
  /*
  const handleLikeClick = () => {
    setLikes(likes + 1);
  };
*/

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px' }}>
      
      {}
      <button onClick={handleLikeClick} 
        style={{
          padding: '10px 15px',
          fontSize: '16px',
          cursor: 'pointer',
          borderRadius: '5px',
          border: '1px solid #ccc',
          backgroundColor: '#f9f9f9'
        }}
      >
        ❤️ לייק
      </button>

      {}
      <span style={{ fontSize: '18px', fontWeight: 'bold' }}>
        {likes} {likes === 1 ? 'לייק' : 'לייקים'}
      </span>

    </div>
  );
}
