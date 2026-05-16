import React, { useState, useEffect } from 'react';

const TextBoxModal = ({ isOpen, onClose, onSave, initialValues }) => {
  console.log(initialValues);
  const [formData, setFormData] = useState({
    text: '',
    fontSize: 1.0,
    color: '#000000',
    width: 200,
    height: 100,
    fontFamily: 'Arial'
  });

  useEffect(() => {
    if (isOpen) {
      setFormData({
        text: initialValues.text,
        fontSize: initialValues.fontSize,
        color: initialValues.color,
        width: initialValues.width,
        height: initialValues.height,
        fontFamily: initialValues.fontFamily
      });
    }
  }, [isOpen, initialValues]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    console.log(`Attempting to update: ${name} with value: ${value}`);
    setFormData(prev => {
      const newFormData = { ...prev, [name]: value };
      console.log('New form data:', newFormData);
      return newFormData;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitting', formData);
    onSave(formData);
    onClose();
  };

  const handleClose = () => {
    onClose();
  }

  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0, 0, 0, 0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
      <div style={{ position: 'relative', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)', backgroundColor: 'white', width: '50%', maxWidth: '600px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h2 style={{ textAlign: 'center', color: '#007bff', width: '100%' }}>Add/Edit Text Box</h2>
        <form style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }} onSubmit={handleSubmit}>
          <label style={{ width: '100%', marginBottom: '10px' }}>
            Text:
            <input type="text" name="text" value={formData.text} onChange={handleInputChange} style={{ width: '100%', padding: '10px' }} />
          </label>
          <label style={{ width: '100%', marginBottom: '10px' }}>
            Font Size (em):
            <input type="number" name="fontSize" step="0.1" value={formData.fontSize} onChange={handleInputChange} style={{ height: '35px', width: '100%', padding: '10px' }} />
          </label>
          <label style={{ width: '100%', marginBottom: '10px' }}>
            Color:
            <input type="color" name="color" value={formData.color} onChange={handleInputChange} style={{ width: '50px' }} />
          </label>
          <label style={{ width: '100%', marginBottom: '10px' }}>
            Font Family:
            <select name="fontFamily" value={formData.fontFamily} onChange={handleInputChange} style={{ width: '100%', padding: '10px' }}>
              <option value="Arial">Arial</option>
              <option value="Verdana">Verdana</option>
              <option value="Helvetica">Helvetica</option>
              <option value="Times New Roman">Times New Roman</option>
              <option value="Courier New">Courier New</option>
              <option value="Lucida Console">Lucida Console</option>
              <option value="Tahoma">Tahoma</option>
              <option value="Georgia">Georgia</option>
            </select>
          </label>
          <label style={{ width: '100%', marginBottom: '10px' }}>
            Width:
            <input type="number" name="width" value={formData.width} onChange={handleInputChange} style={{ width: '100%', padding: '10px' }} />
          </label>
          <label style={{ width: '100%', marginBottom: '10px' }}>
            Height:
            <input type="number" name="height" value={formData.height} onChange={handleInputChange} style={{ width: '100%', padding: '10px' }} />
          </label>
          <div style={{ width: '100%', display: 'flex', justifyContent: 'space-evenly', marginTop: '20px' }}>
            <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
              Save Text Box
            </button>
            <button onClick={handleClose} style={{ padding: '10px 20px', backgroundColor: 'gray', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TextBoxModal;
