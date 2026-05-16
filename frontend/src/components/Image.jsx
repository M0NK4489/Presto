import React, { useState } from 'react';
import MovableResizable from './MovableResizable'
import DeleteElementModal from './DeleteElementModal';

const Image = ({ id, image, description, initialSize, initialPosition, store, setStore, slideNumber, isPreview }) => {
  // State to control visibility of the delete modal
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  console.log(image)
  console.log(initialPosition);

  // Handler for right-click
  const handleRightClick = (event) => {
    event.preventDefault(); // Prevent the default context menu
    setIsDeleteModalOpen(true); // Open the delete modal
    console.log('RIGHT CLICKED!');
  };

  // Function to close the modal
  const handleCloseDeleteModal = () => {
    console.log('close')
    setIsDeleteModalOpen(false);
  };
  const handleDelete = () => {
    const updatedSlides = store.presentations.map(presentation => {
      return {
        ...presentation,
        slides: presentation.slides.map((slide, idx) => {
          if (idx === slideNumber) {
            // Filter out the textBox by id
            return slide.filter(component => component.id !== id);
          }
          return slide;
        })
      };
    });
    setStore({ ...store, presentations: updatedSlides });
    handleCloseDeleteModal(); // Close modal after deletion
  };

  return (
    <>
    {isPreview
      ? (
        <div
        style={{
          width: `${initialSize.width}px`,
          height: `${initialSize.height}px`,
          overflow: 'hidden',
          position: 'absolute',
          left: `${initialPosition.x}px`,
          top: `${initialPosition.y}px`,
        }}
        >
          <img src={image} alt={description} onError={(e) => { e.target.src = 'path_to_default_image.png'; }} style={{ width: '100%', height: '100%' }} />
        </div>
        )
      : (
        <MovableResizable elementId={id} initialSize={initialSize} initialPosition={initialPosition} store={store} setStore={setStore} slideNumber={slideNumber}>
            <div style={{ width: '100%', height: '100%', overflow: 'hidden', border: '1px solid #ccc' }} onContextMenu={handleRightClick}>
                <img src={image} alt={description} onError={(e) => { e.target.src = 'path_to_default_image.png'; }} style={{ width: '100%', height: '100%' }} />
            </div>
            <DeleteElementModal
              isOpen={isDeleteModalOpen}
              onClose={handleCloseDeleteModal}
              onConfirm={handleDelete}
            />
        </MovableResizable>
        )}
    </>
  );
};

export default Image;
