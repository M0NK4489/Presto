import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Slide from '../components/Slide';

const PreviewPres = ({ token, store, setStore }) => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [currentPresentation, setCurrentPresentation] = useState(null)
  const [currentSlideIndex, setSlideIndex] = useState(0)

  useEffect(() => {
    console.log('HELLO IM TRYING')
    const presentation = store.presentations.find(p => p.id === id)
    if (!presentation) {
      navigate('/dashboard')
    } else {
      setCurrentPresentation(presentation)
    }
  }, [id, navigate, store.presentations])

  const backToEdit = () => {
    navigate(`/slides/${id}`)
  }

  if (!currentPresentation) {
    return <div>Loading...</div>; // Safeguard against null access
  }

  return (
    <div style={{ display: 'flex' }}>
      <div>
        <button onClick={backToEdit}>Back</button>
        <button disabled={currentSlideIndex === 0} onClick={() => setSlideIndex(currentSlideIndex - 1)}>Previous</button>
        <button disabled={currentSlideIndex === currentPresentation.slides.length - 1} onClick={() => setSlideIndex(currentSlideIndex + 1)}>Next</button>
        <div style={{ width: '800px', height: '400px' }}>
          {currentPresentation.slides[currentSlideIndex] && <Slide content={currentPresentation.slides[currentSlideIndex]} slideNumber={currentSlideIndex} store={store} setStore={setStore} isPreview={true} />}
        </div>
      </div>
    </div>
  )
}

export default PreviewPres;
