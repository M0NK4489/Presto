import React, { useState } from 'react';

const CodeModal = ({ isOpen, onClose, onSave }) => {
  const [code, setCode] = useState('');
  const [width, setWidth] = useState(200);
  const [height, setHeight] = useState(100);
  const [fontSize, setFontSize] = useState(1.0);

  const resetForm = () => {
    setCode('');
    setWidth(200);
    setHeight(100);
    setFontSize(1.0);
  };

  const handleSubmit = () => {
    onSave({ code, width, height, fontSize });
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100
    }}>
      <div style={{
        padding: '30px',
        borderRadius: '8px',
        backgroundColor: 'white',
        width: '50%',
        display: 'flex',
        flexDirection: 'column',
      }}>
        <label>
          Code:
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            style={{ width: '100%', height: '200px', marginBottom: '10px' }}
          />
        </label>
        <label>
          Width (px):
          <input
            type="number"
            value={width}
            onChange={(e) => setWidth(e.target.value)}
            style={{ width: '100%', marginBottom: '10px' }}
          />
        </label>
        <label>
          Height (px):
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            style={{ width: '100%', marginBottom: '10px' }}
          />
        </label>
        <label>
          Font Size (em):
          <input
            type="number"
            step="0.1"
            value={fontSize}
            onChange={(e) => setFontSize(e.target.value)}
            style={{ width: '100%', marginBottom: '10px' }}
          />
        </label>
        <button onClick={handleSubmit}>Save Code</button>
        <button onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
};

export default CodeModal;
