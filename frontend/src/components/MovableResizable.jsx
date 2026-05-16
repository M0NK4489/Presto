import React, { useState, useRef } from 'react';
import { useParams } from 'react-router-dom'

// Handles the core moving and resizing logic
const MovableResizable = ({ children, elementId, initialSize, initialPosition, store, setStore, slideNumber, slideSize }) => {
  const ref = useRef(null);
  const { id } = useParams();
  const [position, setPosition] = useState(initialPosition);
  const [dragStart, setDragStart] = useState(null);
  const [isSelected, setIsSelected] = useState(false);
  const [size, setSize] = useState(initialSize);
  const [resizeStart, setResizeStart] = useState(null);
  const [isResizing, setIsResizing] = useState(false);
  const sizeRef = useRef(initialSize);

  React.useEffect(() => {
    sizeRef.current = size;
  }, [size]);

  React.useEffect(() => {
    const handleOutsideClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setIsSelected(false)
      }
    }

    if (isSelected) {
      document.addEventListener('mousedown', handleOutsideClick)
    }
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [isSelected]);

  const startDrag = (e) => {
    e.stopPropagation()
    setIsSelected(true)
    setDragStart({
      offsetX: e.clientX - position.x,
      offsetY: e.clientY - position.y
    })
  }

  const handleDrag = (e) => {
    if (dragStart !== null) {
      console.log('TESTING')
      const newPosition = { x: Math.max(0, Math.min(e.clientX - dragStart.offsetX, Math.max(window.innerWidth - 300, 0) - (size.width / 100) * Math.max(window.innerWidth - 300, 0))), y: Math.max(0, Math.min(e.clientY - dragStart.offsetY, Math.max(window.innerWidth - 300, 0) / 2 - (size.height / 100) * (Math.max(window.innerWidth - 300, 0) / 2))) }
      setPosition(newPosition)
    }
  };

  const endDrag = () => {
    setDragStart(null)
    const newStore = {
      ...store,
      presentations: store.presentations.map(presentation => {
        if (presentation.id === id) {
          const updatedSlides = presentation.slides.map((slide, slideIndex) => {
            if (slideIndex === slideNumber) {
              const updatedElements = slide.map(element => {
                if (element.id === elementId) {
                  return { ...element, position: position }
                }
                return element
              })
              return updatedElements
            }
            return slide
          })
          return { ...presentation, slides: updatedSlides }
        }
        return presentation
      })
    }
    setStore(newStore)
  }

  React.useEffect(() => {
    setPosition(initialPosition)
    setSize(initialSize)
  }, [elementId])

  React.useEffect(() => {
    if (dragStart) {
      window.addEventListener('mousemove', handleDrag)
      window.addEventListener('mouseup', endDrag)
    }
    return () => {
      window.removeEventListener('mousemove', handleDrag)
      window.removeEventListener('mouseup', endDrag)
    }
  }, [dragStart, position])

  const handleResizeStart = (corner) => (e) => {
    e.stopPropagation()
    setIsResizing(true)
    setResizeStart({
      x: e.clientX,
      y: e.clientY,
      width: size.width,
      height: size.height,
      corner
    });
    console.log(size)
  };

  const handleResizeMove = (e) => {
    const slideWidth = Math.max(window.innerWidth - 300, 0)
    const slideHeight = Math.max(window.innerWidth - 300, 0) / 2

    const diffX = e.clientX - resizeStart.x;
    const diffY = e.clientY - resizeStart.y;

    // Calculate diff in percentage
    const diffXPercent = (diffX / slideWidth) * 100;
    const diffYPercent = (diffY / slideHeight) * 100;

    let newWidthPercent = resizeStart.width;
    let newHeightPercent = resizeStart.height;
    console.log(resizeStart)

    if (resizeStart.corner === 'top-left') {
      newWidthPercent = Math.max(1, Math.min(resizeStart.width - diffXPercent, 100 - position.x * (100 / slideWidth)))
      newHeightPercent = Math.max(1, Math.min(resizeStart.height - diffYPercent, 100 - position.y * (100 / slideHeight)))
      if (newWidthPercent > 1) setPosition(prev => ({ ...prev, x: Math.max(0, position.x + diffX) }))
      if (newHeightPercent > 1) setPosition(prev => ({ ...prev, y: Math.max(0, position.y + diffY) }))
    } else if (resizeStart.corner === 'top-right') {
      newWidthPercent = Math.max(1, Math.min(resizeStart.width + diffXPercent, 100 - position.x * (100 / slideWidth)))
      newHeightPercent = Math.max(1, Math.min(resizeStart.height - diffYPercent, 100 - position.y * (100 / slideHeight)))
      if (newHeightPercent > 1) setPosition(prev => ({ ...prev, y: Math.max(0, position.y + diffY) }))
    } else if (resizeStart.corner === 'bottom-left') {
      newWidthPercent = Math.max(1, Math.min(resizeStart.width - diffXPercent, 100 - position.x * (100 / slideWidth)))
      newHeightPercent = Math.max(1, Math.min(resizeStart.height + diffYPercent, 100 - position.y * (100 / slideHeight)))
      if (newWidthPercent > 1) setPosition(prev => ({ ...prev, x: Math.max(0, position.x + diffX) }))
    } else if (resizeStart.corner === 'bottom-right') {
      newWidthPercent = Math.max(1, Math.min(resizeStart.width + diffXPercent, 100 - position.x * (100 / slideWidth)))
      newHeightPercent = Math.max(1, Math.min(resizeStart.height + diffYPercent, 100 - position.y * (100 / slideHeight)))
    }

    const newSize = { width: newWidthPercent, height: newHeightPercent };
    setSize(newSize);
  }

  const handleResizeEnd = () => {
    setIsResizing(false);
    const newStore = {
      ...store,
      presentations: store.presentations.map(presentation => {
        if (presentation.id === id) {
          const updatedSlides = presentation.slides.map((slide, slideIndex) => {
            if (slideIndex === slideNumber) {
              const updatedElements = slide.map(element => {
                if (element.id === elementId) {
                  return { ...element, size: sizeRef.current, position: position }
                }
                return element
              })
              return updatedElements
            }
            return slide
          })
          return { ...presentation, slides: updatedSlides }
        }
        return presentation
      })
    }
    console.log('setting store for resize')
    console.log(size)
    console.log(position)
    setStore(newStore)
    console.log(store)
  }

  React.useEffect(() => {
    if (isResizing) {
      window.addEventListener('mousemove', handleResizeMove)
      window.addEventListener('mouseup', handleResizeEnd)
    } else {
      window.removeEventListener('mousemove', handleResizeMove)
      window.removeEventListener('mouseup', handleResizeEnd)
    }

    return () => {
      window.removeEventListener('mousemove', handleResizeMove)
      window.removeEventListener('mouseup', handleResizeEnd)
    };
  }, [isResizing])

  return (
    <div
      ref={ref}
      style={{
        position: 'absolute',
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: `${size.width}%`,
        height: `${size.height}%`,
        border: isSelected ? '1px solid #aaa' : 'none'
      }}
      onMouseDown={startDrag}
    >
      {children}
      {isSelected && (
        <>
          <div style={{ ...styles.resizeHandle, ...styles.topLeft }} onMouseDown={handleResizeStart('top-left')} />
          <div style={{ ...styles.resizeHandle, ...styles.topRight }} onMouseDown={handleResizeStart('top-right')} />
          <div style={{ ...styles.resizeHandle, ...styles.bottomLeft }} onMouseDown={handleResizeStart('bottom-left')} />
          <div style={{ ...styles.resizeHandle, ...styles.bottomRight }} onMouseDown={handleResizeStart('bottom-right')} />
        </>
      )}
    </div>
  );
};

const styles = {
  resizableBox: {
    position: 'relative',
    border: '2px dashed #aaa',
  },
  resizeHandle: {
    width: '10px',
    height: '10px',
    backgroundColor: 'blue',
    position: 'absolute',
    zIndex: 10,
  },
  topLeft: {
    left: '-5px',
    top: '-5px',
    cursor: 'nwse-resize',
  },
  topRight: {
    right: '-5px',
    top: '-5px',
    cursor: 'nesw-resize',
  },
  bottomLeft: {
    left: '-5px',
    bottom: '-5px',
    cursor: 'nesw-resize',
  },
  bottomRight: {
    right: '-5px',
    bottom: '-5px',
    cursor: 'nwse-resize',
  },
};

export default MovableResizable;
