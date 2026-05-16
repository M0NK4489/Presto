import React, { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';
import MovableResizable from './MovableResizable';
import DeleteElementModal from './DeleteElementModal';

const Code = ({ id, code, fontSize, initialSize, initialPosition, store, setStore, slideNumber, isPreview }) => {
  // Calculate the font size in pixels for consistency in display
  const computedFontSize = `${fontSize}em`;
  // State to control visibility of the delete modal
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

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
    <MovableResizable elementId={id} initialSize={initialSize} initialPosition={initialPosition} store={store} setStore={setStore} slideNumber={slideNumber}>
      <SyntaxHighlighter
          style={tomorrow} // Using 'tomorrow' theme, but you can choose any other available theme
          customStyle={{ fontSize: computedFontSize }}
          showLineNumbers={true}
          onContextMenu={handleRightClick}
        >
          {code}
        </SyntaxHighlighter>
        <DeleteElementModal
          isOpen={isDeleteModalOpen}
          onClose={handleCloseDeleteModal}
          onConfirm={handleDelete}
        />
    </MovableResizable>
  );
};

export default Code;
