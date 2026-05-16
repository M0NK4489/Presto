import React, { useState } from 'react';

const ImageModal = ({ isOpen, onClose, onSave }) => {
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [description, setDescription] = useState('');
  const [width, setWidth] = useState(100);
  const [height, setHeight] = useState(100);

  // Reset form state to initial values
  const resetForm = () => {
    setDescription('');
    setWidth(100);
    setHeight(100);
    setImage(null);
    setImagePreview(null);
  };

  const handleSubmit = () => {
    onSave({
      image,
      description,
      width,
      height
    });
    resetForm();
    onClose();
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  const handleImageChange = (e) => {
    if (e.target && e.target.files[0]) {
      const selectedFile = e.target.files[0]
      const url = URL.createObjectURL(selectedFile);
      setImage(url);

      const reader = new FileReader();
      reader.onload = (loadEvent) => {
        setImagePreview(loadEvent.target.result);
      }
      reader.readAsDataURL(selectedFile);
    }
  }

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0, 0, 0, 0.5)', // Grey backdrop
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100
    }}>
      <div style={{
        position: 'relative',
        padding: '30px',
        borderRadius: '8px', // Rounded corners
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)', // Subtle shadow
        backgroundColor: 'white', // Modal background
        width: '50%', // Responsive width
        maxWidth: '600px', // Maximum width
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center', // Center align the content
      }}>
        <h2 style={{ textAlign: 'center', color: '#007bff', width: '100%' }}>Add/Edit Image</h2>
        <form style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <input
            type="file"
            onChange={handleImageChange}
            accept="image/*" // Accepts only image files
          />
          {/* Optional: Display Image Preview */}
          {imagePreview && (
            <img src={imagePreview} alt="Preview" style={{ maxWidth: '100%', maxHeight: '300px', marginTop: '20px' }} />
          )}
          <label style={{ width: '100%', marginBottom: '10px' }}>
            Description:
            <input type="text" value={description} onChange={e => setDescription(e.target.value)} style={{ width: '100%', padding: '10px' }} />
          </label>
          <label style={{ width: '100%', marginBottom: '10px' }}>
            Width:
            <input type="number" value={width} onChange={e => setWidth(e.target.value)} style={{ width: '100%', padding: '10px' }} />
          </label>
          <label style={{ width: '100%', marginBottom: '10px' }}>
            Height:
            <input type="number" value={height} onChange={e => setHeight(e.target.value)} style={{ width: '100%', padding: '10px' }} />
          </label>
          <div style={{ width: '100%', display: 'flex', justifyContent: 'space-evenly', marginTop: '20px' }}>
            <button onClick={handleSubmit} style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
              Save Image Box
            </button>
            <button onClick={handleClose} style={{ padding: '10px 20px', backgroundColor: 'gray', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ImageModal;
