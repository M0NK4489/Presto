import React, { useState } from 'react';
import MovableResizable from './MovableResizable';
import DeleteElementModal from './DeleteElementModal';
import TextBoxModal from './TextboxModal';

const TextBox = ({ id, text, initialSize, initialPosition, fontSize, fontColour, fontFamily, store, setStore, slideNumber, isPreview }) => {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isTextBoxModalOpen, setIsTextBoxModalOpen] = useState(false);

  // Prepare to pass current state as initial values to the modal
  const currentTextProps = {
    text: text,
    fontSize: fontSize,
    color: fontColour,
    width: initialSize.width,
    height: initialSize.height,
    fontFamily: fontFamily
  };

  const handleDoubleClick = (event) => {
    event.stopPropagation();
    setIsTextBoxModalOpen(true);
  };

  const handleEditTextBox = (editedTextboxDetails) => {
    console.log(editedTextboxDetails);
    console.log('edited');
  }

  // Handler for right-click
  const handleRightClick = () => {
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
          width: `${initialSize.width}%`,
          height: `${initialSize.height}%`,
          overflow: 'hidden',
          position: 'absolute',
          left: `${initialPosition.x}px`,
          top: `${initialPosition.y}px`,
        }}
        >
        <p style={{
          margin: 0,
          fontSize: `${fontSize}px`,
          color: fontColour
        }}>
          {text}
        </p>
        </div>
        )
      : (
        <MovableResizable elementId={id} initialSize={initialSize} initialPosition={initialPosition} store={store} setStore={setStore} slideNumber={slideNumber}>
          <div style={{ width: '100%', height: '100%', overflow: 'hidden' }} onContextMenu={handleRightClick} onDoubleClick={handleDoubleClick}>
            <p style={{ margin: 0, fontSize: `${fontSize}px`, color: fontColour }}>
                {text}
            </p>
          </div>
          <DeleteElementModal
            isOpen={isDeleteModalOpen}
            onClose={handleCloseDeleteModal}
            onConfirm={handleDelete}
          />
          <TextBoxModal
          isOpen={isTextBoxModalOpen}
          onClose={() => setIsTextBoxModalOpen(false)}
          onSave={handleEditTextBox}
          initialValues={currentTextProps}
        />
        </MovableResizable>
        )}
    </>
  );
};

export default TextBox;
