import React, { useState } from 'react';

export default function CharacterCounter() {
    const [text, setText] = useState('');
    const charCount = text.length;

    return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', padding: '20px' }}>
      
      {}
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)} 
        placeholder="כתוב משהו..."
        rows="6"
        style={{
          width: '100%',
          maxWidth: '400px',
          padding: '10px',
          fontSize: '16px',
          borderRadius: '6px',
          border: charCount > 100 ? '2px solid red' : '1px solid #ccc', 
          outline: 'none',
          direction: 'rtl'
        }}
      />

      {}
      <div style={{ width: '100%', maxWidth: '400px', textAlign: 'right', fontSize: '14px' }}>
        
        {}
        {charCount === 0 && (
          <p style={{ color: '#888', fontStyle: 'italic' }}>התחל להקליד...</p>
        )}

        {}
        {charCount > 0 && (
          <p style={{ fontWeight: 'bold' }}>
            מספר תווים: <span style={{ color: charCount > 100 ? 'red' : 'white' }}>{charCount}</span>
          </p>
        )}

        {}
        {charCount > 100 && (
          <p style={{ color: 'red', fontWeight: 'bold', marginTop: '5px' }}>
            ⚠️ אזהרה: עברת את הגבול של 100 תווים!
          </p>
        )}

      </div>
    </div>
  );

}
