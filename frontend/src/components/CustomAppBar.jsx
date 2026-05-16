import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Modal from '@mui/material/Modal';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import axios from 'axios';
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

const CustomAppBar = ({ token, store, setStore }) => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [image, setImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)

  const openModal = () => {
    setOpen(true)
  }

  const closeModal = () => {
    setOpen(false);
    setTitle('');
    setDescription('');
    setImage(null);
    setImagePreview(null); // Clear modal after successful creation and modal close
  }

  const handleImageChange = (e) => {
    if (e.target && e.target.files[0]) {
      const selectedFile = e.target.files[0]
      const url = URL.createObjectURL(selectedFile);
      setImage(url);

      const reader = new FileReader();
      reader.onload = (loadEvent) => {
        setImagePreview(loadEvent.target.result);
      }
      reader.readAsDataURL(selectedFile);
    }
  }

  const createPresentation = async () => {
    // IMPORTANT NOTE
    // the below makes a newStore, replicating all values of the current store
    // assigning a newStore to store and making changes to newStore does not get seen as a state change when passing this through setStore
    // This ultimately prevents a rerender of the dashboard as it doesnt see a change in the state of the store
    // ensure for future store changes you make a brand new store using the method below such that a rerender can occur
    let newStore;
    const id = uuidv4()
    const slides = [[{ theme: { color: '#ffffff', gradient: '', gradientDirection: 'to right' } }]]

    if (!store.presentations) {
      newStore = {
        ...store, // Copy the existing store properties
        presentations: [{ id, slides, title, description, image }] // Initialize 'presentations' with a new item
      };
    } else {
      newStore = {
        ...store,
        presentations: [...store.presentations, { id: uuidv4(), slides, title, description, image }] // Append a new item to the copied array - applied property short hand syntax
      };
    }

    await axios.put('http://localhost:5008/store', { store: newStore }, {
      headers: {
        Authorization: token
      }
    }).then(response => {
      setStore(newStore)
      closeModal(); // Close the modal after successful creation
    }).catch(error => {
      console.error('Error making PUT request:', error.response)
    })
  }

  return (
  <>
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Button color="inherit" onClick={openModal}>New Presentation</Button>
        </Toolbar>
      </AppBar>
    </Box>
    <Modal
      open={open}
      onClose={closeModal}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description">
        <Box sx = {{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          bgcolor: 'white',
          width: '600px',
          height: '80%',
          p: 4
        }}>
          <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
          }}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
          New Presentation
        </Typography>
        <Typography id="modal-modal-description" sx={{ mt: 2 }}>
          Please enter a title for your new presentation.
        </Typography>
        <TextField id="standard-basic" label="Title" variant="standard" value={title} onChange={e => setTitle(e.target.value)}/>
        <Typography id="modal-modal-description" sx={{ mt: 2 }}>
          Please enter a description for your new presentation. (Optional)
        </Typography>
        <TextField id="standard-basic" label="Description" variant="standard" value={description} onChange={e => setDescription(e.target.value)}/>
        <Typography id="modal-modal-description" sx={{ mt: 2 }}>
          Please provide a thumbnail for your new presentation. (Optional)
        </Typography>
        <input
            type="file"
            onChange={handleImageChange}
            accept="image/*" // Accepts only image files
          />
          {/* Optional: Display Image Preview */}
          {imagePreview && (
            <img src={imagePreview} alt="Preview" style={{ maxWidth: '100%', maxHeight: '300px', marginTop: '20px' }} />
          )}
        <Button variant='contained' color="primary" onClick={createPresentation} sx={{
          position: 'absolute',
          right: '20px',
          bottom: '20px'
        }}>Create</Button>
        </Box>
      </Box>
    </Modal>
  </>
  );
}

export default CustomAppBar;
