import React from 'react';

const DeleteElementModal = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div style={modalStyle.overlay}>
      <div style={modalStyle.content}>
        <h2>Delete Element</h2>
          <p>Are you sure you want to delete this element?</p>
            <button onClick={onConfirm} style={modalStyle.button}>Delete</button>
            <button onClick={onClose} style={modalStyle.button}>Cancel</button>
      </div>
    </div>
  );
}

// Styles for the modal
const modalStyle = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  content: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '5px',
    width: '400px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
  },
  button: {
    margin: '10px',
    padding: '10px 20px',
    cursor: 'pointer',
  }
};

export default DeleteElementModal;
