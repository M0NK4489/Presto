import React from 'react';
import TextBox from './TextBox'
import Image from './Image';
import Video from './Video';
import Code from './Code';

const Slide = ({ content, slideNumber, store, setStore, isPreview }) => {
  const theme = content.find(component => component.theme).theme

  console.log(theme.color)
  console.log(theme.gradient)

  let backgroundImage = `linear-gradient(${theme.gradientDirection}, ${theme.gradient})`
  if (theme.color !== 'none') {
    backgroundImage = 'none'
  }

  const dynamicStyles = {
    ...styles.slideContainer,
    // Apply background color only if there is no gradient
    backgroundColor: theme.color, // Only apply background color if there is no gradient
    backgroundImage: backgroundImage
  };

  return (
    <div style={dynamicStyles}>
    {content.map((component, index) => {
      // console.log(component.position)
      if (component.textBox) {
        return <TextBox key={index} id={component.id} text={component.textBox} initialSize={component.size} initialPosition={component.position} fontSize={component.fontSize} fontColour={component.fontColour} store={store} setStore={setStore} slideNumber={slideNumber} isPreview={isPreview}/>
      } else if (component.image) {
        return <Image key={index} id={component.id} image={component.image} description={component.description} initialSize={component.size} initialPosition={component.position} store={store} setStore={setStore} slideNumber={slideNumber} isPreview={isPreview}/>;
      } else if (component.videoUrl) {
        return <Video
        key={index}
        id={component.id}
        videoUrl={component.videoUrl}
        isAutoPlay={component.isAutoPlay}
        initialSize={component.size}
        initialPosition={component.position}
        store={store}
        setStore={setStore}
        slideNumber={slideNumber}
        isPreview={isPreview}
      />
      } else if (component.code) {
        return <Code key={index} id={component.id} code={component.code} fontSize={component.fontSize} initialSize={component.size} initialPosition={component.position} store={store} setStore={setStore} slideNumber={slideNumber} isPreview={isPreview}/>;
      } else {
        return null;
      }
    })}

      <p style={{ position: 'absolute', right: '15px', bottom: '0px' }}>{ slideNumber + 1 }</p>
    </div>
  );
};

const styles = {
  slideContainer: {
    display: 'flex',
    justifyContent: 'center',
    height: '100%',
    width: '100%',
    marginLeft: '20px',
    marginRight: '20px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    borderRadius: '10px',
    backgroundColor: '#fff',
    position: 'relative'
  }
};

export default Slide;
