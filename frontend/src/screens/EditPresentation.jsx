import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Slide from '../components/Slide';
import axios from 'axios';
import EditTitleModal from '../components/EditTitleModal';
import editButtonImage from '../style/editButton.png'; // Importing the image
import { v4 as uuidv4 } from 'uuid';
import SideBar from '../components/Sidebar';
import TextBoxModal from '../components/TextboxModal';
import ImageModal from '../components/ImageModal';
import VideoModal from '../components/VideoModal';
import CodeModal from '../components/CodeModal';
import ThemeModal from '../components/ThemeModal';

const EditPresentation = ({ token, store, setStore }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentPresentation, setCurrentPresentation] = useState(null);
  const [isEditTitleModalOpen, setIsEditTitleModalOpen] = useState(false);
  const [currentSlideIndex, setSlideIndex] = useState(0);
  const [isTextBoxModalOpen, setIsTextBoxModalOpen] = useState(false);

  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isCodeModalOpen, setIsCodeModalOpen] = useState(false);
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false)

  useEffect(() => {
    // Find the presentation with the matching ID
    console.log('THE STORES ARE CHANGING')
    const presentation = store.presentations.find(p => p.id === id);
    if (!presentation) {
      navigate('/dashboard');
    } else {
      setCurrentPresentation(presentation);
    }
    console.log(store)
  }, [id, store.presentations]);

  useEffect(() => {
    if (store && Object.keys(store).length > 0) {
      const updateStoreOnServer = async () => {
        try {
          const response = await axios.put('http://localhost:5008/store', { store }, {
            headers: {
              Authorization: token
            }
          });
          console.log('Store updated successfully:', response.data);
        } catch (error) {
          console.error('Failed to update the store:', error.response ? error.response.data : error.message);
        }
      };

      updateStoreOnServer();
    }
  }, [store, token])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.keyCode === 37) {
        if (currentSlideIndex > 0) {
          setSlideIndex(currentSlideIndex - 1);
        }
      } else if (event.keyCode === 39) {
        if (currentSlideIndex < currentPresentation.slides.length - 1) {
          setSlideIndex(currentSlideIndex + 1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentSlideIndex, setSlideIndex, currentPresentation]);

  const addSlide = () => {
    // Define a new slide structure with empty arrays for different content types
    const newSlide = [{ theme: { color: '#ffffff', gradient: '', gradientDirection: 'to right' } }];

    // Update the store with the new slide added to the current presentation
    const updatedStore = {
      ...store,
      presentations: store.presentations.map(presentation => {
        if (presentation.id === id) {
          return {
            ...presentation,
            slides: presentation.slides ? [...presentation.slides, newSlide] : [newSlide]
          };
        }
        return presentation;
      }),
    };

    setStore(updatedStore);
  }

  const deleteSlide = () => {
    const updatedStore = {
      ...store,
      presentations: store.presentations.map(presentation => {
        if (presentation.id === id) {
          if (presentation.slides && presentation.slides.length) {
            const newSlides = [
              ...presentation.slides.slice(0, currentSlideIndex),
              ...presentation.slides.slice(currentSlideIndex + 1)
            ];
            return { ...presentation, slides: newSlides };
          }
        }
        return presentation;
      }),
    };

    setStore(updatedStore)
    if (currentSlideIndex > 0) {
      setSlideIndex(currentSlideIndex - 1)
    }
  }

  const handleBack = () => {
    navigate('/dashboard');
  };

  const deletePresentationById = async () => {
    const updatedPresentations = store.presentations.filter(p => p.id !== id);
    const newStore = { ...store, presentations: updatedPresentations };

    try {
      const response = await axios.put('http://localhost:5008/store', { store: newStore }, {
        headers: {
          Authorization: token
        }
      });
      if (response.status === 200) {
        setStore(newStore); // Update the state only after a successful response
        console.log('Presentation deleted successfully');
        navigate('/dashboard');
      } else {
        throw new Error('Failed to update the backend.');
      }
    } catch (error) {
      console.error('Error making PUT request:', error.response || error);
      alert('Failed to delete the presentation. Please try again.');
    }
  };

  if (!currentPresentation) {
    return <div>Loading...</div>;
  }

  const updateTitle = async (newTitle) => {
    // Update the title in your store and backend as needed
    const updatedStore = {
      ...store,
      presentations: store.presentations.map((presentation) => {
        if (presentation.id === id) {
          return { ...presentation, title: newTitle };
        }
        return presentation;
      }),
    };

    try {
      await axios.put('http://localhost:5008/store', { store: updatedStore }, { headers: { Authorization: token } });
      setStore(updatedStore);
    } catch (error) {
      console.error('Failed to update the title:', error.response);
    }
  };

  const openTextboxModal = () => {
    console.log('open textmodal')
    setIsTextBoxModalOpen(true);
  };

  const handleAddTextBox = (textBoxDetails) => {
    console.log(textBoxDetails);
    const newTextBox = {
      id: uuidv4(),
      textBox: textBoxDetails.text,
      position: { x: 10, y: 10 },
      size: { width: textBoxDetails.width, height: textBoxDetails.height },
      fontSize: textBoxDetails.fontSize,
      fontColour: textBoxDetails.color,
      fontFamily: textBoxDetails.fontFamily
    }
    console.log('Creating new text box:', newTextBox);

    // Assuming slides structure needs textBoxes as an array inside each slide
    const updatedSlides = currentPresentation.slides.map((slide, index) => {
      if (index === currentSlideIndex) {
        // Return the updated slide with the new text box added
        return [...slide, newTextBox]
      }
      return slide;
    });

    const updatedPresentation = { ...currentPresentation, slides: updatedSlides };
    setCurrentPresentation(updatedPresentation);

    const updatedStore = {
      ...store,
      presentations: store.presentations.map((presentation) => {
        if (presentation.id === id) {
          return updatedPresentation;
        }
        return presentation;
      })
    };
    setStore(updatedStore);
    console.log('finished adding textbox')
    console.log(store)
  };

  // open image modal
  const openImageModal = () => {
    console.log('open image')
    setIsImageModalOpen(true);
  }

  // add image function
  const addImage = (imageDetails) => {
    console.log(imageDetails);
    const newImage = {
      id: uuidv4(),
      image: imageDetails.image,
      description: imageDetails.description,
      size: { width: imageDetails.width, height: imageDetails.height },
      position: { x: 10, y: 10 },
    }
    console.log('Creating new IMAGE:', newImage);

    // Assuming slides structure needs textBoxes as an array inside each slide
    const updatedSlides = currentPresentation.slides.map((slide, index) => {
      if (index === currentSlideIndex) {
        // Return the updated slide with the new text box added
        return [...slide, newImage]
      }
      return slide;
    });

    const updatedPresentation = { ...currentPresentation, slides: updatedSlides };
    setCurrentPresentation(updatedPresentation);

    const updatedStore = {
      ...store,
      presentations: store.presentations.map((presentation) => {
        if (presentation.id === id) {
          return updatedPresentation;
        }
        return presentation;
      })
    };
    setStore(updatedStore);
    console.log(store)
  }

  // open video modal
  const openVideoModal = () => {
    console.log('open image')
    setIsVideoModalOpen(true);
  }

  // add video
  const addVideo = (videoDetails) => {
    console.log(videoDetails);
    const newVideo = {
      id: uuidv4(),
      videoUrl: videoDetails.videoUrl,
      isAutoPlay: videoDetails.isAutoPlay,
      size: { width: videoDetails.width, height: videoDetails.height },
      position: { x: 10, y: 10 }
    };

    // Assuming slides structure needs textBoxes as an array inside each slide
    const updatedSlides = currentPresentation.slides.map((slide, index) => {
      if (index === currentSlideIndex) {
        // Return the updated slide with the new text box added
        return [...slide, newVideo]
      }
      return slide;
    });

    const updatedPresentation = { ...currentPresentation, slides: updatedSlides };
    setCurrentPresentation(updatedPresentation);

    const updatedStore = {
      ...store,
      presentations: store.presentations.map((presentation) => {
        if (presentation.id === id) {
          return updatedPresentation;
        }
        return presentation;
      })
    };
    setStore(updatedStore);
    console.log('finished adding textbox')
    console.log(store)
  }

  // open code modal
  const openCodeModal = () => {
    console.log('open code')
    setIsCodeModalOpen(true);
  }

  const openThemeModal = () => {
    setIsThemeModalOpen(true)
  }

  const addCode = (codeDetails) => {
    console.log(codeDetails);
    const newCode = {
      id: uuidv4(),
      code: codeDetails.code,
      fontSize: codeDetails.fontSize,
      position: { x: 10, y: 10 },
      size: { width: codeDetails.width, height: codeDetails.height },
    };

    // Assuming slides structure needs textBoxes as an array inside each slide
    const updatedSlides = currentPresentation.slides.map((slide, index) => {
      if (index === currentSlideIndex) {
        // Return the updated slide with the new text box added
        return [...slide, newCode]
      }
      return slide;
    });

    const updatedPresentation = { ...currentPresentation, slides: updatedSlides };
    setCurrentPresentation(updatedPresentation);

    const updatedStore = {
      ...store,
      presentations: store.presentations.map((presentation) => {
        if (presentation.id === id) {
          return updatedPresentation;
        }
        return presentation;
      })
    };
    setStore(updatedStore);
    console.log(store)
  }

  const addTheme = (themeDetails) => {
    let color = themeDetails.color
    let gradient = themeDetails.gradient
    let gradientDirection = themeDetails.gradientDirection

    if (themeDetails.isGradient) {
      color = 'none'
    } else {
      gradient = 'none'
      gradientDirection = 'none'
    }

    console.log(color)
    console.log(gradient)

    const newTheme = {
      color: color,
      gradient: gradient,
      gradientDirection: gradientDirection
    }
    console.log(newTheme)
    const updatedSlides = currentPresentation.slides.map((slide, index) => {
      console.log(themeDetails.currentSlide)
      console.log(index)
      console.log(currentSlideIndex)
      if (themeDetails.allSlides || (themeDetails.currentSlide === true && currentSlideIndex === index)) {
        const updatedTheme = slide.map(element => {
          if (element.theme) {
            return { ...element, theme: newTheme }
          }
          return element
        })
        return updatedTheme
      }
      return slide
    });

    const updatedPresentation = { ...currentPresentation, slides: updatedSlides };
    setCurrentPresentation(updatedPresentation)
    const updatedStore = {
      ...store,
      presentations: store.presentations.map((presentation) => {
        if (presentation.id === id) {
          return updatedPresentation;
        }
        return presentation;
      })
    };
    setStore(updatedStore);
  }

  const openPreview = () => {
    navigate(`/preview/${id}`)
  }

  return (
<div style={{ display: 'flex' }}>
  <SideBar
    handleBack={handleBack}
    deletePresentation={deletePresentationById}
    addSlide={addSlide}
    deleteSlide={deleteSlide}
    openTextboxModal={openTextboxModal}
    openImageModal={openImageModal}
    openVideoModal={openVideoModal}
    openCodeModal={openCodeModal}
    previewSlides={openPreview}
    openThemeModal={openThemeModal}
  />

  <div>
    <div style={{ display: 'flex', alignItems: 'center' }}> {/* Flex container */}
      <h2 style={{ margin: 0, marginRight: '10px' }}>{currentPresentation.title}</h2> {/* Adjusted title */}
      <button
        onClick={() => setIsEditTitleModalOpen(true)}
        style={{
          background: 'none',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
        }}
      >
        <img src={editButtonImage} alt="Edit" style={{ width: '35px', height: '35px' }} />
      </button>
    </div>

    <CodeModal
      isOpen={isCodeModalOpen}
      onClose={() => setIsCodeModalOpen(false)}
      onSave={addCode}
    />

    <VideoModal
      isOpen={isVideoModalOpen}
      onClose={() => setIsVideoModalOpen(false)}
      onSave={addVideo}
    />

    <ImageModal
      isOpen={isImageModalOpen}
      onClose={() => setIsImageModalOpen(false)}
      onSave={addImage}
    />

    <TextBoxModal
      isOpen={isTextBoxModalOpen}
      onClose={() => setIsTextBoxModalOpen(false)}
      onSave={handleAddTextBox}
      initialValues={{
        text: '',
        fontSize: 1.0,
        color: '#000000',
        width: 200,
        height: 100,
        fontFamily: 'Arial'
      }}
    />

    <EditTitleModal
      open={isEditTitleModalOpen}
      handleClose={() => setIsEditTitleModalOpen(false)}
      currentTitle={currentPresentation?.title || ''}
      handleSave={updateTitle}
    />

    <ThemeModal
      isOpen={isThemeModalOpen}
      onClose={() => setIsThemeModalOpen(false)}
      onSave={addTheme}
    />

    <p>{currentPresentation.description}</p>
    <div style={{ width: 'calc(100vw - 300px)', height: 'calc((100vw - 300px) / 2)' }}>
      {currentPresentation.slides[currentSlideIndex] && <Slide content={currentPresentation.slides[currentSlideIndex]} slideNumber={currentSlideIndex} store={store} setStore={setStore} isPreview={false} />}
    </div>
    <button disabled={currentSlideIndex === 0} onClick={() => setSlideIndex(currentSlideIndex - 1)}>←</button>
    <button disabled={currentSlideIndex === currentPresentation.slides.length - 1} onClick={() => setSlideIndex(currentSlideIndex + 1)}>→</button>
    </div>
</div>
  );
};

export default EditPresentation;
