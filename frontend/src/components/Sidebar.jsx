import * as React from 'react';
import Drawer from '@mui/material/Drawer';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';

const SideBar = ({ handleBack, deletePresentation, addSlide, deleteSlide, openTextboxModal, openImageModal, openVideoModal, openCodeModal, previewSlides, openThemeModal }) => {
  const drawerWidth = 240;
  console.log('Received openTextboxModal:', openTextboxModal);
  console.log('Received openImageModal:', openImageModal);

  return (
    <Drawer
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
        },
      }}
      variant="permanent"
      anchor="left"
  >
      <Toolbar />
      <Divider />
      <List>
        <ListItem disablePadding>
          <ListItemButton onClick={handleBack}>
            <ListItemText primary="Back" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton onClick={deletePresentation}>
            <ListItemText primary="Delete Presentation" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton onClick={addSlide}>
            <ListItemText primary="Add Slide" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton onClick={deleteSlide}>
            <ListItemText primary="Delete Slide" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton onClick={openTextboxModal}>
            <ListItemText primary="Add TextBox" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton onClick={openImageModal}>
            <ListItemText primary="Add Image" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton onClick={openVideoModal}>
            <ListItemText primary="Add Video" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton onClick={openCodeModal}>
            <ListItemText primary="Add Code" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton onClick={openThemeModal}>
            <ListItemText primary="Add Theme" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton onClick={previewSlides}>
            <ListItemText primary="Preview Presentation" />
          </ListItemButton>
        </ListItem>
      </List>
      <Divider />
  </Drawer>
  )
}

export default SideBar;
