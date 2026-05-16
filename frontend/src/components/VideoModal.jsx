import React, { useState } from 'react';

const VideoModal = ({ isOpen, onClose, onSave }) => {
  const [videoUrl, setVideoUrl] = useState('');
  const [isAutoPlay, setAutoPlay] = useState(false);
  const [width, setWidth] = useState(320);
  const [height, setHeight] = useState(180);

  const resetForm = () => {
    setVideoUrl('');
    setAutoPlay(false);
    setWidth(320);
    setHeight(180);
  };

  const handleSubmit = () => {
    onSave({
      videoUrl,
      isAutoPlay,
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
        position: 'relative',
        padding: '30px',
        borderRadius: '8px',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
        backgroundColor: 'white',
        width: '50%',
        maxWidth: '600px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        <h2 style={{ textAlign: 'center', color: '#007bff', width: '100%' }}>Add/Edit Video</h2>
        <form style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <label>
          Video URL:
          <input type="url" value={videoUrl} onChange={e => setVideoUrl(e.target.value)} required />
        </label>
        <label>
          Autoplay:
          <input type="checkbox" checked={isAutoPlay} onChange={() => setAutoPlay(!isAutoPlay)} />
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
              Save Video Box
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

export default VideoModal;
