import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PresCard = ({ id, title, description, image, slideCount }) => {
  const [imageURL, setImageURL] = useState('');

  const navigate = useNavigate();

  const navToSlides = () => {
    navigate(`/slides/${id}`); // Navigate to the edit presentation screen
  }

  React.useEffect(() => {
    if (image instanceof File) {
      const url = URL.createObjectURL(image);
      setImageURL(url);

      // Cleanup function to revoke the object URL
      return () => {
        URL.revokeObjectURL(url);
      };
    } else {
      // Assume 'image' is a direct URL string
      setImageURL(image);
    }
  }, [image])

  return (
    <Card id={id} sx={{ width: '300px', height: '150px', marginTop: '40px', cursor: 'pointer' }} onClick={navToSlides}>
      {imageURL
        ? (
          <CardMedia
            component="img"
            sx={{ height: '50%', width: '100%' }}
            image={imageURL}
            title={title}
            alt={title}
          />
          )
        : (
          <div
            style={{
              height: '50%',
              width: '100%',
              backgroundColor: 'grey',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
          </div>
          )}
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {title}
        </Typography>
        <Typography variant="span" color="text.secondary">
          {description}
        </Typography>
        <Typography variant="span" color="text.secondary" sx={{ marginLeft: 7 }}>
          Slide Count: {slideCount}
        </Typography>
      </CardContent>
    </Card>
  );
}
export default PresCard;
