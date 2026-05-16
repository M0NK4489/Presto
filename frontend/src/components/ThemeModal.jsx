import React, { useEffect, useState } from 'react';

const ThemeModal = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    color: '#ffffff',
    gradient1: '#000000',
    gradient2: '#ffffff',
    gradientDirection: 'to right',
    allSlides: false,
    currentSlide: true,
    isGradient: false
  })

  useEffect(() => {
    if (isOpen) {
      setFormData({
        color: '#ffffff',
        gradient1: '#000000',
        gradient2: '#ffffff',
        gradientDirection: 'to right',
        allSlides: false,
        currentSlide: true,
        isGradient: false
      });
    }
  }, [isOpen])

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
      ...(name === 'gradient1' || name === 'gradient2' ? { gradient: `${prev.gradient1}, ${prev.gradient2}` } : {})
    }));
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
    console.log(formData)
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
            Background Color:
            <input type="color" name="color" value={formData.color} onChange={handleInputChange} style={{ width: '50px' }} />
          </label>
          <label style={{ width: '100%', marginBottom: '10px' }}>
            Gradient Color 1:
            <input type="color" name="gradient1" value={formData.gradient1} onChange={handleInputChange} style={{ width: '50px' }} />
          </label>
          <label style={{ width: '100%', marginBottom: '10px' }}>
            Gradient Color 2:
            <input type="color" name="gradient2" value={formData.gradient2} onChange={handleInputChange} style={{ width: '50px' }} />
          </label>
          <label style={{ width: '100%', marginBottom: '10px' }}>
            Gradient Direction:
            <select name="gradientDirection" value={formData.gradientDirection} onChange={handleInputChange}>
              <option value="to right">Left to Right</option>
              <option value="to bottom">Top to Bottom</option>
            </select>
          </label>
          <div style={{ width: '100%', marginBottom: '10px' }}>
            <label>
              <input type="checkbox" name="currentSlide" checked={formData.currentSlide} onChange={handleInputChange} />
              Apply to current slide
            </label>
            <label>
              <input type="checkbox" name="allSlides" checked={formData.allSlides} onChange={handleInputChange} />
              Apply to all slides
            </label>
            <label>
              <input type="checkbox" name="isGradient" checked={formData.isGradient} onChange={handleInputChange} />
              Use Gradient
            </label>
          </div>
          <div style={{ width: '100%', display: 'flex', justifyContent: 'space-evenly', marginTop: '20px' }}>
            <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
              Save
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

export default ThemeModal;
